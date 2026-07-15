-- 0001_core_schema.sql
-- Schéma cible Tutoteamsys — voir docs/product-spec.md §12 et docs/architecture.md.
-- NON EXÉCUTÉ contre une instance réelle dans cette itération : voir
-- docs/adr/0004-scope-iteration-1.md. Toute PR qui active Supabase doit
-- d'abord faire tourner ces migrations contre une instance locale
-- (`npx supabase start && npx supabase db reset`) et ajouter les tests RLS
-- correspondants dans supabase/tests/.

create extension if not exists "pgcrypto";
create extension if not exists "pg_trgm";

-- ---------------------------------------------------------------------------
-- Rôles et profils
-- ---------------------------------------------------------------------------

create table if not exists roles (
  id text primary key,
  label text not null
);

insert into roles (id, label) values
  ('reader', 'Lecteur'),
  ('member', 'Membre'),
  ('contributor', 'Contributeur'),
  ('reviewer', 'Reviewer'),
  ('editor', 'Éditeur'),
  ('admin', 'Administrateur')
on conflict (id) do nothing;

create table if not exists profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null,
  avatar_url text,
  preferred_language text not null default 'fr' check (preferred_language in ('fr', 'nl', 'en')),
  preferred_reading_mode text not null default 'guided' check (preferred_reading_mode in ('quick', 'guided')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists user_roles (
  user_id uuid not null references profiles (id) on delete cascade,
  role_id text not null references roles (id) on delete cascade,
  granted_by uuid references profiles (id),
  granted_at timestamptz not null default now(),
  primary key (user_id, role_id)
);

-- ---------------------------------------------------------------------------
-- Taxonomie
-- ---------------------------------------------------------------------------

create table if not exists platforms (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  color_accent text not null,
  created_at timestamptz not null default now()
);

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists collections (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists tags (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  label text not null
);

-- ---------------------------------------------------------------------------
-- Tutoriels : métadonnées relationnelles + versions immuables en JSONB
-- ---------------------------------------------------------------------------

create table if not exists tutorials (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  owner_id uuid not null references profiles (id),
  reviewer_id uuid references profiles (id),
  current_version_id uuid, -- FK ajoutée après création de tutorial_versions
  status text not null default 'draft'
    check (status in ('draft', 'in_review', 'changes_requested', 'approved', 'published', 'needs_review', 'archived')),
  difficulty text not null check (difficulty in ('beginner', 'intermediate', 'advanced')),
  tutorial_type text not null
    check (tutorial_type in ('launch-checklist', 'implementation', 'audit', 'debugging', 'migration', 'reference', 'incident')),
  language text not null default 'fr' check (language in ('fr', 'nl', 'en')),
  estimated_minutes integer not null check (estimated_minutes > 0),
  is_demo_content boolean not null default false,
  last_verified_at date,
  review_due_at date,
  review_interval_days integer,
  verified_by uuid references profiles (id),
  platform_version_note text,
  source_last_checked_at date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists tutorial_platforms (
  tutorial_id uuid not null references tutorials (id) on delete cascade,
  platform_id uuid not null references platforms (id) on delete cascade,
  primary key (tutorial_id, platform_id)
);

create table if not exists tutorial_categories (
  tutorial_id uuid not null references tutorials (id) on delete cascade,
  category_id uuid not null references categories (id) on delete cascade,
  primary key (tutorial_id, category_id)
);

create table if not exists tutorial_collections (
  tutorial_id uuid not null references tutorials (id) on delete cascade,
  collection_id uuid not null references collections (id) on delete cascade,
  primary key (tutorial_id, collection_id)
);

create table if not exists tutorial_tags (
  tutorial_id uuid not null references tutorials (id) on delete cascade,
  tag_id uuid not null references tags (id) on delete cascade,
  primary key (tutorial_id, tag_id)
);

-- Une version publiée est immuable : appliqué par la policy RLS "no update
-- on published versions" (0005) plutôt que par une contrainte SQL, pour
-- permettre l'écriture normale par l'éditeur applicatif avant publication.
create table if not exists tutorial_versions (
  id uuid primary key default gen_random_uuid(),
  tutorial_id uuid not null references tutorials (id) on delete cascade,
  version_number integer not null,
  status text not null default 'draft'
    check (status in ('draft', 'in_review', 'changes_requested', 'approved', 'published', 'needs_review', 'archived')),
  title text not null,
  summary text not null,
  prerequisites jsonb not null default '[]'::jsonb,
  learning_objectives jsonb not null default '[]'::jsonb,
  -- Contenu complet (étapes + blocs), validé par le schéma Zod applicatif
  -- (src/lib/content/schema.ts) avant écriture. Voir docs/adr/0003.
  content jsonb not null,
  changelog text,
  created_by uuid not null references profiles (id),
  published_at timestamptz,
  published_by uuid references profiles (id),
  created_at timestamptz not null default now(),
  unique (tutorial_id, version_number)
);

alter table tutorials
  add constraint tutorials_current_version_fk
  foreign key (current_version_id) references tutorial_versions (id);

-- ---------------------------------------------------------------------------
-- Sources
-- ---------------------------------------------------------------------------

create table if not exists sources (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  nature text not null
    check (nature in ('official', 'legal', 'internal-procedure', 'field-experience', 'community', 'hypothesis')),
  url text,
  last_checked_at date,
  note text,
  created_at timestamptz not null default now()
);

create table if not exists tutorial_sources (
  tutorial_version_id uuid not null references tutorial_versions (id) on delete cascade,
  source_id uuid not null references sources (id) on delete cascade,
  step_id text, -- ancre de l'étape dans le JSONB de la version, optionnelle
  primary key (tutorial_version_id, source_id)
);

-- ---------------------------------------------------------------------------
-- Workflow éditorial
-- ---------------------------------------------------------------------------

create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  tutorial_version_id uuid not null references tutorial_versions (id) on delete cascade,
  reviewer_id uuid not null references profiles (id),
  decision text not null check (decision in ('approved', 'changes_requested')),
  created_at timestamptz not null default now()
);

create table if not exists review_comments (
  id uuid primary key default gen_random_uuid(),
  review_id uuid not null references reviews (id) on delete cascade,
  step_id text,
  comment text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_tutorials_status on tutorials (status);
create index if not exists idx_tutorials_review_due_at on tutorials (review_due_at);
create index if not exists idx_tutorial_versions_tutorial_id on tutorial_versions (tutorial_id);
