# DanceOS

> The operating system for dance battles.

A mobile-first Progressive Web App for organizing cyphers, crews, judges and
brackets. This repository currently contains the **foundation only** —
project structure, design system and routed page shells. No real features are
wired up yet.

---

## Stack

| Layer    | Tech                                  |
| -------- | ------------------------------------- |
| Frontend | React 19 + Tailwind + shadcn/ui       |
| Routing  | react-router-dom v7                   |
| Backend  | Supabase (client scaffolded)          |
| PWA      | Web App Manifest + icons (no SW yet)  |
| Fonts    | Unbounded (display) · JetBrains Mono  |

## Folder Structure (frontend)

```
frontend/src/
├── App.js                    # Router + AppShell wiring
├── App.css                   # App-level reset
├── index.js                  # Entry
├── index.css                 # Tailwind + DanceOS design tokens
├── lib/
│   ├── utils.js              # cn() helper for shadcn
│   └── supabase.js           # Supabase client (optional credentials)
├── constants/
│   └── testIds/              # data-testid registries
├── components/
│   ├── ui/                   # shadcn/ui primitives (preinstalled)
│   ├── layout/
│   │   ├── AppShell.jsx      # Top bar + main + bottom nav
│   │   ├── TopBar.jsx
│   │   ├── BottomNav.jsx
│   │   └── Marquee.jsx       # Brutalist scrolling strip
│   └── common/
│       ├── PageHeader.jsx
│       └── EmptyState.jsx
└── pages/
    ├── Home.jsx              # Dashboard hero + module tiles
    ├── Battles.jsx
    ├── Crews.jsx
    ├── Profile.jsx
    └── Settings.jsx
```

## Environment

Add Supabase credentials to `frontend/.env` when ready:

```
REACT_APP_SUPABASE_URL=https://<your-project>.supabase.co
REACT_APP_SUPABASE_ANON_KEY=<your-anon-key>
```

The Supabase client is exported as `null` when these are missing, so feature
code can safely guard usage.

## PWA

`public/manifest.json` and SVG icons are in place. Installing the app from a
mobile browser will show the DanceOS icon and a standalone display mode. A
service worker / offline shell is intentionally **not** included yet.
