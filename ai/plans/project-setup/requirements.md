# Requirements: Project setup + UI component library

Planned: 2026-11-11 (autonomous mode; see Assumptions)

## Overview

Create the empty but working Astro app that every later feature builds on:

- Astro 7.4 server app (`output: 'server'`, `@astrojs/node` standalone) with
  TypeScript strict, Tailwind 4.3 and daisyUI 5.7.
- The `showoff` daisyUI theme and fonts from the prototype.
- Database plumbing: SQLite through better-sqlite3 and Drizzle, WAL mode,
  migrations folder, `db:generate` / `db:migrate` scripts. **No tables yet.**
  The first table (users) comes with "Accounts & admin".
- `npm run lint`, `npm run check`, and `npm run build` all pass.
- One `Dockerfile` that Dokploy can build and run, with data on `/data`.
- An atomic UI component library (our own Astro components on top of
  daisyUI) and a reference that developers and agents read before building
  screens.

This feature has no user-facing product screens. The only pages are a
placeholder home page and a dev-only component catalog.

## UI reference

Source: `ai/prototype/blueprint.md` › Shared Components and Theme, and
`ai/prototype/index.html` (theme block at the top of the file).

- Theme values: copy exactly from the `[data-theme="showoff"]` block in
  `index.html` (colours, `--radius-selector` 1rem, `--radius-field` 0.75rem,
  `--radius-box` 1.25rem). Light only.
- Fonts: Bricolage Grotesque (headings, class `font-display`, weights 600
  and 800) and Plus Jakarta Sans (body, weights 400–700).
- Deviation from the prototype: no Alpine.js. Interactivity (modal open and
  close, toast hide) uses small `<script>` blocks, as CONSTRAINTS requires.

## Component library

Location: `src/components/atoms/`, `src/components/molecules/`,
`src/components/organisms/`, and layouts in `src/layouts/`. PascalCase file
names. Every component has a typed `Props` interface. Shared prop types
(for example the avatar value) live in `src/components/types.ts`.

Rule: if daisyUI already provides it as a class (`btn`, `input`, `select`,
`textarea`, `toggle`, `tabs`, `alert`, `badge`, `card`, `dock`, `navbar`,
`dropdown`, `progress`, `modal`), use the class directly in pages. Only make
a component when it adds structure, behaviour, or accessibility that would
otherwise be copied around.

Starting list (from blueprint › Shared Components, plus form basics that
"Accounts & admin" needs first):

| Level | Component | Purpose |
|---|---|---|
| atom | `Logo` | Logo mark + "Showoff Friday" wordmark, links to `/` |
| atom | `Avatar` | Emoji or uploaded photo, sizes sm / md / lg, accessible name |
| atom | `StatusBadge` | Edition phase badge: Reveal on Friday / Voting open / Results are in |
| atom | `TagBadge` | One project tag |
| atom | `ReactionCount` | Read-only emoji + count with an accessible label ("3 people said Mind-blown") |
| molecule | `FormField` | Label + input/textarea + hint + inline error + optional character counter; long hints wrap on phones |
| molecule | `ReactionButton` | Emoji + label + count, pressed state (`aria-pressed`), disabled state with reason |
| molecule | `ProjectRow` | Small cover, title, author, extra text slot |
| molecule | `StatCard` | Number + label (turnout, streaks, totals) |
| molecule | `EmptyState` | Icon, short text, optional action slot |
| organism | `TopNav` | Desktop links + phone slim bar with avatar menu; admin link only for admins; active link from the URL |
| organism | `BottomDock` | Phone dock: Friday, Teasers, centre "+" Post, Archive, Me |
| organism | `ProjectCard` | Cover, photo count, "Yours" badge, title, tagline, author, non-zero reaction counts |
| organism | `Modal` | `<dialog>`, bottom sheet on phone and centred on desktop (`modal-bottom sm:modal-middle`), opened by a trigger button |
| organism | `Toast` | Top-centre success message that hides itself; driven by a prop so a page can show a message after a redirect |
| organism | `PageHeader` | Optional back link, title, subtitle, actions slot |
| layout | `BaseLayout` | `<html data-theme="showoff">`, head, fonts, global CSS |
| layout | `AppLayout` | BaseLayout + TopNav + BottomDock + `<main>` + Toast; takes the current user as a prop |
| layout | `AuthLayout` | BaseLayout, centred card, no navigation (login page) |

Components take plain props (title, author name, avatar, counts), not
database rows. Later features map rows to props. There is no database
schema yet.

Navigation routes are defined once in `src/lib/constants.ts`:
`/` This Friday, `/teasers`, `/archive`, `/hall-of-fame`, `/projects/new`,
`/settings`, `/admin`, and the profile link `/members/<id>`. Pages behind
these routes come with later features. Until then the links return 404.

## Component reference

Both forms (they serve different readers):

1. `docs/components.md` — for agents and developers. One section per
   component: file path, purpose, props, a short usage example, and the
   daisyUI classes to use directly instead of a new component. Agents read
   this before building any screen.
2. `/styleguide` page — a dev-only catalog that renders every component with
   sample data, for checking the look at 375px and desktop widths. In
   production builds it returns 404 (`import.meta.env.DEV` check).

`ai/CONSTRAINTS.md` › Coding Conventions gets one line pointing to
`docs/components.md`.

## Runtime and data

- Env vars (documented in `.env.example`): `DATA_DIR` (default `./data` in
  dev, `/data` in Docker) and `TEAM_TIMEZONE` (default `UTC`).
- `src/lib/config.ts` reads them. Other tunable values (image limits, emoji
  set) are added by the features that need them.
- Database file: `${DATA_DIR}/app.db`. Uploads folder: `${DATA_DIR}/uploads`
  (created by the Projects feature). Session files: decided in
  "Accounts & admin".
- `src/lib/db/index.ts` creates `DATA_DIR` if missing, opens the database,
  sets `journal_mode = WAL`, `foreign_keys = ON`, and `busy_timeout`, and
  applies pending Drizzle migrations on first load. When the migrations
  folder has no journal yet, it skips this step without an error.
- `npm run db:generate` (drizzle-kit generate) and `npm run db:migrate`
  (drizzle-kit migrate). Migration SQL in `drizzle/` is committed.

## Docker

- Multi-stage `Dockerfile` on `node:26-slim` (or `-alpine` if better-sqlite3
  installs cleanly there). Build stage: `npm ci`, `npm run build`, prune dev
  dependencies. Run stage: `dist/`, `node_modules/`, `drizzle/`,
  `package.json`; `HOST=0.0.0.0`, `PORT=4321`, `DATA_DIR=/data`; runs
  `node dist/server/entry.mjs` as a non-root user.
- `.dockerignore` excludes `node_modules`, `dist`, `data`, `.git`, `ai/`.
- `README.md`: what the app is, dev setup, scripts, env vars, and Dokploy
  notes (mount a volume at `/data`, set `TEAM_TIMEZONE`).

## Acceptance criteria

- `npm install && npm run dev` serves `/` (placeholder inside `AppLayout`)
  and `/styleguide`.
- `npm run lint && npm run check && npm run build` passes with no warnings
  treated as errors.
- `/styleguide` shows every component in the table above. At 375px wide
  there is no horizontal scroll. Colours, fonts, and radius match the
  prototype.
- `/styleguide` returns 404 in the production build.
- Starting the app creates `${DATA_DIR}/app.db` in WAL mode.
- `docker build` succeeds and the container serves `/` on port 4321 with a
  volume on `/data`. If Docker is not available on the dev host, this is
  verified on the first Dokploy deploy, and the task says so.
- `docs/components.md` covers every component, and CONSTRAINTS points to it.
- Reaction, status, and avatar components always have a text label or
  accessible name. Motion stops under `prefers-reduced-motion`.

## Out of scope

- Any database table, login, sessions, or the auth middleware ("Accounts &
  admin").
- Real product pages (This Friday, Post, Vote, and so on).
- Image upload and resizing code ("Projects").
- Tests, CI pipeline, health-check endpoint.

## Ruled out

- Alpine.js (used in the prototype): CONSTRAINTS allows only small
  `<script>` blocks, no extra runtime packages.
- Wrapper components for plain daisyUI classes (a `Button` around `btn`):
  extra code with no gain; daisyUI classes are used directly.
- A UI framework (React, Svelte) for the library: excluded by CONSTRAINTS.

## Assumptions (autonomous mode)

- Component reference is both a markdown doc and a dev-only catalog page
  (PROGRESS open question). The markdown doc is the one agents must read.
- The catalog page lives at `/styleguide`. When "Accounts & admin" adds the
  auth middleware, it needs a login like every other page (dev only anyway).
- `DATA_DIR` env var with the defaults above (not named in CONSTRAINTS).
- Migrations run on app start (CONSTRAINTS allows start or `db:migrate`).
- Profile URL is `/members/<id>`.
- The Friday cycle and team timezone questions in PROGRESS are not needed
  here; they stay open for "Friday editions".
