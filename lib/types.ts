export type EventType = "vernissage" | "expo" | "workshop" | "open_call" | "residency" | "annonce";
export type AnnouncementSubtype = "oeuvre" | "materiel" | "atelier";
export type SavedStatus = "sauvegarde" | "je_viens";
export type ProfileType = "artiste_pro" | "amateur" | "galerie" | "institution" | "curateur";
export type MatchingTag = "atelier_partage" | "collaborations" | "mentorat";
export type CoutType = "gratuit" | "payant";

// Types d'événements pour lesquels le champ coût a un sens : tous sauf les
// annonces, cf. contrainte SQL cout_not_on_annonce (migration 0035).
export const EVENT_TYPES_WITH_COST: EventType[] = ["vernissage", "expo", "workshop", "open_call", "residency"];

// Villes de Kamissa : la seule liste à modifier pour en ajouter une (puis ses
// entrées dans VILLE_TIMEZONES, CITY_CENTERS et villeLabels, que TypeScript
// réclame). Une ville de HIDDEN_VILLES n'est proposée qu'aux modérateurs, le
// temps de la préparer : la sortir de cette liste suffit pour l'ouvrir à tous.
export const ALL_VILLES = ["Paris", "Athènes", "Amsterdam"] as const;
export type Ville = (typeof ALL_VILLES)[number];
export const HIDDEN_VILLES: readonly Ville[] = ["Amsterdam"];
export const PUBLIC_VILLES: Ville[] = ALL_VILLES.filter((v) => !HIDDEN_VILLES.includes(v));

export function isVille(value: unknown): value is Ville {
  return typeof value === "string" && (ALL_VILLES as readonly string[]).includes(value);
}

export interface ArtEvent {
  id: string;
  titre: string;
  description: string;
  type: EventType;
  sousType?: AnnouncementSubtype;
  discipline: string;
  ville: Ville;
  date: string; // ISO 8601
  dateFin?: string | null; // ISO 8601, pour les événements qui durent (expositions)
  lieu: string;
  lat?: number;
  lng?: number;
  coutType?: CoutType | null;
  coutDetail?: string | null;
  traductions?: Traductions;
}

// Traductions automatiques d'un événement, par langue (colonne events.traductions,
// migration 0042) : { en: { titre, description }, el: {…}, … }.
export type Traductions = Partial<Record<string, { titre?: string; description?: string }>>;

// Valeurs canoniques stockées en base — l'affichage localisé vit dans
// lib/i18n/dictionary.ts (eventTypeLabels, disciplineLabels, etc.).
export const EVENT_TYPES: EventType[] = ["vernissage", "expo", "workshop", "open_call", "residency", "annonce"];
export const DISCIPLINES = ["Peinture", "Sculpture", "Performance", "Multidisciplinaire"] as const;
// Catégories des boutiques de matériel : distinctes des disciplines des
// événements (on n'achète pas de matériel de « performance », mais il existe
// des boutiques de poterie, de broderie ou de costumes). Libellés dans
// disciplineLabels, couleurs dans lib/shop-colors.ts.
export const SHOP_CATEGORIES = ["Peinture", "Sculpture", "Poterie", "Broderie", "Costumes", "Multidisciplinaire"] as const;
export const ANNOUNCEMENT_SUBTYPES: AnnouncementSubtype[] = ["oeuvre", "materiel", "atelier"];
export const PROFILE_TYPES: ProfileType[] = [
  "artiste_pro",
  "amateur",
  "galerie",
  "institution",
  "curateur",
];
export const MATCHING_TAGS: MatchingTag[] = ["atelier_partage", "collaborations", "mentorat"];
