# DanceOS — PRD

## Original problem statement
> I want to build a Progressive Web App called DanceOS.
> Purpose: The app is an operating system for dance battles.
> The first version should only focus on making dance battles easier to organize.
> Technology: React, Tailwind, Supabase, Mobile-first responsive design, Progressive Web App.
> Please create the project structure only. Do not build any features yet. I want a clean folder structure and a beautiful UI foundation.

## User choices (verbatim)
- Supabase client: **a) Set up the Supabase client**
- Design vibe: **d) You decide — surprise me**
- Foundation pages: **a) Home + Battles + Crews + Profile + Settings**
- PWA scope: **just manifest and icons for now**

## Architecture (current)
- React 19 + react-router-dom v7, mobile-first PWA
- Tailwind + shadcn/ui preinstalled; design tokens overridden for dark neo-brutalist theme
- Supabase JS client scaffolded at `src/lib/supabase.js` (reads `REACT_APP_SUPABASE_URL` / `REACT_APP_SUPABASE_ANON_KEY`; exports `null` if missing — safe to import)
- PWA manifest + 192/512 SVG icons in `public/`
- Backend (FastAPI + MongoDB) untouched — not used by DanceOS yet
- Fonts: Unbounded (display) + JetBrains Mono (body) via Google Fonts

## Foundation pages (shells with empty states, no features)
- `/` Home — kinetic hero, marquee strip, module tiles, status panel
- `/battles` Battles — page header + brutalist empty state
- `/crews` Crews — page header + brutalist empty state
- `/profile` Profile — page header + brutalist empty state
- `/settings` Settings — preferences list (read-only) + Supabase status row

## Implemented (2026-02)
- Project structure: `pages/`, `components/layout/`, `components/common/`, `lib/`, `constants/testIds/`
- AppShell with sticky TopBar (live clock + status pills) + fixed BottomNav (5 tabs, safe-area aware)
- Reusable `PageHeader`, `EmptyState`, `Marquee` components
- Design tokens in `index.css`: acid yellow `#EAFF00`, hot red `#FF3B30`, dark stack `#050505 / #0A0A0A / #0F0F0F`, 1px hairline borders, zero radius, grain texture util
- Supabase client wiring (placeholder env vars; no DB calls yet)
- PWA manifest + icons + theme-color + apple-touch meta
- README documenting structure and env setup

## User personas
- **Organizer** — sets up cyphers, brackets, judging panels
- **Dancer / Crew member** — registers, joins battles, tracks identity
- **Judge** — receives scoring sheets in-app (future)
- **Spectator** — follows live cyphers, leaderboards (future)

## Prioritized backlog
### P0 — next slice (make battles easier to organize)
- Battles: create-battle form (name, date, location, format, max entrants)
- Battles: list view with status badges
- Crews: create + browse
- Supabase schema: `battles`, `crews`, `participants`, `judges`
- Auth: sign up / sign in (Supabase Auth — magic link or email/password)

### P1
- Brackets engine (single elimination, round robin)
- Judge scoring UI on mobile
- Live battle runtime (current match, timer, advance)
- Profile editor + battle history

### P2
- Service worker / offline shell
- Push notifications for upcoming battles
- Shareable battle pages + result cards (social export)
- Crew reputation / city leaderboards

## Next tasks
1. Confirm Supabase project + share URL/anon key
2. Define Supabase tables for battles + crews
3. Build P0 create/list flows for Battles + Crews
