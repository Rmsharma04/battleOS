-- ============================================================================
-- BattleOS — 0002_events_extended
-- Adds operational columns to events: code, venue, city, country, event_date,
-- status. Adds the event_status enum.
-- ============================================================================
-- Run in the Supabase SQL editor or via the Management API.
-- Idempotent.
-- ============================================================================

-- event_status enum -----------------------------------------------------------
do $$
begin
  if not exists (select 1 from pg_type where typname = 'event_status') then
    create type event_status as enum (
      'Draft',
      'Registration Open',
      'Live',
      'Completed',
      'Archived'
    );
  end if;
end
$$;

-- columns ---------------------------------------------------------------------
alter table public.events add column if not exists code        text;
alter table public.events add column if not exists venue       text;
alter table public.events add column if not exists city        text;
alter table public.events add column if not exists country     text;
alter table public.events add column if not exists event_date  date;
alter table public.events add column if not exists status      event_status not null default 'Draft';

-- constraints -----------------------------------------------------------------
-- unique event code (case-insensitive: enforce by storing upper-cased values
-- at the application layer; here we just enforce strict uniqueness).
do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'events_code_key'
  ) then
    alter table public.events add constraint events_code_key unique (code);
  end if;
end
$$;

-- code is required for every event going forward. Backfill is unnecessary
-- because the project starts with no rows; we just enforce NOT NULL.
do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public'
      and table_name   = 'events'
      and column_name  = 'code'
      and is_nullable  = 'YES'
  ) then
    alter table public.events alter column code set not null;
  end if;
end
$$;

create index if not exists events_status_idx     on public.events (status);
create index if not exists events_event_date_idx on public.events (event_date);
