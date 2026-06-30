# BattleOS — Operating System for Dance Battles

A mobile-first Progressive Web App for organizing dance battles —
cyphers, crews, registration, judges, emcee runtime, and results.

> Project codename was **DanceOS** during initial scaffolding. The product is
> now **BattleOS**; all user-facing brand surfaces, manifest, icons and the
> database project are wired to the new name.

---

## Stack

| Layer    | Tech                                       |
| -------- | ------------------------------------------ |
| Frontend | React 19 + Tailwind + shadcn/ui            |
| Routing  | react-router-dom v7 (with auth guards)     |
| Auth     | Custom (event code + username + password)  |
| Backend  | FastAPI (Supabase service-role client)     |
| Database | Supabase Postgres                          |
| PWA      | Web App Manifest + SVG icons (no SW yet)   |
| Fonts    | Unbounded (display) · JetBrains Mono       |

## Folder Structure (frontend)

```
frontend/src/
├── App.js                    # Routes + AuthProvider + ProtectedRoute
├── lib/
│   ├── auth.js               # localStorage JWT helpers + role→route map
│   ├── supabase.js           # Supabase browser client (read-only public data)
│   └── utils.js
├── contexts/
│   └── AuthContext.jsx       # session state, login(), logout()
├── components/
│   ├── ProtectedRoute.jsx    # gates routes by auth status + role
│   ├── ui/                   # shadcn/ui primitives
│   ├── layout/
│   │   ├── AppShell.jsx
│   │   ├── AuthShell.jsx
│   │   ├── TopBar.jsx        # brand, status, role/username, logout
│   │   ├── BottomNav.jsx     # role-aware tabs
│   │   └── Marquee.jsx
│   └── common/
│       ├── PageHeader.jsx
│       └── EmptyState.jsx
└── pages/
    ├── Login.jsx
    ├── AdminDashboard.jsx
    ├── RegistrationDesk.jsx
    ├── Emcee.jsx
    ├── Judge.jsx
    ├── Results.jsx
    └── Settings.jsx
```

## Folder Structure (backend)

```
backend/
├── server.py                 # FastAPI app, mounts api_router + auth_router
├── auth.py                   # POST /api/auth/login, GET /api/auth/me
├── requirements.txt
└── .env                      # SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, JWT_SECRET, ...
```

## Auth flow

1. User enters **Event Code + Username + Password** on `/login`.
2. Frontend POSTs to `/api/auth/login`.
3. Backend (with the Supabase service-role key) looks up event by `code`,
   user by `(event_id, username)`, and verifies the password against
   `users.password_hash` using bcrypt.
4. On success it returns `{ token, user }`. The token is a JWT (HS256, 12 h).
5. Frontend stores the JWT in `localStorage` (`battleos.token`) and
   redirects based on `user.role`:
   - `admin` → `/admin`
   - `registration` → `/registration`
   - `judge` → `/judge`
   - `emcee` → `/emcee`
6. `ProtectedRoute` rehydrates the session on refresh by calling
   `GET /api/auth/me` with the bearer token.

## Seeded demo data

After `0003_seed_demo.sql` runs once, the project contains:

- **Event**: Demo Battle · code `DEMO2026` · Berlin, Germany · 2026-09-12 · `Registration Open`
- **Users** (all in Demo Battle):

  | Username | Password   | Role         |
  | -------- | ---------- | ------------ |
  | admin    | admin123   | admin        |
  | reg1     | reg123     | registration |
  | judge1   | judge123   | judge        |
  | judge2   | judge123   | judge        |
  | judge3   | judge123   | judge        |
  | emcee    | emcee123   | emcee        |

These are **demo credentials only**. Rotate them before any real event.

## Environment

`backend/.env`:

```
MONGO_URL=...                       # legacy template var, not used by BattleOS
DB_NAME=...                         # legacy template var, not used by BattleOS
CORS_ORIGINS=*
SUPABASE_URL=https://<project>.supabase.co
SUPABASE_SERVICE_ROLE_KEY=<service-role JWT>
JWT_SECRET=<64-char hex>
```

`frontend/.env`:

```
REACT_APP_BACKEND_URL=https://<your-preview-host>
REACT_APP_SUPABASE_URL=https://<project>.supabase.co
REACT_APP_SUPABASE_ANON_KEY=sb_publishable_...
```
