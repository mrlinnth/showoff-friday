# Herd: project-setup Task 1.1 (Astro app scaffold)

## Request

Build Task 1.1 of `ai/plans/project-setup/01-scaffold.md`.

## Decisions

- The task spec in `ai/plans/project-setup/01-scaffold.md` › Task 1.1 is the
  source of truth. Versions are pinned in `ai/CONSTRAINTS.md` › Stack.
- npm on the host, no Docker for development (CONSTRAINTS).

## Ruled out

- `npm create astro`: the repo is not empty (from the task spec).

## Assumptions

- Autonomous mode (CONSTRAINTS): no interview or approval wait.
- If a pinned version cannot be installed, the worker stops and reports
  instead of picking another version.

## Phase 1: Astro app scaffold [DONE]

Worker: sonnet

Steps:

1. Read `ai/CONSTRAINTS.md` and `ai/plans/project-setup/01-scaffold.md`
   › Task 1.1 (only that task). Docs for tools live in `~/refs/<tool>`
   (index `~/refs/sources.txt`); grep there before the web. Do not guess
   config options.
2. Do every subtask in Task 1.1. Files: `package.json`,
   `package-lock.json` (from npm), `astro.config.mjs`, `tsconfig.json`,
   `src/pages/index.astro`, `.gitignore`, `.env.example`.
3. Do not start Task 1.2 or later. Do not add other packages or files.
4. Do not commit. Do not tick the checkboxes in the plan file.

Done criteria:

- All 6 key files exist and match the subtasks.
- Installed versions match the pins (`npm ls astro @astrojs/node typescript @astrojs/check`).
- `node_modules/`, `dist/`, `.astro/` are not shown by `git status`.

Tests:

- `npm run check && npm run build` passes.
- `npm run dev` serves `/` with status 200 (check with curl, then stop the
  dev server).

## Result

- Phase 1: scaffold added (astro 7.4.11, @astrojs/node 11.1.12,
  typescript 6.0.3, @astrojs/check 0.9.12). check, build, and dev `/` 200 pass.
