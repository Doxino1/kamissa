"use client";

import { createContext, useContext } from "react";
import { ALL_VILLES, PUBLIC_VILLES, Ville } from "./types";

// Villes proposées à la personne connectée : toutes pour un modérateur (y
// compris une ville cachée en préparation), seulement les villes ouvertes
// pour les autres. Le statut de modérateur vient du layout, côté serveur.
const VillesContext = createContext<readonly Ville[]>(PUBLIC_VILLES);

export function VillesProvider({ isModerator, children }: { isModerator: boolean; children: React.ReactNode }) {
  return <VillesContext.Provider value={isModerator ? ALL_VILLES : PUBLIC_VILLES}>{children}</VillesContext.Provider>;
}

export function useVilles(): readonly Ville[] {
  return useContext(VillesContext);
}
