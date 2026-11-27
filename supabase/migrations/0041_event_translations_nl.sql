-- Traduction automatique des événements en néerlandais (23/11), pour
-- Amsterdam : mêmes règles que 0030 (remplies côté serveur par la clé de
-- service à la publication, jamais par l'utilisateur, donc pas de grant
-- update). La lecture suit le grant select de la table.
alter table events
  add column titre_nl text,
  add column description_nl text;
