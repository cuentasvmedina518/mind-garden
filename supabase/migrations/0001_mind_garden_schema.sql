-- MIND GARDEN IUP Schema (PRD Sección 10)
-- Incluye RLS por usuario con (select auth.uid()), índices y catálogo semilla de especies.

create extension if not exists pgcrypto;

-- 1. profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Alex',
  participant_code text not null default 'P-001',
  settings jsonb not null default '{"default_duration_minutes":25,"sound_enabled":true,"animations_enabled":true,"theme":"claro"}'::jsonb,
  created_at timestamptz not null default now()
);

-- 2. goals
create table if not exists public.goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  description text not null default '',
  category text not null check (category in ('Estudio', 'Creatividad', 'Bienestar', 'Personal', 'Otros')),
  target_date date,
  status text not null default 'activo' check (status in ('activo', 'completado', 'archivado')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. tasks
create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  goal_id uuid references public.goals(id) on delete cascade,
  title text not null,
  description text not null default '',
  category text not null default 'Personal',
  priority text not null default 'media' check (priority in ('alta', 'media', 'baja')),
  estimated_minutes integer not null default 25 check (estimated_minutes > 0),
  due_date timestamptz,
  status text not null default 'pendiente' check (status in ('pendiente', 'completada')),
  completion_method text check (completion_method in ('manual', 'session')),
  created_at timestamptz not null default now(),
  completed_at timestamptz
);

-- 4. plant_species (catálogo de referencia)
create table if not exists public.plant_species (
  id text primary key,
  name text not null,
  category text not null default 'General',
  description text not null,
  unlock_rule jsonb not null,
  max_growth_stage integer not null default 5
);

-- 5. plants
create table if not exists public.plants (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  species_id text not null references public.plant_species(id) on delete restrict,
  name text not null,
  growth_stage integer not null default 1 check (growth_stage between 1 and 5),
  growth_points integer not null default 0 check (growth_points >= 0),
  task_id uuid references public.tasks(id) on delete set null,
  task_title text,
  unlocked_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  constraint plants_unique_user_species unique (user_id, species_id)
);

-- 6. study_sessions
create table if not exists public.study_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  task_id uuid references public.tasks(id) on delete set null,
  snippet_version text not null default 'v1.0.0',
  experiment_id text not null default 'exp-invernadero-iup',
  planned_seconds integer not null check (planned_seconds > 0),
  actual_seconds integer not null default 0 check (actual_seconds >= 0),
  status text not null check (status in ('completed', 'cancelled', 'incomplete')),
  started_at timestamptz not null,
  ended_at timestamptz,
  task_completed boolean not null default false,
  config_seconds integer not null default 0,
  error_count integer not null default 0,
  created_at timestamptz not null default now()
);

-- 7. experiment_events
create table if not exists public.experiment_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  session_id uuid not null,
  participant_code text not null,
  event_type text not null,
  timestamp timestamptz not null default now(),
  metadata jsonb not null default '{}'::jsonb,
  snippet_version text not null default 'v1.0.0'
);

-- 8. experiment_reports
create table if not exists public.experiment_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  session_id uuid not null references public.study_sessions(id) on delete cascade,
  participant_code text not null,
  snippet_version text not null default 'v1.0.0',
  metrics jsonb not null default '{}'::jsonb,
  generated_at timestamptz not null default now(),
  constraint experiment_reports_unique_session unique (session_id)
);

-- Indexes for RLS and foreign key joins
create index if not exists goals_user_id_idx on public.goals (user_id);
create index if not exists tasks_user_id_idx on public.tasks (user_id);
create index if not exists tasks_goal_id_idx on public.tasks (goal_id);
create index if not exists plants_user_id_idx on public.plants (user_id);
create index if not exists plants_species_id_idx on public.plants (species_id);
create index if not exists plants_task_id_idx on public.plants (task_id);
create index if not exists study_sessions_user_id_idx on public.study_sessions (user_id);
create index if not exists study_sessions_task_id_idx on public.study_sessions (task_id);
create index if not exists experiment_events_user_id_idx on public.experiment_events (user_id);
create index if not exists experiment_events_session_id_idx on public.experiment_events (session_id);
create index if not exists experiment_reports_user_id_idx on public.experiment_reports (user_id);

-- Enable Row Level Security on every table
alter table public.profiles enable row level security;
alter table public.goals enable row level security;
alter table public.tasks enable row level security;
alter table public.plant_species enable row level security;
alter table public.plants enable row level security;
alter table public.study_sessions enable row level security;
alter table public.experiment_events enable row level security;
alter table public.experiment_reports enable row level security;

-- Grant Data API table permissions
grant select on public.plant_species to anon, authenticated;
grant select, insert, update, delete on public.profiles, public.goals, public.tasks, public.plants, public.study_sessions, public.experiment_events, public.experiment_reports to authenticated;

-- RLS Policies: plant_species (public read)
drop policy if exists plant_species_select_all on public.plant_species;
create policy plant_species_select_all on public.plant_species
  for select to anon, authenticated
  using (true);

-- RLS Policies: profiles
drop policy if exists profiles_select_own on public.profiles;
create policy profiles_select_own on public.profiles
  for select to authenticated
  using ((select auth.uid()) = id);

drop policy if exists profiles_insert_own on public.profiles;
create policy profiles_insert_own on public.profiles
  for insert to authenticated
  with check ((select auth.uid()) = id);

drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own on public.profiles
  for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- RLS Policies: user-owned tables (SELECT, INSERT, UPDATE, DELETE)
drop policy if exists goals_select_own on public.goals;
create policy goals_select_own on public.goals for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists goals_insert_own on public.goals;
create policy goals_insert_own on public.goals for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists goals_update_own on public.goals;
create policy goals_update_own on public.goals for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists goals_delete_own on public.goals;
create policy goals_delete_own on public.goals for delete to authenticated using ((select auth.uid()) = user_id);

drop policy if exists tasks_select_own on public.tasks;
create policy tasks_select_own on public.tasks for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists tasks_insert_own on public.tasks;
create policy tasks_insert_own on public.tasks for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists tasks_update_own on public.tasks;
create policy tasks_update_own on public.tasks for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists tasks_delete_own on public.tasks;
create policy tasks_delete_own on public.tasks for delete to authenticated using ((select auth.uid()) = user_id);

drop policy if exists plants_select_own on public.plants;
create policy plants_select_own on public.plants for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists plants_insert_own on public.plants;
create policy plants_insert_own on public.plants for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists plants_update_own on public.plants;
create policy plants_update_own on public.plants for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists plants_delete_own on public.plants;
create policy plants_delete_own on public.plants for delete to authenticated using ((select auth.uid()) = user_id);

drop policy if exists study_sessions_select_own on public.study_sessions;
create policy study_sessions_select_own on public.study_sessions for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists study_sessions_insert_own on public.study_sessions;
create policy study_sessions_insert_own on public.study_sessions for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists study_sessions_update_own on public.study_sessions;
create policy study_sessions_update_own on public.study_sessions for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists study_sessions_delete_own on public.study_sessions;
create policy study_sessions_delete_own on public.study_sessions for delete to authenticated using ((select auth.uid()) = user_id);

drop policy if exists experiment_events_select_own on public.experiment_events;
create policy experiment_events_select_own on public.experiment_events for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists experiment_events_insert_own on public.experiment_events;
create policy experiment_events_insert_own on public.experiment_events for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists experiment_reports_select_own on public.experiment_reports;
create policy experiment_reports_select_own on public.experiment_reports for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists experiment_reports_insert_own on public.experiment_reports;
create policy experiment_reports_insert_own on public.experiment_reports for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists experiment_reports_update_own on public.experiment_reports;
create policy experiment_reports_update_own on public.experiment_reports for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Seed plant_species
insert into public.plant_species (id, name, category, description, unlock_rule, max_growth_stage)
values
  ('lavanda_serena', 'Lavanda Serena', 'Bienestar', 'Simboliza el primer paso concreto: convertir una intención pendiente en una acción terminada.', '{"type":"tasks_completed","threshold":1,"label":"Completar tu primera tarea (manual o con sesión)."}'::jsonb, 5),
  ('helecho_bosque', 'Helecho del Bosque', 'Estudio', 'Crece en ambientes constantes. Representa tu primera inmersión real en el Invernadero.', '{"type":"valid_sessions","threshold":1,"label":"Finalizar 1 sesión válida de enfoque en el Invernadero."}'::jsonb, 5),
  ('suculenta_terracota', 'Suculenta Terracota', 'Personal', 'Almacena energía de trabajo sostenido y recompensa los primeros minutos acumulados de concentración.', '{"type":"focus_minutes","threshold":25,"label":"Acumular al menos 25 minutos reales de enfoque."}'::jsonb, 5),
  ('romero_estudio', 'Romero de Estudio', 'Estudio', 'Asociado tradicionalmente a la memoria y claridad mental al encadenar varias tareas.', '{"type":"tasks_completed","threshold":3,"label":"Completar 3 tareas registradas."}'::jsonb, 5),
  ('girasol_constante', 'Girasol Constante', 'Creatividad', 'Florece cuando una semilla de objetivo completa todas sus tareas asociadas.', '{"type":"goals_completed","threshold":1,"label":"Completar 1 objetivo completo (todas sus tareas)."}'::jsonb, 5),
  ('bambu_sabio', 'Bambú Sabio', 'Bienestar', 'Requiere paciencia y sesiones reales registradas sin interrupciones canceladas.', '{"type":"valid_sessions","threshold":3,"label":"Finalizar 3 sesiones válidas en el Invernadero."}'::jsonb, 5),
  ('orquidea_nocturna', 'Orquídea Nocturna', 'Creatividad', 'Una especie singular que se abre tras acumular una hora y media de trabajo profundo.', '{"type":"focus_minutes","threshold":90,"label":"Acumular 90 minutos reales de enfoque."}'::jsonb, 5),
  ('loto_calma', 'Loto de Calma', 'Otros', 'Reconoce la constancia sostenida combinando objetivos terminados y tareas ejecutadas.', '{"type":"tasks_and_goals","tasks":10,"goals":2,"label":"Completar 10 tareas y 2 objetivos completos."}'::jsonb, 5)
on conflict (id) do update set
  name = excluded.name,
  category = excluded.category,
  description = excluded.description,
  unlock_rule = excluded.unlock_rule,
  max_growth_stage = excluded.max_growth_stage;
