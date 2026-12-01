import { createAdminClient } from "./supabase/admin";
import { LOCALES, type Locale } from "./i18n/dictionary";
import type { Traductions } from "./types";

// Code DeepL de chaque langue de l'app (le français est la langue source).
// Ajouter une langue à LOCALES oblige à la déclarer ici, et c'est tout.
export const DEEPL_TARGETS: Record<Exclude<Locale, "fr">, string> = {
  en: "EN-GB",
  el: "EL",
  nl: "NL",
  es: "ES",
  de: "DE",
  it: "IT",
  pt: "PT-PT",
};

type DeeplTargetLang = string;

const URL_RE = /https?:\/\/[^\s<>"]+/g;

function escapeXml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function unescapeXml(text: string): string {
  return text.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
}

// DeepL traduisait les adresses (« Source : https://… ») et cassait les liens.
// Chaque URL est remplacée par une balise ignorée <x i="n"/>, remise ensuite.
function protectUrls(text: string): { xml: string; urls: string[] } {
  const urls: string[] = [];
  let xml = "";
  let last = 0;
  for (const match of text.matchAll(URL_RE)) {
    xml += escapeXml(text.slice(last, match.index));
    xml += `<x i="${urls.length}"/>`;
    urls.push(match[0]);
    last = match.index + match[0].length;
  }
  xml += escapeXml(text.slice(last));
  return { xml, urls };
}

function restoreUrls(xml: string, urls: string[]): string {
  return unescapeXml(xml.replace(/<x i="(\d+)"\s*\/>/g, (_, i) => urls[Number(i)] ?? ""));
}

async function translateText(text: string, targetLang: DeeplTargetLang): Promise<string | null> {
  const apiKey = process.env.DEEPL_API_KEY;
  if (!apiKey || !text.trim()) return null;
  const { xml, urls } = protectUrls(text);

  const endpoint = apiKey.endsWith(":fx") ? "https://api-free.deepl.com" : "https://api.deepl.com";

  try {
    const res = await fetch(`${endpoint}/v2/translate`, {
      method: "POST",
      headers: {
        Authorization: `DeepL-Auth-Key ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text: [xml], target_lang: targetLang, tag_handling: "xml", ignore_tags: ["x"] }),
    });

    if (!res.ok) {
      console.error(`DeepL translation failed (${res.status}): ${await res.text()}`);
      return null;
    }

    const data = await res.json();
    const translated: string | undefined = data.translations?.[0]?.text;
    return translated == null ? null : restoreUrls(translated, urls);
  } catch (err) {
    console.error("DeepL translation error:", err);
    return null;
  }
}

// Titre et description traduits dans toutes les langues de l'app sauf le
// français. Une langue dont l'appel échoue est simplement absente.
export async function translateEvent(titre: string, description: string | null): Promise<Traductions> {
  const targets = LOCALES.filter((l): l is Exclude<Locale, "fr"> => l !== "fr");
  const results = await Promise.all(
    targets.map(async (locale) => {
      const code = DEEPL_TARGETS[locale];
      const [t, d] = await Promise.all([
        translateText(titre, code),
        description ? translateText(description, code) : Promise.resolve(null),
      ]);
      return [locale, { ...(t ? { titre: t } : {}), ...(d ? { description: d } : {}) }] as const;
    })
  );
  return Object.fromEntries(results.filter(([, v]) => Object.keys(v).length > 0));
}

// Traduit une seule fois le titre/la description (partagés par toutes les
// occurrences d'un même envoi récurrent) puis applique le résultat à tous les
// ids fournis — évite de multiplier les appels DeepL pour un événement
// hebdomadaire répété jusqu'à 12 fois. Best-effort : n'échoue jamais, se
// contente de laisser les colonnes de traduction à null si DEEPL_API_KEY
// n'est pas configurée ou si l'appel API échoue.
export async function translateEventBatch(ids: string[]): Promise<void> {
  if (ids.length === 0) return;
  if (!process.env.DEEPL_API_KEY) return;

  try {
    const admin = createAdminClient();
    const { data: event } = await admin
      .from("events")
      .select("titre, description")
      .eq("id", ids[0])
      .single();

    if (!event) return;

    const traductions = await translateEvent(event.titre, event.description);
    await admin.from("events").update({ traductions }).in("id", ids);
  } catch (err) {
    console.error("translateEventBatch error:", err);
  }
}
