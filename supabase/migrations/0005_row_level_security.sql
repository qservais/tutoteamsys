-- 0005_row_level_security.sql
-- Politiques RLS de base — voir docs/product-spec.md §12.3 et §16.
-- Baseline pour la Phase C : à revoir et compléter par un audit de sécurité
-- dédié avant toute connexion à une instance de production (voir
-- docs/adr/0004-scope-iteration-1.md — non exécuté/testé dans cette itération).

create or replace function has_role(target_user uuid, target_role text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from user_roles
    where user_id = target_user and role_id = target_role
  );
$$;

create or replace function is_editor_or_admin(target_user uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select has_role(target_user, 'editor') or has_role(target_user, 'admin');
$$;

-- Défense en profondeur : un auteur ne peut pas approuver sa propre version
-- (règle produit, docs/product-spec.md §10.2), même si un bug applicatif
-- tentait de le permettre.
create or replace function forbid_self_review()
returns trigger
language plpgsql
as $$
begin
  if exists (
    select 1 from tutorial_versions v
    where v.id = new.tutorial_version_id and v.created_by = new.reviewer_id
  ) then
    raise exception 'Un auteur ne peut pas approuver sa propre version (règle produit).';
  end if;
  return new;
end;
$$;

drop trigger if exists trg_forbid_self_review on reviews;
create trigger trg_forbid_self_review
  before insert on reviews
  for each row execute function forbid_self_review();

-- ---------------------------------------------------------------------------
-- Taxonomie : lecture publique, écriture admin/editor
-- ---------------------------------------------------------------------------

alter table platforms enable row level security;
alter table categories enable row level security;
alter table collections enable row level security;
alter table tags enable row level security;
alter table glossary_terms enable row level security;
alter table redirects enable row level security;

create policy "taxonomie lisible par tous" on platforms for select using (true);
create policy "taxonomie lisible par tous" on categories for select using (true);
create policy "taxonomie lisible par tous" on collections for select using (true);
create policy "taxonomie lisible par tous" on tags for select using (true);
create policy "glossaire lisible par tous" on glossary_terms for select using (true);
create policy "redirections lisibles par tous" on redirects for select using (true);

create policy "taxonomie modifiable par editor/admin" on platforms for all
  using (is_editor_or_admin(auth.uid())) with check (is_editor_or_admin(auth.uid()));
create policy "taxonomie modifiable par editor/admin" on categories for all
  using (is_editor_or_admin(auth.uid())) with check (is_editor_or_admin(auth.uid()));
create policy "taxonomie modifiable par editor/admin" on collections for all
  using (is_editor_or_admin(auth.uid())) with check (is_editor_or_admin(auth.uid()));
create policy "taxonomie modifiable par editor/admin" on tags for all
  using (is_editor_or_admin(auth.uid())) with check (is_editor_or_admin(auth.uid()));
create policy "glossaire modifiable par editor/admin" on glossary_terms for all
  using (is_editor_or_admin(auth.uid())) with check (is_editor_or_admin(auth.uid()));
create policy "redirections modifiables par editor/admin" on redirects for all
  using (is_editor_or_admin(auth.uid())) with check (is_editor_or_admin(auth.uid()));

-- ---------------------------------------------------------------------------
-- Tutoriels et versions
-- ---------------------------------------------------------------------------

alter table tutorials enable row level security;
alter table tutorial_versions enable row level security;
alter table tutorial_sources enable row level security;
alter table sources enable row level security;

create policy "tutoriels publiés lisibles par tous" on tutorials for select
  using (status = 'published' or auth.uid() = owner_id or auth.uid() = reviewer_id or is_editor_or_admin(auth.uid()));

create policy "tutoriels créés par contributeur+" on tutorials for insert
  with check (auth.uid() = owner_id);

create policy "tutoriels modifiables par auteur/reviewer/editor" on tutorials for update
  using (auth.uid() = owner_id or auth.uid() = reviewer_id or is_editor_or_admin(auth.uid()));

create policy "versions publiées lisibles par tous" on tutorial_versions for select
  using (
    status = 'published'
    or created_by = auth.uid()
    or is_editor_or_admin(auth.uid())
    or exists (select 1 from tutorials t where t.id = tutorial_id and t.reviewer_id = auth.uid())
  );

create policy "versions créées par leur auteur" on tutorial_versions for insert
  with check (created_by = auth.uid());

-- Une version publiée est immuable : seule une transition de statut
-- (draft -> in_review -> ... ) est autorisée avant publication ; une fois
-- `status = 'published'`, aucune UPDATE n'est permise (nouvelle version à
-- la place). Appliqué ici en excluant les lignes déjà publiées de l'UPDATE.
create policy "versions non publiées modifiables par auteur/editor" on tutorial_versions for update
  using (status <> 'published' and (created_by = auth.uid() or is_editor_or_admin(auth.uid())));

create policy "sources lisibles par tous" on sources for select using (true);
create policy "sources modifiables par contributeur+" on tutorial_sources for all
  using (is_editor_or_admin(auth.uid()) or exists (
    select 1 from tutorial_versions v where v.id = tutorial_version_id and v.created_by = auth.uid()
  ));

-- ---------------------------------------------------------------------------
-- Workflow de relecture
-- ---------------------------------------------------------------------------

alter table reviews enable row level security;
alter table review_comments enable row level security;

create policy "reviews visibles par auteur/reviewer/editor" on reviews for select
  using (
    reviewer_id = auth.uid()
    or is_editor_or_admin(auth.uid())
    or exists (select 1 from tutorial_versions v where v.id = tutorial_version_id and v.created_by = auth.uid())
  );

create policy "reviews créées par reviewer+" on reviews for insert
  with check (has_role(auth.uid(), 'reviewer') or is_editor_or_admin(auth.uid()));

create policy "commentaires suivent la review" on review_comments for select
  using (exists (
    select 1 from reviews r where r.id = review_id
    and (r.reviewer_id = auth.uid() or is_editor_or_admin(auth.uid())
      or exists (select 1 from tutorial_versions v where v.id = r.tutorial_version_id and v.created_by = auth.uid()))
  ));

create policy "commentaires créés par reviewer+" on review_comments for insert
  with check (has_role(auth.uid(), 'reviewer') or is_editor_or_admin(auth.uid()));

-- ---------------------------------------------------------------------------
-- Données personnelles : progression, favoris, IA — accès strictement au
-- propriétaire de la ligne (auth.uid()).
-- ---------------------------------------------------------------------------

alter table user_tutorial_progress enable row level security;
alter table user_step_progress enable row level security;
alter table bookmarks enable row level security;
alter table ai_threads enable row level security;
alter table ai_messages enable row level security;
alter table ai_feedback enable row level security;

create policy "progression privée" on user_tutorial_progress for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "progression d'étape privée" on user_step_progress for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "favoris privés" on bookmarks for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "fils IA privés" on ai_threads for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "messages IA suivent le fil" on ai_messages for all
  using (exists (select 1 from ai_threads t where t.id = thread_id and t.user_id = auth.uid()));
create policy "feedback IA privé" on ai_feedback for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- Assignations et contributions
-- ---------------------------------------------------------------------------

alter table assignments enable row level security;
alter table contributions enable row level security;

create policy "assignations visibles par assigné/assignant/editor" on assignments for select
  using (assigned_to = auth.uid() or assigned_by = auth.uid() or is_editor_or_admin(auth.uid()));
create policy "assignations créées par reviewer+" on assignments for insert
  with check (has_role(auth.uid(), 'reviewer') or is_editor_or_admin(auth.uid()));

create policy "contributions visibles par auteur/reviewer/editor" on contributions for select
  using (submitted_by = auth.uid() or has_role(auth.uid(), 'reviewer') or is_editor_or_admin(auth.uid()));
create policy "contributions créées par contributeur+" on contributions for insert
  with check (submitted_by = auth.uid());

-- ---------------------------------------------------------------------------
-- Profils, rôles, audit
-- ---------------------------------------------------------------------------

alter table profiles enable row level security;
alter table user_roles enable row level security;
alter table audit_logs enable row level security;

create policy "profil visible par soi-même et editor/admin" on profiles for select
  using (auth.uid() = id or is_editor_or_admin(auth.uid()));
create policy "profil modifiable par soi-même" on profiles for update
  using (auth.uid() = id);

create policy "rôles visibles par soi-même et admin" on user_roles for select
  using (auth.uid() = user_id or has_role(auth.uid(), 'admin'));
create policy "rôles modifiables par admin uniquement" on user_roles for all
  using (has_role(auth.uid(), 'admin')) with check (has_role(auth.uid(), 'admin'));

create policy "audit visible par admin uniquement" on audit_logs for select
  using (has_role(auth.uid(), 'admin'));
