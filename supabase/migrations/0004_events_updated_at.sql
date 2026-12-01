-- ============================================================================
-- BattleOS — 0004_events_updated_at
-- Adds updated_at for event list "Last Updated" and keeps it current on writes.
-- Idempotent. Run in the Supabase SQL editor.
-- ============================================================================

alter table public.events
  add column if not exists updated_at timestamptz not null default now();

-- Backfill any rows that somehow lack a stamp (safe no-op if already set).
update public.events
set updated_at = coalesce(updated_at, created_at, now())
where updated_at is null;

create or replace function public.set_events_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists events_set_updated_at on public.events;
create trigger events_set_updated_at
  before update on public.events
  for each row
  execute function public.set_events_updated_at();
