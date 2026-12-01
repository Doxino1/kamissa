-- Traductions des événements dans une seule colonne (01/12) : ajouter une
-- langue ne demande plus de migration. Forme :
--   {"en": {"titre": "…", "description": "…"}, "el": {…}, "nl": {…}, …}
-- Remplie côté serveur (clé de service) à la publication, jamais par
-- l'utilisateur : pas de grant update. Les anciennes colonnes titre_en,
-- titre_el, titre_nl, description_en, description_el, description_nl sont
-- recopiées ici et gardées le temps de vérifier, puis seront supprimées.
alter table events add column traductions jsonb not null default '{}'::jsonb;

update events
set traductions = jsonb_strip_nulls(jsonb_build_object(
  'en', case when titre_en is not null or description_en is not null
          then jsonb_strip_nulls(jsonb_build_object('titre', titre_en, 'description', description_en)) end,
  'el', case when titre_el is not null or description_el is not null
          then jsonb_strip_nulls(jsonb_build_object('titre', titre_el, 'description', description_el)) end,
  'nl', case when titre_nl is not null or description_nl is not null
          then jsonb_strip_nulls(jsonb_build_object('titre', titre_nl, 'description', description_nl)) end
));
