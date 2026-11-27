import type { Locale } from "./i18n/dictionary";

interface LocalizableTitle {
  titre: string;
  titreEn?: string | null;
  titreEl?: string | null;
  titreNl?: string | null;
}

interface LocalizableDescription {
  description: string;
  descriptionEn?: string | null;
  descriptionEl?: string | null;
  descriptionNl?: string | null;
}

// Retombe toujours sur le texte original (français) si aucune traduction
// n'est disponible pour la langue courante — un événement jamais traduit
// (DEEPL_API_KEY absente, traduction en attente, échec d'appel) reste donc
// toujours lisible, jamais vide. En néerlandais, sans traduction, on passe
// d'abord par l'anglais, plus lisible à Amsterdam que le français.
export function localizedTitle(event: LocalizableTitle, locale: Locale): string {
  if (locale === "en" && event.titreEn) return event.titreEn;
  if (locale === "el" && event.titreEl) return event.titreEl;
  if (locale === "nl") return event.titreNl || event.titreEn || event.titre;
  return event.titre;
}

export function localizedDescription(event: LocalizableDescription, locale: Locale): string {
  if (locale === "en" && event.descriptionEn) return event.descriptionEn;
  if (locale === "el" && event.descriptionEl) return event.descriptionEl;
  if (locale === "nl") return event.descriptionNl || event.descriptionEn || event.description;
  return event.description;
}
