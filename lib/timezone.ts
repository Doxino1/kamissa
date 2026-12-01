import type { Ville } from "./types.ts";

export const VILLE_TIMEZONES: Record<Ville, string> = {
  Paris: "Europe/Paris",
  Athènes: "Europe/Athens",
  Amsterdam: "Europe/Amsterdam",
};

// Centre des cartes (événements et boutiques) pour chaque ville.
export const CITY_CENTERS: Record<Ville, [number, number]> = {
  Paris: [48.8566, 2.3522],
  Athènes: [37.9838, 23.7275],
  Amsterdam: [52.3676, 4.9041],
};

// Convertit une date/heure saisie comme heure locale d'une ville (indépendamment
// du fuseau du navigateur) en instant UTC, via le décalage réel de cette ville
// pour ce jour donné (gère les changements d'heure été/hiver).
export function zonedTimeToUtcIso(dateStr: string, timeStr: string, timeZone: string): string {
  const asIfUtc = new Date(`${dateStr}T${timeStr}:00Z`);

  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(asIfUtc);

  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "0";

  const asZonedUtc = Date.UTC(
    Number(get("year")),
    Number(get("month")) - 1,
    Number(get("day")),
    Number(get("hour")) % 24,
    Number(get("minute")),
    Number(get("second"))
  );

  const offsetMs = asZonedUtc - asIfUtc.getTime();
  return new Date(asIfUtc.getTime() - offsetMs).toISOString();
}

// Inverse de zonedTimeToUtcIso : à partir d'un instant UTC, donne la date et
// l'heure "au mur" dans le fuseau de la ville, pour pré-remplir un formulaire.
export function utcIsoToZonedParts(iso: string, timeZone: string): { date: string; time: string } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date(iso));

  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "0";

  return {
    date: `${get("year")}-${get("month")}-${get("day")}`,
    time: `${get("hour") === "24" ? "00" : get("hour")}:${get("minute")}`,
  };
}

const BCP47_TAGS: Record<string, string> = {
  fr: "fr-FR",
  en: "en-US",
  el: "el-GR",
  nl: "nl-NL",
  es: "es-ES",
  de: "de-DE",
  it: "it-IT",
  pt: "pt-PT",
};

export function formatInVille(
  iso: string,
  ville: Ville,
  options: Intl.DateTimeFormatOptions,
  locale = "fr"
) {
  return new Date(iso).toLocaleString(BCP47_TAGS[locale] ?? "fr-FR", {
    ...options,
    timeZone: VILLE_TIMEZONES[ville],
  });
}
