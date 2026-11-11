# Phase 1: App scaffold, tooling, database, Docker

Read first: `ai/CONSTRAINTS.md` (versions are pinned there) and
`ai/plans/project-setup/requirements.md`. The repo root has only `ai/` now.
Do not guess config options: check the docs for the pinned version before
writing each config file.

## Task 1.1: Astro app scaffold

### Subtasks
- [ ] Create `package.json` by hand (not `npm create astro`, the repo is not empty): name `showoff-friday`, `"private": true`, `"type": "module"`, `"engines": { "node": ">=26" }`
- [ ] Install `astro@~7.4`, `@astrojs/node@~11.1`, `typescript@~6.0`, `@astrojs/check@~0.9` (check and typescript as dev dependencies)
- [ ] Add scripts: `dev` (`astro dev`), `build` (`astro build`), `preview` (`astro preview`), `start` (`node dist/server/entry.mjs`), `check` (`astro check`)
- [ ] Create `astro.config.mjs` with `output: 'server'` and `adapter: node({ mode: 'standalone' })`
- [ ] Create `tsconfig.json` extending `astro/tsconfigs/strict`, with `include` for `.astro/types.d.ts` and `**/*`, and `exclude` for `dist` and `ai`
- [ ] Create `src/pages/index.astro` with a plain placeholder heading (replaced by `AppLayout` in Task 2.4)
- [ ] Create `.gitignore`: `node_modules/`, `dist/`, `.astro/`, `data/`, `.env`, `.env.*` except `.env.example`
- [ ] Create `.env.example` with `DATA_DIR=./data` and `TEAM_TIMEZONE=UTC`, each with a one-line comment

### Key Files
- `package.json`
- `astro.config.mjs`
- `tsconfig.json`
- `src/pages/index.astro`
- `.gitignore`
- `.env.example`

### Verification
`npm run check && npm run build` passes. `npm run dev` serves `/` with status 200.

---

## Task 1.2: Tailwind 4 and daisyUI 5

Depends on: Task 1.1

### Subtasks
- [ ] Check https://docs.astro.build/en/guides/styling/#tailwind for the Astro 7 way to add Tailwind 4 (Vite plugin `@tailwindcss/vite`; `@astrojs/tailwind` is deprecated). Use `npx astro add tailwind` if the docs say so, then pin `tailwindcss` and `@tailwindcss/vite` to `~4.3`
- [ ] Install `daisyui@~5.7` as a dev dependency
- [ ] Create `src/styles/global.css` with `@import "tailwindcss";` and `@plugin "daisyui" { themes: false; }` (the theme itself comes in Task 2.1)
- [ ] Import `global.css` from `src/pages/index.astro` for now (moves to `BaseLayout` in Task 2.1)

### Key Files
- `astro.config.mjs`
- `package.json`
- `src/styles/global.css`
- `src/pages/index.astro`

### Verification
`npm run build` passes. In `npm run dev`, a `btn btn-primary` on `/` renders as a daisyUI button.

---

## Task 1.3: Lint and format

Depends on: Task 1.1

### Subtasks
- [ ] Install dev dependencies: `eslint@^10`, `typescript-eslint@~8.72`, `eslint-plugin-astro@~3.2`, `prettier@~3.10`, `prettier-plugin-astro@~1.1` (check each package's docs for the flat-config setup for these versions)
- [ ] Create `eslint.config.js` (flat config): typescript-eslint recommended + strict type-aware rules for `.ts`, `eslint-plugin-astro` recommended for `.astro`, rule `@typescript-eslint/no-explicit-any: error`, rule `@typescript-eslint/explicit-module-boundary-types: error`; ignore `dist/`, `.astro/`, `ai/`, `drizzle/`
- [ ] Create `.prettierrc.json` with `plugins: ["prettier-plugin-astro"]` and an `overrides` entry for `*.astro` with `parser: "astro"`
- [ ] Create `.prettierignore`: `dist/`, `.astro/`, `ai/`, `drizzle/`, `data/`, `package-lock.json`
- [ ] Add scripts: `lint` (`eslint . && prettier --check .`), `format` (`prettier --write .`)
- [ ] Run `npm run format` once so all files pass

### Key Files
- `eslint.config.js`
- `.prettierrc.json`
- `.prettierignore`
- `package.json`

### Verification
`npm run lint && npm run check && npm run build` passes.

---

## Task 1.4: Config and constants

Depends on: Task 1.1

### Subtasks
- [ ] Create `src/lib/config.ts`: export `DATA_DIR` (env `DATA_DIR`, default `./data`, resolved to an absolute path) and `TEAM_TIMEZONE` (env `TEAM_TIMEZONE`, default `UTC`). Read env with `process.env` so the values are read at runtime in the built server, not baked in at build time. Add nothing else yet
- [ ] Create `src/lib/constants.ts`: `EDITION_PHASES` as an `as const` object with `waiting` → "Reveal on Friday", `open` → "Voting open", `closed` → "Results are in", and an exported `EditionPhase` type
- [ ] In the same file: `NAV_ITEMS` as `as const` array of `{ key, label, href, icon }` for This Friday `/`, Teasers `/teasers`, Archive `/archive`, Hall of Fame `/hall-of-fame`; plus `ROUTES` with `postProject: '/projects/new'`, `settings: '/settings'`, `admin: '/admin'`, and a `memberProfile(id: number): string` helper returning `/members/<id>`

### Key Files
- `src/lib/config.ts`
- `src/lib/constants.ts`

### Verification
`npm run lint && npm run check` passes.

---

## Task 1.5: Database plumbing (no tables)

Depends on: Task 1.4

### Subtasks
- [ ] Install `better-sqlite3@~13.1`, `drizzle-orm@~0.45`; dev: `drizzle-kit@~0.31`, `@types/better-sqlite3` (version that matches 13.x; check npm)
- [ ] Create `drizzle.config.ts`: `dialect: 'sqlite'`, `schema: './src/lib/db/schema.ts'`, `out: './drizzle'`, `dbCredentials.url` = `${DATA_DIR}/app.db` (check drizzle-kit 0.31 docs for the sqlite + better-sqlite3 options)
- [ ] Create `src/lib/db/schema.ts` with a short comment that tables are added per feature, and `export {}` so it is a valid module
- [ ] Create `src/lib/db/index.ts`: create `DATA_DIR` if missing (`fs.mkdirSync(..., { recursive: true })`), open `${DATA_DIR}/app.db` with better-sqlite3, run pragmas `journal_mode = WAL`, `foreign_keys = ON`, `busy_timeout = 5000`, create the Drizzle instance with the schema, and export `db`
- [ ] In the same file: if `drizzle/meta/_journal.json` exists, call `migrate(db, { migrationsFolder })` from `drizzle-orm/better-sqlite3/migrator`; otherwise skip silently. Resolve `migrationsFolder` from `process.cwd()` so it works in dev and in Docker
- [ ] Add scripts `db:generate` (`drizzle-kit generate`) and `db:migrate` (`drizzle-kit migrate`)
- [ ] Import `db` in `src/pages/index.astro` once (for example run `select 1`) so dev and build exercise the module; remove that line in Task 2.4
- [ ] If `astro build` fails to bundle `better-sqlite3` (native module), add it to `vite.ssr.external` in `astro.config.mjs` and note why in a comment

### Key Files
- `drizzle.config.ts`
- `src/lib/db/schema.ts`
- `src/lib/db/index.ts`
- `src/pages/index.astro`
- `astro.config.mjs`
- `package.json`

### Verification
`npm run lint && npm run check && npm run build` passes. After `npm run dev` and a request to `/`, `data/app.db` exists and `sqlite3 data/app.db 'pragma journal_mode;'` prints `wal` (or check with a one-line node script if the `sqlite3` CLI is missing). `npm run db:generate` reports no schema changes.

---

## Task 1.6: Dockerfile and README

Depends on: Task 1.5

### Subtasks
- [ ] Create `Dockerfile`, multi-stage. Base `node:26-slim` (switch to `node:26-alpine` only if better-sqlite3 installs there without extra work). Build stage: install build tools only if better-sqlite3 has no prebuilt binary for this Node version, `npm ci`, `npm run build`, `npm prune --omit=dev`
- [ ] Run stage: copy `dist/`, `node_modules/`, `drizzle/` (create an empty folder if it does not exist yet, so the COPY does not fail), `package.json`; set `NODE_ENV=production`, `HOST=0.0.0.0`, `PORT=4321`, `DATA_DIR=/data`; create `/data` owned by the `node` user; `USER node`; `EXPOSE 4321`; `CMD ["node", "dist/server/entry.mjs"]`
- [ ] Create `.dockerignore`: `node_modules`, `dist`, `.astro`, `data`, `.git`, `ai`, `.env`
- [ ] Create `README.md`: one-paragraph description, requirements (Node 26), dev setup (`npm install`, copy `.env.example` to `.env`, `npm run dev`), scripts table, env vars, deploy on Dokploy (Dockerfile build, volume at `/data`, set `TEAM_TIMEZONE`), and a link to `docs/components.md` (written in Task 2.5)

### Key Files
- `Dockerfile`
- `.dockerignore`
- `README.md`

### Verification
`docker build -t showoff-friday .` succeeds, then `docker run --rm -p 4321:4321 -v showoff-data:/data showoff-friday` serves `/` with status 200 and creates `/data/app.db`. If Docker is not available on the dev host, say so in the task notes; it is verified on the first Dokploy deploy instead.
