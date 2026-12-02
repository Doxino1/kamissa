import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
import { formatInVille } from "./timezone.ts";
import { LOCALES, dictionaries } from "./i18n/dictionary.ts";
import type { Locale } from "./i18n/dictionary.ts";
import type { ArtEvent, Ville } from "./types.ts";
import { localizedTitle } from "./localize-event.ts";
import { freeDayNote, groupFreeDays, upcomingFreeDays } from "./free-days.ts";
import type { FreeDay } from "./free-days.ts";

interface ProfileRow {
  id: string;
  nom: string;
  ville: string;
  disciplines: string[];
  langue_preferee: string | null;
  created_at: string;
}

interface MatchingTagRow {
  user_id: string;
  tag: string;
  created_at: string;
}

interface GroupMessageRow {
  group_id: string;
  user_id: string;
}

interface EventRow {
  id: string;
  titre: string;
  description: string | null;
  type: ArtEvent["type"];
  discipline: string | null;
  ville: string;
  date: string;
  date_fin: string | null;
  lieu: string | null;
  traductions: import("./types.ts").Traductions | null;
}

function resolveLocale(langue: string | null): Locale {
  return langue && (LOCALES as string[]).includes(langue) ? (langue as Locale) : "fr";
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Rubriques de l'e-mail (retour de Markella, 02/12) : ce qui ouvre dans la
// semaine, les expositions déjà ouvertes qui continuent, et celles qui ferment
// dans les 7 jours.
export interface WeeklySections {
  opening: EventRow[];
  onView: EventRow[];
  lastChance: EventRow[];
}

// Au plus quelques expositions « toujours à voir », pour garder l'e-mail court.
const ON_VIEW_MAX = 5;

export function splitSections(events: EventRow[], now: Date, in7Days: Date): WeeklySections {
  const t = now.getTime();
  const end = in7Days.getTime();
  const opening: EventRow[] = [];
  const onView: EventRow[] = [];
  const lastChance: EventRow[] = [];
  for (const e of events) {
    const start = new Date(e.date).getTime();
    const close = e.date_fin ? new Date(e.date_fin).getTime() : null;
    if (start >= t && start < end) opening.push(e);
    else if (start < t && close !== null && close >= t && close < end) lastChance.push(e);
    else if (start < t && close !== null && close >= end) onView.push(e);
  }
  opening.sort((a, b) => a.date.localeCompare(b.date));
  lastChance.sort((a, b) => a.date_fin!.localeCompare(b.date_fin!));
  // Les plus récemment ouvertes d'abord : ce sont les moins connues.
  onView.sort((a, b) => b.date.localeCompare(a.date));
  return { opening, onView: onView.slice(0, ON_VIEW_MAX), lastChance };
}

function eventHtml(event: EventRow, locale: Locale, siteUrl: string | undefined): string {
  const t = dictionaries[locale];
  const date =
    event.date_fin && new Date(event.date).getTime() < Date.now()
      ? t.evenements.until(formatInVille(event.date_fin, event.ville as Ville, { weekday: "long", day: "numeric", month: "long" }, locale))
      : formatInVille(
          event.date,
          event.ville as Ville,
          { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" },
          locale
        );
  const link = siteUrl ? `${siteUrl}/events/${event.id}` : null;
  const titreSafe = escapeHtml(
    localizedTitle({ titre: event.titre, traductions: event.traductions }, locale)
  );
  const titre = link ? `<a href="${escapeHtml(link)}">${titreSafe}</a>` : titreSafe;
  const lieu = event.lieu ? escapeHtml(event.lieu) : "";

  return `
    <li style="margin-bottom: 16px;">
      <div style="font-size: 12px; color: #666;">${t.eventTypeLabels[event.type]} · ${date}</div>
      <div style="font-weight: 600;">${titre}</div>
      <div style="font-size: 13px; color: #666;">${lieu}</div>
    </li>`;
}

function freeDaysHtml(freeDays: FreeDay[], ville: Ville, locale: Locale): string {
  if (freeDays.length === 0) return "";
  const t = dictionaries[locale];
  const lines = groupFreeDays(freeDays).map(({ date, rules }) => {
    const day = formatInVille(date, ville, { weekday: "long", day: "numeric", month: "long" }, locale);
    const places = rules.map((rule) => {
      const note = freeDayNote(rule, t.freeDays);
      return `<a href="${escapeHtml(rule.url)}">${escapeHtml(rule.lieu)}</a>${note ? ` (${escapeHtml(note)})` : ""}`;
    });
    return `<p style="margin: 4px 0;"><strong>${escapeHtml(day)}</strong> : ${places.join(", ")}</p>`;
  });
  return `
      <p style="margin-top: 20px; font-weight: 600;">${escapeHtml(t.freeDays.title)}</p>
      ${lines.join("")}`;
}

function sectionHtml(title: string, events: EventRow[], locale: Locale, siteUrl: string | undefined): string {
  if (events.length === 0) return "";
  return `
      <p style="margin: 24px 0 8px; padding-bottom: 6px; border-bottom: 1px solid #12110e; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; font-size: 13px;">${escapeHtml(title)}</p>
      <ul style="list-style: none; padding: 0; margin: 0;">
        ${events.map((e) => eventHtml(e, locale, siteUrl)).join("")}
      </ul>`;
}

export function digestHtml(
  nom: string,
  ville: string,
  sections: WeeklySections,
  locale: Locale,
  siteUrl: string | undefined,
  communityLine: string | null,
  freeDays: string
): string {
  const t = dictionaries[locale];
  const any = sections.opening.length + sections.onView.length + sections.lastChance.length > 0;
  return `
    <div style="font-family: sans-serif; max-width: 480px;">
      <p>${escapeHtml(t.weeklyEmail.greeting(nom || ""))}</p>
      ${any ? `<p>${escapeHtml(t.weeklyEmail.intro(ville))}</p>` : ""}
      ${sectionHtml(t.weeklyEmail.sectionOpening, sections.opening, locale, siteUrl)}
      ${sectionHtml(t.weeklyEmail.sectionOnView, sections.onView, locale, siteUrl)}
      ${sectionHtml(t.weeklyEmail.sectionLastChance, sections.lastChance, locale, siteUrl)}
      ${freeDays}
      ${communityLine ? `<p style="margin-top: 16px; color: #444;">${escapeHtml(communityLine)}</p>` : ""}
    </div>`;
}

// Une "nouvelle" correspondance = un·e candidat·e qui partage au moins une
// discipline et un tag "je cherche" avec le profil, et dont le match est
// apparu depuis la dernière semaine : soit le profil vient d'être créé, soit
// le tag partagé (le sien ou celui du profil) a été ajouté récemment.
function countNewMatches(
  profile: ProfileRow,
  allProfiles: ProfileRow[],
  tagsByUser: Map<string, MatchingTagRow[]>,
  since: Date
): number {
  const myTags = tagsByUser.get(profile.id) ?? [];
  if (myTags.length === 0) return 0;
  const myTagValues = myTags.map((t) => t.tag);

  let count = 0;
  for (const candidate of allProfiles) {
    if (candidate.id === profile.id || candidate.ville !== profile.ville) continue;

    const sharedDisciplines = candidate.disciplines.filter((d) => profile.disciplines.includes(d));
    if (sharedDisciplines.length === 0) continue;

    const candidateTags = tagsByUser.get(candidate.id) ?? [];
    const sharedCandidateTags = candidateTags.filter((row) => myTagValues.includes(row.tag));
    if (sharedCandidateTags.length === 0) continue;

    const candidateIsNew = new Date(candidate.created_at) >= since;
    const candidateTagIsNew = sharedCandidateTags.some((row) => new Date(row.created_at) >= since);
    const sharedTagValues = sharedCandidateTags.map((row) => row.tag);
    const myTagIsNew = myTags.some(
      (row) => sharedTagValues.includes(row.tag) && new Date(row.created_at) >= since
    );

    if (candidateIsNew || candidateTagIsNew || myTagIsNew) count += 1;
  }

  return count;
}

export interface SendWeeklyEmailsOptions {
  dryRun: boolean;
  onLog?: (line: string) => void;
}

export interface SendWeeklyEmailsResult {
  sent: number;
  skipped: number;
  dryRun: boolean;
}

export async function sendWeeklyEmails({ dryRun, onLog }: SendWeeklyEmailsOptions): Promise<SendWeeklyEmailsResult> {
  const log = onLog ?? (() => {});

  const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const RESEND_API_KEY = process.env.RESEND_API_KEY;
  const FROM_EMAIL = `Kamissa <${process.env.RESEND_FROM_EMAIL ?? "onboarding@resend.dev"}>`;
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL;

  if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
    throw new Error("Il manque NEXT_PUBLIC_SUPABASE_URL ou SUPABASE_SERVICE_ROLE_KEY.");
  }

  const effectiveDryRun = dryRun || !RESEND_API_KEY;
  const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY);
  const resend = RESEND_API_KEY ? new Resend(RESEND_API_KEY) : null;

  const now = new Date();
  const in7Days = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  const past7Days = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

  const [
    { data: profiles, error: profilesError },
    { data: events, error: eventsError },
    { data: matchingTags, error: matchingTagsError },
    { data: groups, error: groupsError },
    { data: recentMessages, error: messagesError },
  ] = await Promise.all([
    supabase
      .from("profiles")
      .select("id, nom, ville, disciplines, langue_preferee, created_at")
      .eq("recoit_email_hebdo", true),
    supabase
      .from("events")
      .select("id, titre, description, type, discipline, ville, date, date_fin, lieu, traductions")
      .eq("statut", "publie")
      // Ce qui ouvre dans la semaine, et les expositions déjà ouvertes qui ne
      // sont pas terminées (réparties ensuite entre « dernière chance » et
      // « toujours à voir » par splitSections).
      .or(
        `and(date.gte.${now.toISOString()},date.lt.${in7Days.toISOString()}),and(date.lt.${now.toISOString()},date_fin.gte.${now.toISOString()})`
      )
      .order("date", { ascending: true }),
    supabase.from("matching_tags").select("user_id, tag, created_at"),
    supabase.from("groups").select("id, ville"),
    supabase.from("group_messages").select("group_id, user_id").gte("date", past7Days.toISOString()),
  ]);

  if (profilesError) throw profilesError;
  if (eventsError) throw eventsError;
  if (matchingTagsError) throw matchingTagsError;
  if (groupsError) throw groupsError;
  if (messagesError) throw messagesError;

  const allProfiles = (profiles ?? []) as ProfileRow[];

  const tagsByUser = new Map<string, MatchingTagRow[]>();
  for (const row of (matchingTags ?? []) as MatchingTagRow[]) {
    const list = tagsByUser.get(row.user_id) ?? [];
    list.push(row);
    tagsByUser.set(row.user_id, list);
  }

  const villeByGroupId = new Map<string, string>();
  for (const g of groups ?? []) {
    villeByGroupId.set(g.id, g.ville);
  }

  // Total de messages récents par ville, et par (ville, auteur) — pour pouvoir
  // exclure les messages de la personne elle-même de son propre décompte.
  const messageCountByVille = new Map<string, number>();
  const messageCountByVilleAndUser = new Map<string, Map<string, number>>();
  for (const m of (recentMessages ?? []) as GroupMessageRow[]) {
    const ville = villeByGroupId.get(m.group_id);
    if (!ville) continue;
    messageCountByVille.set(ville, (messageCountByVille.get(ville) ?? 0) + 1);
    const byUser = messageCountByVilleAndUser.get(ville) ?? new Map<string, number>();
    byUser.set(m.user_id, (byUser.get(m.user_id) ?? 0) + 1);
    messageCountByVilleAndUser.set(ville, byUser);
  }

  const emailById = new Map<string, string>();
  let page = 1;
  while (true) {
    const { data, error } = await supabase.auth.admin.listUsers({ page, perPage: 200 });
    if (error) throw error;
    for (const user of data.users) {
      if (user.email) emailById.set(user.id, user.email);
    }
    if (data.users.length < 200) break;
    page += 1;
  }

  let sent = 0;
  let skipped = 0;

  for (const profile of (profiles ?? []) as ProfileRow[]) {
    const email = emailById.get(profile.id);
    if (!email) {
      skipped += 1;
      continue;
    }

    const relevant = (events ?? []).filter(
      (e): e is EventRow =>
        e.ville === profile.ville &&
        (profile.disciplines.length === 0 ||
          (e.discipline !== null && profile.disciplines.includes(e.discipline)))
    );

    const sections = splitSections(relevant, now, in7Days);
    const listed = sections.opening.length + sections.onView.length + sections.lastChance.length;
    // Sans nouveauté (rien n'ouvre ni ne ferme), les expositions « toujours à
    // voir » seules ne justifient pas un e-mail : on garde la règle d'avant.
    const hasNews = sections.opening.length + sections.lastChance.length > 0;

    // Une gratuité vaut un email à elle seule, quelle que soit la discipline.
    const freeDays = upcomingFreeDays(profile.ville as Ville, now.getTime());

    if (!hasNews && freeDays.length === 0) {
      skipped += 1;
      continue;
    }

    const newMatchCount = countNewMatches(profile, allProfiles, tagsByUser, past7Days);
    const totalCityMessages = messageCountByVille.get(profile.ville) ?? 0;
    const ownMessages = messageCountByVilleAndUser.get(profile.ville)?.get(profile.id) ?? 0;
    const newMessageCount = totalCityMessages - ownMessages;

    const locale = resolveLocale(profile.langue_preferee);
    const t = dictionaries[locale];
    const villeLabel = t.villeLabels[profile.ville as Ville] ?? profile.ville;
    const subject =
      listed > 0 ? t.weeklyEmail.subject(listed, villeLabel) : t.freeDays.emailSubject(villeLabel);
    const communityLine =
      newMatchCount > 0 || newMessageCount > 0
        ? t.weeklyEmail.communityLine(newMatchCount, newMessageCount, villeLabel)
        : null;
    const html = digestHtml(
      profile.nom,
      villeLabel,
      sections,
      locale,
      SITE_URL,
      communityLine,
      freeDaysHtml(freeDays, profile.ville as Ville, locale)
    );

    if (effectiveDryRun) {
      log(
        `[dry-run] ${email} (${locale}) — ${subject} [ouvertures ${sections.opening.length}, dernière chance ${sections.lastChance.length}, toujours à voir ${sections.onView.length}]${communityLine ? ` | ${communityLine}` : ""}${
          freeDays.length > 0 ? ` | gratuit : ${freeDays.map((f) => f.rule.lieu).join(", ")}` : ""
        }`
      );
      sent += 1;
      continue;
    }

    const { error: sendError } = await resend!.emails.send({
      from: FROM_EMAIL,
      to: email,
      subject,
      html,
    });

    if (sendError) {
      log(`Échec envoi à ${email}: ${sendError.message}`);
    } else {
      log(`Envoyé à ${email} — ${subject}`);
      sent += 1;
    }
  }

  log(
    `${effectiveDryRun ? "[dry-run] " : ""}${sent} email(s) ${effectiveDryRun ? "à envoyer" : "envoyés"}, ${skipped} utilisateur(s) sans événement pertinent ou sans email.`
  );

  return { sent, skipped, dryRun: effectiveDryRun };
}
