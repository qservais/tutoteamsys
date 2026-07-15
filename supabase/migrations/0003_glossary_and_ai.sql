-- 0003_glossary_and_ai.sql
-- Glossaire et couche IA (Phase E, non branchée dans cette itération —
-- voir docs/ai-safety.md). pgvector est requis pour knowledge_chunks.

create extension if not exists "vector";

create table if not exists glossary_terms (
  id uuid primary key default gen_random_uuid(),
  term text not null,
  definition text not null,
  related_tutorial_ids jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

-- Embeddings calculés uniquement sur les versions publiées (docs/product-spec.md §12.2).
create table if not exists knowledge_chunks (
  id uuid primary key default gen_random_uuid(),
  tutorial_version_id uuid not null references tutorial_versions (id) on delete cascade,
  step_id text not null,
  anchor text not null,
  content text not null,
  embedding vector(1536),
  created_at timestamptz not null default now()
);

create index if not exists idx_knowledge_chunks_version on knowledge_chunks (tutorial_version_id);

create table if not exists ai_threads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles (id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists ai_messages (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid not null references ai_threads (id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  -- Contenu de la question/réponse. Ne jamais journaliser de secret ou de
  -- donnée client — voir docs/ai-safety.md.
  content text not null,
  model text,
  system_prompt_hash text,
  cited_chunk_ids jsonb not null default '[]'::jsonb,
  refused boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists ai_feedback (
  id uuid primary key default gen_random_uuid(),
  message_id uuid not null references ai_messages (id) on delete cascade,
  user_id uuid references profiles (id),
  useful boolean not null,
  comment text,
  created_at timestamptz not null default now()
);
