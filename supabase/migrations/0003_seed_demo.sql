-- ============================================================================
-- BattleOS — 0003_seed_demo
-- Seeds one demo event + six demo users (one per role) so login is testable.
-- Passwords are bcrypt-hashed using pgcrypto's crypt() with the 'bf' (bcrypt)
-- algorithm at cost factor 12. The Python bcrypt library accepts $2a$ hashes
-- produced by pgcrypto.
-- ============================================================================
-- Idempotent: re-running re-syncs the demo password hashes but never duplicates.
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1) Demo event ---------------------------------------------------------------
insert into public.events (name, code, venue, city, country, event_date, status)
values (
  'Demo Battle',
  'DEMO2026',
  'The Cypher Spot',
  'Berlin',
  'Germany',
  '2026-09-12',
  'Registration Open'
)
on conflict (code) do update set
  name       = excluded.name,
  venue      = excluded.venue,
  city       = excluded.city,
  country    = excluded.country,
  event_date = excluded.event_date,
  status     = excluded.status;

-- 2) Demo users ---------------------------------------------------------------
with ev as (
  select id from public.events where code = 'DEMO2026'
), seed(username, password, role) as (
  values
    ('admin',  'admin123',  'admin'::user_role),
    ('reg1',   'reg123',    'registration'::user_role),
    ('judge1', 'judge123',  'judge'::user_role),
    ('judge2', 'judge123',  'judge'::user_role),
    ('judge3', 'judge123',  'judge'::user_role),
    ('emcee',  'emcee123',  'emcee'::user_role)
)
insert into public.users (event_id, username, password_hash, role)
select ev.id, s.username, crypt(s.password, gen_salt('bf', 12)), s.role
from ev, seed s
on conflict (event_id, username) do update set
  password_hash = excluded.password_hash,
  role          = excluded.role;
