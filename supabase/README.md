# DanceOS — Supabase

Project URL is configured in `frontend/.env` as `REACT_APP_SUPABASE_URL` and the
anon key as `REACT_APP_SUPABASE_ANON_KEY`. The browser client is wired in
`frontend/src/lib/supabase.js`.

## Applying the schema

The Supabase **anon key cannot execute DDL** (creating tables / policies). Run
the migration once in the dashboard:

1. Open <https://supabase.com/dashboard/project/hathejywizgwplqoqpxy/sql/new>
2. Paste the entire contents of `migrations/0001_init.sql`
3. Click **Run**

You should see "Success. No rows returned." Tables will appear under
**Database → Tables**: `profiles`, `crews`, `crew_members`, `battles`,
`battle_participants`, `judges`.

## Tables

| Table                  | Purpose                                                              |
| ---------------------- | -------------------------------------------------------------------- |
| `profiles`             | 1:1 with `auth.users`. Handle, display name, style tags, city.       |
| `crews`                | Squad registry. Slug, name, tagline, city, logo.                     |
| `crew_members`         | Many-to-many membership (`crew_id`, `profile_id`, `role`).           |
| `battles`              | Cypher / battle event. Format, status, time, location, organizer.    |
| `battle_participants`  | Entrants (dancer or crew). Seed, check-in status.                    |
| `judges`               | Battle judging panel, linked to a profile.                           |

## Row Level Security

RLS is enabled on every table. Highlights:

- All public reads are open (`select`).
- Profile / crew / battle writes require the matching `auth.uid()` (no
  cross-user mutation).
- Judges can only be added/removed by the battle organizer.

## Re-running

The migration is idempotent (`if not exists` / `drop policy if exists ...`),
so it's safe to re-run after edits.
