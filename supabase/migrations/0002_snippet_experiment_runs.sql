-- Tabla compartida para reportes comparativos multiparámetro de snippets (PRD Secciones 11, 12 y 13)
-- No almacena datos personales (solo códigos seudónimos y métricas experimentales reales).

create table if not exists public.snippet_experiment_runs (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null,
  snippet_type text not null check (snippet_type in ('semillas', 'invernadero')),
  snippet_version text not null default 'v1.0.0',
  experiment_id text not null,
  participant_code text not null check (char_length(trim(participant_code)) between 2 and 32),
  status text not null check (status in ('completed', 'cancelled', 'incomplete')),
  config_seconds integer not null default 0 check (config_seconds >= 0),
  planned_seconds integer not null default 0 check (planned_seconds >= 0),
  actual_seconds integer not null default 0 check (actual_seconds >= 0),
  error_count integer not null default 0 check (error_count >= 0),
  tasks_completed integer not null default 0 check (tasks_completed >= 0),
  tasks_assigned integer not null default 0 check (tasks_assigned >= 0),
  steps_correct_pct numeric(5,2) not null default 0 check (steps_correct_pct >= 0 and steps_correct_pct <= 100),
  task_completed boolean not null default false,
  incident_note text not null default '',
  metrics jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  constraint snippet_runs_unique_session unique (session_id)
);

create index if not exists snippet_runs_type_created_idx
  on public.snippet_experiment_runs (snippet_type, created_at desc);

alter table public.snippet_experiment_runs enable row level security;

grant select, insert on public.snippet_experiment_runs to anon, authenticated;

create policy snippet_runs_select_public on public.snippet_experiment_runs
  for select to anon, authenticated
  using (true);

create policy snippet_runs_insert_validated on public.snippet_experiment_runs
  for insert to anon, authenticated
  with check (
    char_length(trim(participant_code)) between 2 and 32
    and snippet_type in ('semillas', 'invernadero')
    and status in ('completed', 'cancelled', 'incomplete')
    and config_seconds >= 0
    and planned_seconds >= 0
    and actual_seconds >= 0
    and error_count >= 0
  );
