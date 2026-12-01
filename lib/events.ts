import { ArtEvent, Traductions } from "./types";

interface EventRow {
  id: string;
  titre: string;
  description: string | null;
  type: ArtEvent["type"];
  sous_type: ArtEvent["sousType"] | null;
  discipline: string | null;
  ville: string;
  date: string;
  date_fin: string | null;
  lieu: string | null;
  lat: number | null;
  lng: number | null;
  cout_type: ArtEvent["coutType"] | null;
  cout_detail: string | null;
  traductions: Traductions | null;
}

export function mapEventRow(row: EventRow): ArtEvent {
  return {
    id: row.id,
    titre: row.titre,
    description: row.description ?? "",
    type: row.type,
    sousType: row.sous_type ?? undefined,
    discipline: row.discipline ?? "",
    ville: row.ville as ArtEvent["ville"],
    date: row.date,
    dateFin: row.date_fin,
    lieu: row.lieu ?? "",
    lat: row.lat ?? undefined,
    lng: row.lng ?? undefined,
    coutType: row.cout_type ?? null,
    coutDetail: row.cout_detail ?? null,
    traductions: row.traductions ?? {},
  };
}
