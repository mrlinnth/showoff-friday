# Project Constraints
Generated: 2026-11-11
Confirmed by developer: yes (autonomous mode; assumptions listed at the end)

## Project
Showoff Friday: a small, login-only team website (10–20 people) where members show off hobby projects every Friday, with anonymous reactions and votes, awards, streaks, and badges. One install for one team. It is built from scratch and must be live within 7 days (by Friday 2026-11-20).

## Stack & Versions

Versions checked on the npm registry on 2026-11-11. Every major version listed came out at least 3 months ago. Pin the major and minor versions shown; do not upgrade a major version without asking.

| Package / Framework | Version | Notes |
|---|---|---|
| Node.js | 26 LTS | Same as the host (v26.13). Docker image `node:26-alpine` or `node:26-slim` (pick the one where `better-sqlite3` builds or has prebuilt binaries) |
| Astro | 7.4 | `output: 'server'` (on-demand rendering). Use Astro Actions for form posts and mutations, Astro sessions for login state, and middleware for the auth guard |
| @astrojs/node | 11.1 | `mode: 'standalone'`. Use its default session driver, with session files on the data volume |
| TypeScript | 6.0 | Not 7.0: `@astrojs/check` (peer `^5 \|\| ^6`) and `typescript-eslint` (peer `<6.1`) do not support 7 yet |
| @astrojs/check | 0.9 | For `astro check` (type check) |
| Tailwind CSS | 4.3 | Through `@tailwindcss/vite` 4.3; no `tailwind.config.js` (the config lives in CSS) |
| daisyUI | 5.7 | `@plugin "daisyui"` in the main CSS file. Use daisyUI components; do not hand-build what it provides |
| SQLite | through better-sqlite3 13.1 | One database file on the data volume. WAL mode on |
| drizzle-orm | 0.45 | Schema in TypeScript |
| drizzle-kit | 0.31 | Generates migration SQL files that are committed. Migrations run on app start or through `npm run db:migrate` |
| @node-rs/argon2 | 2.2 | Password hashing (argon2id) |
| ESLint | 10 | With `eslint-plugin-astro` 3.2 and `typescript-eslint` 8.72 |
| Prettier | 3.10 | With `prettier-plugin-astro` 1.1 |
| Package manager | npm | Run directly on the host; no Docker for development |
| Repo / CI | GitLab | No CI pipeline at first; Dokploy builds from the GitLab repo |
| Deploy | Dokploy, one `Dockerfile` | One container. Mount a volume at `/data` for `app.db`, sessions, and `uploads/` |

No other runtime packages without asking. In particular, no UI framework islands (React, Svelte, Vue). Interactivity uses small `<script>` blocks in Astro components and Astro Actions.

## Language Standards

- **TypeScript**: strict mode (`astro/tsconfigs/strict` or stricter); no `any`; explicit return types on exported functions; types for DB rows come from the Drizzle schema (`$inferSelect`), not hand-written copies.
- **CSS**: Tailwind 4 utilities plus daisyUI 5 components. Theme colours, fonts, and radius are defined once as a custom daisyUI theme in the main CSS file, so components never use one-off colour values. Mobile first: design for about 375px wide, then add `md:` and `lg:` styles. Reactions, awards, and statuses always show a text label or accessible name, not colour or emoji alone. Respect `prefers-reduced-motion`.

## Coding Conventions

- Pages in `src/pages/`, layouts in `src/layouts/`, components in `src/components/`, server code in `src/lib/` (for example `db/`, `auth.ts`, `editions.ts`, `images.ts`), and actions in `src/actions/`.
- Pages and actions stay thin: validate (with the `astro:schema` / Zod input on actions), check permissions, and call a function in `src/lib/`. Business rules (which edition a project belongs to, whether voting is open, tallies, streaks, badges) live in `src/lib/` as plain functions.
- Fixed value sets (role, reaction emoji, badge) are TypeScript `as const` arrays or objects in one place, each with its labels. No magic strings in pages.
- Tunable values (team timezone, voting close time, max images, image byte limit, emoji set) live in one `src/lib/config.ts`, read from env where a value differs per install.
- Auth: middleware loads the user from the session into `Astro.locals.user`. Every page except `/login` needs a user, and `/admin/*` needs role `admin`. Deactivated users cannot log in, and their open sessions stop working.
- Time: store UTC. Edition boundaries (Friday, end of Sunday) are computed in `TEAM_TIMEZONE` (env, default `UTC`).
- Abstractions: only when there is a clear reason. No repository layer, no service container, no event bus.
- Naming: kebab-case file names for pages; PascalCase for `.astro` components.
- UI components: read `docs/components.md` before building a screen; reuse its components; new shared components are added there and on `/styleguide`.

### Anonymity rule (hard requirement)
Nobody can find out who voted for what or who reacted with what. That includes admins and anyone who can read the database, sessions, backups, or logs.
- Never store a row that links a user (id, email, session, or a hash an admin could recompute) to a vote choice or a reaction emoji.
- Votes: store "user X has voted in category C of edition E" (to block double votes) separately from per-project vote counts, which are counters updated in the same transaction. Store no per-ballot rows and no timestamps that could match the two. Votes are final.
- Reactions: keep counts only. Feature-planner picks the method that stops duplicates without breaking the rule. Suggested: a random per-user reaction key that lives only in the user's httpOnly cookie, so the server stores only `HMAC(key, project, emoji)` marks and never the key itself.
- Do not log the bodies of vote or reaction requests.
- Limit: this protects stored data. It does not protect against someone who changes the server code to record live requests.

### Images
- In the browser: resize to at most 1600px on the long side and encode as WebP with `<canvas>`, lowering the quality until the file is ≤ 300 KB. Re-encoding also removes EXIF data, such as GPS location.
- On the server: reject files over 300 KB, and accept only WebP, JPEG, or PNG (checked by the file's first bytes, not by its name). Save as `/data/uploads/<random-id>.<ext>` and serve through an endpoint that requires login. Up to 4 images per project, and 1 per teaser and per avatar.

## Verification

Command: `npm run lint && npm run check && npm run build`

- `lint` runs ESLint and `prettier --check`
- `check` runs `astro check` (TypeScript)
- `build` runs `astro build`

Expected: no ESLint or Prettier issues, no type errors, and the build succeeds. There is no test suite yet. Tests may come later for `src/lib/` rules (editions, tallies, streaks) if time allows.

If a plan file specifies its own verification, use that instead for those tasks.

## Workflow

Autonomous: yes. Skills skip confirmation gates and record assumptions instead. Destructive actions and pushes still need confirmation.

## Explicit Exclusions

- No CMS (see Ruled Out)
- No UI framework islands (React, Svelte, Vue) unless asked
- No comments, notifications, self-registration, public pages, password-reset email, or SSO
- No storing data that breaks the anonymity rule

## Ruled Out

- **Sveltia CMS:** it signs users in only through Git hosts (GitLab, GitHub, Gitea), not with app accounts that an admin creates. Members would need GitLab repo access, every post would trigger a rebuild, and images would be committed to git. Dropped by the developer on 2026-11-11.
- **Static-only Astro site:** votes and reactions need a server and a database.
- **TypeScript 7:** not supported yet by `@astrojs/check` or `typescript-eslint`.
- **Postgres or MySQL:** a separate database service is too much for 20 users. SQLite on a volume is enough and simpler to run on Dokploy.
- **Per-ballot vote rows:** they would break the anonymity rule.

## Assumptions (autonomous mode)

- Image limit is 300 KB per image (developer said "in KB"; exact number assumed).
- `TEAM_TIMEZONE` default is `UTC`; set the real team timezone in the Dokploy env.
- A single container with SQLite is acceptable (no horizontal scaling).
- No Docker for local development; `npm run dev` on the host.

## Plan File Format

Plan files live in `ai/plans/<feature-name>/`, sorted by filename
(for example `01-setup.md`, `02-auth.md`). Each feature gets its own subdirectory.

Tasks use this heading format (H2, bare ID, no brackets):
## Task N.N: Title

When a task is completed, append ` [DONE]` to the heading:
## Task N.N: Title [DONE]
