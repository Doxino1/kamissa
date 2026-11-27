"use client";

import { useVilles } from "@/lib/villes-context";
import { safeHttpUrl } from "@/lib/safe-url";
import { useState } from "react";
import { Modal } from "./Modal";
import { createClient } from "@/lib/supabase/client";
import { geocode } from "@/lib/geocode";
import { useToast } from "@/lib/toast-context";
import { useT } from "@/lib/i18n/context";
import { SHOP_CATEGORIES, Ville } from "@/lib/types";
import { FIELD_INPUT, FIELD_TEXTAREA, PRIMARY_BUTTON } from "@/lib/form-styles";

export function AddShopModal({
  ville,
  onClose,
  onAdded,
}: {
  ville: Ville;
  onClose: () => void;
  onAdded: () => void;
}) {
  const t = useT();
  const VILLES = useVilles();
  const { showToast } = useToast();
  const [nom, setNom] = useState("");
  const [shopVille, setShopVille] = useState<Ville>(ville);
  const [adresse, setAdresse] = useState("");
  const [description, setDescription] = useState("");
  const [lien, setLien] = useState("");
  const [discipline, setDiscipline] = useState<string>(SHOP_CATEGORIES[0]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const lienSur = safeHttpUrl(lien);
    if (lien.trim() && !lienSur) {
      setError(t.shops.invalidLink);
      return;
    }
    setSaving(true);

    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      setSaving(false);
      return;
    }

    // Géocodage best-effort (Nominatim/OSM, gratuit, sans clé) — un échec ne
    // bloque pas l'ajout, la boutique reste listée sans pin carte.
    const coords = adresse ? await geocode(`${adresse}, ${shopVille}`) : null;

    const { error: insertError } = await supabase.from("shops").insert({
      nom,
      ville: shopVille,
      adresse: adresse || null,
      description: description || null,
      lien: lienSur,
      discipline: discipline || null,
      lat: coords?.lat ?? null,
      lng: coords?.lng ?? null,
      soumis_par: user.id,
    });

    setSaving(false);
    if (insertError) {
      setError(insertError.message);
      return;
    }

    showToast(t.toast.shopAdded);
    onAdded();
  }

  return (
    <Modal title={t.modal.addShopTitle} onClose={onClose}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-[18px]">
        <input
          type="text"
          required
          placeholder={t.shops.nom}
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          className={FIELD_INPUT}
        />
        <select
          value={shopVille}
          onChange={(e) => setShopVille(e.target.value as Ville)}
          className={FIELD_INPUT}
        >
          {VILLES.map((v) => (
            <option key={v} value={v}>
              {t.villeLabels[v]}
            </option>
          ))}
        </select>
        <select
          aria-label={t.shops.disciplineLabel}
          value={discipline}
          onChange={(e) => setDiscipline(e.target.value)}
          className={FIELD_INPUT}
        >
          {SHOP_CATEGORIES.map((d) => (
            <option key={d} value={d}>
              {t.disciplineLabels[d]}
            </option>
          ))}
        </select>
        <input
          type="text"
          placeholder={t.shops.adresse}
          value={adresse}
          onChange={(e) => setAdresse(e.target.value)}
          className={FIELD_INPUT}
        />
        <textarea
          placeholder={t.shops.description}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className={FIELD_TEXTAREA}
        />
        <input
          type="text"
          inputMode="url"
          placeholder={t.shops.lien}
          value={lien}
          onChange={(e) => setLien(e.target.value)}
          className={FIELD_INPUT}
        />
        {error && <p className="text-sm font-semibold text-danger">{error}</p>}
        <button
          type="submit"
          disabled={saving}
          className={`mt-2 ${PRIMARY_BUTTON}`}
        >
          {saving ? "…" : t.shops.add}
        </button>
      </form>
    </Modal>
  );
}
