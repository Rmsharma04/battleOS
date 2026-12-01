# DanceOS — Supabase

Project URL and anon key live in `frontend/.env`:

- `REACT_APP_SUPABASE_URL`
- `REACT_APP_SUPABASE_ANON_KEY`

The browser client is wired in `frontend/src/lib/supabase.js`.

## Applying the schema

The Supabase **anon key cannot execute DDL** (creating tables / enums /
policies). Run the migration once in the dashboard:

1. Open <https://supabase.com/dashboard/project/hathejywizgwplqoqpxy/sql/new>
2. Run migrations in order: `0001_init.sql` → `0002_events_extended.sql` →
   `0003_seed_demo.sql` → `0004_events_updated_at.sql`
3. Click **Run** for each

You should see "Success. No rows returned." Tables will appear under
**Database → Tables**: `events`, `users`.

`0004` adds `events.updated_at` (required for Admin event list “Last Updated”).

## Tables

| Table    | Columns                                                                         |
| -------- | ------------------------------------------------------------------------------- |
| `events` | `id` (uuid, pk) · `name` (text) · `created_at`                                  |
| `users`  | `id` (uuid, pk) · `event_id` (fk → events) · `username` · `password_hash` · `role` (`admin` \| `registration` \| `judge` \| `emcee`) · `created_at` |

Constraints:

- A user belongs to exactly one event (`event_id` is `NOT NULL`).
- `(event_id, username)` is unique — usernames are scoped to an event.
- Roles are enforced by the `user_role` PostgreSQL enum.
- Deleting an event cascades to its users.

## Passwords

The `users.password_hash` column holds a one-way hash (bcrypt or argon2id).
Plaintext passwords are **never** stored or sent to Supabase — hashing happens
in the application layer before insert. The bcrypt implementation will be
added when you ask for the login/registration wiring (not yet built).

## Row Level Security

- `events` — RLS enabled, public `select` allowed.
- `users`  — RLS enabled, **no policies**. The anon key cannot read or write
  this table, so `password_hash` is never exposed to the browser. All user
  reads/writes will be performed by server-side code using the service role
  key (added later when auth is wired).

## Re-running

The migration is idempotent (`if not exists`, `do $$ ... $$`,
`drop policy if exists`). Safe to re-run after edits.
