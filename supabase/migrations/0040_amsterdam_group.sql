-- Amsterdam (23/11) : groupe de discussion de la ville, comme Paris et
-- Athènes (0001). La ville reste cachée dans l'app (lib/types.ts,
-- HIDDEN_VILLES) tant qu'elle n'est pas ouverte ; seuls les modérateurs la
-- voient. La colonne ville des autres tables est un texte libre : rien
-- d'autre à changer en base.
insert into public.groups (ville) values ('Amsterdam')
on conflict (ville) do nothing;
