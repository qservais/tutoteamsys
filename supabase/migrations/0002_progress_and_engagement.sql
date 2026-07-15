-- 0002_progress_and_engagement.sql
-- Progression utilisateur, favoris, assignations, contributions — séparés
-- du contenu versionné (docs/product-spec.md §12.2).

create table if not exists user_tutorial_progress (
  user_id uuid not null references profiles (id) on delete cascade,
  tutorial_id uuid not null references tutorials (id) on delete cascade,
  tutorial_version_id uuid not null references tutorial_versions (id),
  last_step_id text,
  completed_step_ids jsonb not null default '[]'::jsonb,
  favorited boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, tutorial_id)
);

create table if not exists user_step_progress (
  user_id uuid not null references profiles (id) on delete cascade,
  tutorial_id uuid not null references tutorials (id) on delete cascade,
  step_id text not null,
  completed boolean not null default false,
  checked_validation_ids jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, tutorial_id, step_id)
);

create table if not exists bookmarks (
  user_id uuid not null references profiles (id) on delete cascade,
  tutorial_id uuid not null references tutorials (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, tutorial_id)
);

create table if not exists assignments (
  id uuid primary key default gen_random_uuid(),
  tutorial_id uuid not null references tutorials (id) on delete cascade,
  assigned_to uuid not null references profiles (id) on delete cascade,
  assigned_by uuid not null references profiles (id),
  due_at date,
  note text,
  created_at timestamptz not null default now()
);

create table if not exists contributions (
  id uuid primary key default gen_random_uuid(),
  tutorial_id uuid references tutorials (id) on delete set null,
  submitted_by uuid not null references profiles (id),
  kind text not null check (kind in ('correction', 'new-tutorial', 'field-note')),
  summary text not null,
  proposed_content jsonb,
  status text not null default 'submitted' check (status in ('submitted', 'in_review', 'merged', 'rejected')),
  created_at timestamptz not null default now()
);

create index if not exists idx_assignments_assigned_to on assignments (assigned_to);
create index if not exists idx_contributions_status on contributions (status);
