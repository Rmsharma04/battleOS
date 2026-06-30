-- ============================================================================
-- DanceOS — Database schema (0001_init)
-- Scope: events + users (with roles). No participant tables yet.
-- ============================================================================
-- Run this in the Supabase SQL editor:
--   https://supabase.com/dashboard/project/hathejywizgwplqoqpxy/sql/new
-- Idempotent: safe to re-run.
-- ============================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- OPTIONAL: clean up any tables from earlier experimental schemas.
-- Uncomment these lines if you had previously run a different migration on
-- this project and want a clean slate. Otherwise leave commented.
-- ---------------------------------------------------------------------------
-- drop table if exists public.battle_participants cascade;
-- drop table if exists public.judges              cascade;
-- drop table if exists public.crew_members        cascade;
-- drop table if exists public.battles             cascade;
-- drop table if exists public.crews               cascade;
-- drop table if exists public.profiles            cascade;
-- drop type  if exists battle_status              cascade;
-- drop type  if exists battle_format              cascade;

-- ---------------------------------------------------------------------------
-- events
-- ---------------------------------------------------------------------------
create table if not exists public.events (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- user_role enum: admin | registration | judge | emcee
-- ---------------------------------------------------------------------------
do $$
begin
  if not exists (select 1 from pg_type where typname = 'user_role') then
    create type user_role as enum ('admin', 'registration', 'judge', 'emcee');
  end if;
end
$$;

-- ---------------------------------------------------------------------------
-- users
--   - Belongs to one event (event_id FK).
--   - username is unique within an event.
--   - password_hash holds a bcrypt/argon2 hash. Plaintext passwords are never
--     stored — hashing happens at the application layer before insert.
-- ---------------------------------------------------------------------------
create table if not exists public.users (
  id            uuid primary key default gen_random_uuid(),
  event_id      uuid not null references public.events(id) on delete cascade,
  username      text not null,
  password_hash text not null,
  role          user_role not null,
  created_at    timestamptz not null default now(),
  unique (event_id, username)
);

create index if not exists users_event_id_idx on public.users (event_id);
create index if not exists users_role_idx     on public.users (role);

-- ============================================================================
-- Row Level Security
-- ============================================================================
alter table public.events enable row level security;
alter table public.users  enable row level security;

-- events: public read is fine (event names are not sensitive).
drop policy if exists "events_read_all" on public.events;
create policy "events_read_all" on public.events for select using (true);

-- users: no anon policies on purpose. password_hash must never be readable by
-- the anon key. Writes/reads will be performed by your server-side code with
-- the service role key, or by future authenticated policies. RLS enabled with
-- no policies = default deny for the anon client.

-- ============================================================================
-- Done.
-- ============================================================================
