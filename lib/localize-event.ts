import type { Locale } from "./i18n/dictionary";
import type { Traductions } from "./types";

interface Localizable {
  titre: string;
  description?: string | null;
  traductions?: Traductions | null;
}

// Texte dans la langue demandée ; à défaut l'anglais (plus largement lu que le
// français hors de France), puis le texte original en français. Un événement
// jamais traduit (DEEPL_API_KEY absente, traduction en attente, échec) reste
// donc toujours lisible, jamais vide.
function pick(event: Localizable, locale: Locale, field: "titre" | "description"): string | undefined {
  if (locale === "fr") return undefined;
  return event.traductions?.[locale]?.[field] || event.traductions?.en?.[field] || undefined;
}

export function localizedTitle(event: Localizable, locale: Locale): string {
  return pick(event, locale, "titre") ?? event.titre;
}

export function localizedDescription(event: Localizable & { description: string }, locale: Locale): string {
  return pick(event, locale, "description") ?? event.description;
}
