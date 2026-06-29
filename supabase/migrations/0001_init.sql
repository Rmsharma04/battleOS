-- ============================================================================
-- DanceOS — Initial schema (0001_init)
-- ============================================================================
-- Run this in the Supabase SQL editor (SQL → New query → Paste → Run).
-- Idempotent: safe to re-run; uses IF NOT EXISTS / CREATE OR REPLACE.
-- ============================================================================

-- Extensions ----------------------------------------------------------------
create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- profiles  (1:1 with auth.users)
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id           uuid primary key references auth.users(id) on delete cascade,
  handle       text unique not null,
  display_name text,
  bio          text,
  city         text,
  style_tags   text[] default '{}',
  avatar_url   text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- crews
-- ---------------------------------------------------------------------------
create table if not exists public.crews (
  id           uuid primary key default gen_random_uuid(),
  slug         text unique not null,
  name         text not null,
  tagline      text,
  city         text,
  founded_year int,
  logo_url     text,
  created_by   uuid references public.profiles(id) on delete set null,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create table if not exists public.crew_members (
  crew_id    uuid not null references public.crews(id) on delete cascade,
  profile_id uuid not null references public.profiles(id) on delete cascade,
  role       text not null default 'member',  -- 'leader' | 'member'
  joined_at  timestamptz not null default now(),
  primary key (crew_id, profile_id)
);

-- ---------------------------------------------------------------------------
-- battles
-- ---------------------------------------------------------------------------
create type battle_status as enum ('draft', 'open', 'live', 'completed', 'cancelled');
create type battle_format as enum ('1v1', '2v2', '3v3', 'crew', 'cypher');

create table if not exists public.battles (
  id            uuid primary key default gen_random_uuid(),
  slug          text unique not null,
  name          text not null,
  description   text,
  format        battle_format not null default '1v1',
  status        battle_status not null default 'draft',
  starts_at     timestamptz,
  ends_at       timestamptz,
  location_name text,
  city          text,
  max_entrants  int default 16,
  cover_url     text,
  organizer_id  uuid references public.profiles(id) on delete set null,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index if not exists battles_status_idx     on public.battles (status);
create index if not exists battles_starts_at_idx  on public.battles (starts_at);

-- ---------------------------------------------------------------------------
-- battle_participants  (a dancer or crew entering a battle)
-- ---------------------------------------------------------------------------
create table if not exists public.battle_participants (
  id         uuid primary key default gen_random_uuid(),
  battle_id  uuid not null references public.battles(id) on delete cascade,
  profile_id uuid references public.profiles(id) on delete set null,
  crew_id    uuid references public.crews(id)    on delete set null,
  seed       int,
  status     text not null default 'registered', -- registered | checked_in | eliminated
  joined_at  timestamptz not null default now(),
  check (profile_id is not null or crew_id is not null),
  unique (battle_id, profile_id),
  unique (battle_id, crew_id)
);

-- ---------------------------------------------------------------------------
-- judges
-- ---------------------------------------------------------------------------
create table if not exists public.judges (
  id         uuid primary key default gen_random_uuid(),
  battle_id  uuid not null references public.battles(id) on delete cascade,
  profile_id uuid not null references public.profiles(id) on delete cascade,
  name       text,  -- denormalized fallback for guest judges
  invited_at timestamptz not null default now(),
  unique (battle_id, profile_id)
);

-- ---------------------------------------------------------------------------
-- updated_at trigger
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists trg_profiles_updated on public.profiles;
create trigger trg_profiles_updated before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists trg_crews_updated on public.crews;
create trigger trg_crews_updated before update on public.crews
for each row execute function public.set_updated_at();

drop trigger if exists trg_battles_updated on public.battles;
create trigger trg_battles_updated before update on public.battles
for each row execute function public.set_updated_at();

-- ============================================================================
-- Row Level Security
-- ============================================================================
alter table public.profiles            enable row level security;
alter table public.crews               enable row level security;
alter table public.crew_members        enable row level security;
alter table public.battles             enable row level security;
alter table public.battle_participants enable row level security;
alter table public.judges              enable row level security;

-- profiles: public read, owner write
drop policy if exists "profiles_read_all"   on public.profiles;
create policy "profiles_read_all"   on public.profiles for select using (true);

drop policy if exists "profiles_insert_self" on public.profiles;
create policy "profiles_insert_self" on public.profiles for insert with check (auth.uid() = id);

drop policy if exists "profiles_update_self" on public.profiles;
create policy "profiles_update_self" on public.profiles for update using (auth.uid() = id);

-- crews: public read, authenticated create, creator updates
drop policy if exists "crews_read_all"      on public.crews;
create policy "crews_read_all"      on public.crews for select using (true);

drop policy if exists "crews_insert_auth"   on public.crews;
create policy "crews_insert_auth"   on public.crews for insert
  with check (auth.uid() is not null and auth.uid() = created_by);

drop policy if exists "crews_update_owner"  on public.crews;
create policy "crews_update_owner"  on public.crews for update using (auth.uid() = created_by);

drop policy if exists "crews_delete_owner"  on public.crews;
create policy "crews_delete_owner"  on public.crews for delete using (auth.uid() = created_by);

-- crew_members: public read, member or crew-leader manages
drop policy if exists "crew_members_read_all" on public.crew_members;
create policy "crew_members_read_all" on public.crew_members for select using (true);

drop policy if exists "crew_members_join_self" on public.crew_members;
create policy "crew_members_join_self" on public.crew_members for insert
  with check (auth.uid() = profile_id);

drop policy if exists "crew_members_leave_self" on public.crew_members;
create policy "crew_members_leave_self" on public.crew_members for delete
  using (auth.uid() = profile_id);

-- battles: public read, organizer manages
drop policy if exists "battles_read_all"    on public.battles;
create policy "battles_read_all"    on public.battles for select using (true);

drop policy if exists "battles_insert_auth" on public.battles;
create policy "battles_insert_auth" on public.battles for insert
  with check (auth.uid() is not null and auth.uid() = organizer_id);

drop policy if exists "battles_update_org"  on public.battles;
create policy "battles_update_org"  on public.battles for update using (auth.uid() = organizer_id);

drop policy if exists "battles_delete_org"  on public.battles;
create policy "battles_delete_org"  on public.battles for delete using (auth.uid() = organizer_id);

-- battle_participants: public read, signup/leave by self
drop policy if exists "bp_read_all"       on public.battle_participants;
create policy "bp_read_all"       on public.battle_participants for select using (true);

drop policy if exists "bp_join_self"      on public.battle_participants;
create policy "bp_join_self"      on public.battle_participants for insert
  with check (auth.uid() = profile_id);

drop policy if exists "bp_leave_self"     on public.battle_participants;
create policy "bp_leave_self"     on public.battle_participants for delete
  using (auth.uid() = profile_id);

-- judges: public read, organizer manages (via battle ownership)
drop policy if exists "judges_read_all"   on public.judges;
create policy "judges_read_all"   on public.judges for select using (true);

drop policy if exists "judges_insert_org" on public.judges;
create policy "judges_insert_org" on public.judges for insert with check (
  exists (select 1 from public.battles b
          where b.id = battle_id and b.organizer_id = auth.uid())
);

drop policy if exists "judges_delete_org" on public.judges;
create policy "judges_delete_org" on public.judges for delete using (
  exists (select 1 from public.battles b
          where b.id = battle_id and b.organizer_id = auth.uid())
);

-- ============================================================================
-- Done.
-- ============================================================================
