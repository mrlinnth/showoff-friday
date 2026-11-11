# Herd: project-setup Task 1.3 (lint and format)

## Request

Build Task 1.3 of `ai/plans/project-setup/01-scaffold.md`.

## Decisions

- The task spec in `ai/plans/project-setup/01-scaffold.md` › Task 1.3 is the
  source of truth, including the version ranges it names.
- ESLint flat config (`eslint.config.js`), as ESLint 10 requires.
- npm on the host, no Docker for development (CONSTRAINTS).

## Ruled out

- TypeScript 7: not supported by @astrojs/check or typescript-eslint yet
  (from `ai/PROGRESS.md`). Keep `typescript@~6.0`.

## Assumptions

- Autonomous mode (CONSTRAINTS): no interview or approval wait.
- Type-aware rules ("strict type-aware") use typescript-eslint's
  `strictTypeChecked` config with `parserOptions.projectService: true`, only
  for `.ts` files. Type-aware rules are turned off for `.astro` files and for
  plain `.js`/`.mjs` config files if they cause parser errors there.
- If a pinned range cannot be installed, or packages in the pinned ranges
  conflict on peer dependencies, the worker stops and reports instead of
  picking other versions.
- `npm run format` may reformat existing files (for example the missing final
  newline in `astro.config.mjs`). That is expected.

## Phase 1: ESLint and Prettier [DONE]

Worker: sonnet

Steps:

1. Read `ai/CONSTRAINTS.md` and `ai/plans/project-setup/01-scaffold.md`
   › Task 1.3 (only that task). Docs for tools live in `~/refs/<tool>`
   (index `~/refs/sources.txt`); grep there before the web. Check the
   flat-config setup docs for typescript-eslint, eslint-plugin-astro and
   prettier-plugin-astro for the pinned versions. Do not guess config options.
2. Do every subtask in Task 1.3. Files: `package.json`, `package-lock.json`
   (from npm), `eslint.config.js`, `.prettierrc.json`, `.prettierignore`,
   plus files that `npm run format` rewrites.
3. If ESLint reports real errors in existing source files, fix them with the
   smallest change. Do not turn off the required rules to make lint pass.
4. Do not start Task 1.4 or later. Do not add other packages or files.
5. Do not commit. Do not tick the checkboxes in the plan file.

Done criteria:

- Dev dependencies installed in the ranges from the spec; `npm ls eslint
typescript-eslint eslint-plugin-astro prettier prettier-plugin-astro` shows
  matching versions with no errors.
- `eslint.config.js` has the rules and ignores from the spec.
- `.prettierrc.json` and `.prettierignore` match the spec.
- `lint` and `format` scripts in `package.json` match the spec.

Tests:

- `npm run lint && npm run check && npm run build` passes.

## Result

- Phase 1: ESLint 10.14.0, typescript-eslint 8.72.2, eslint-plugin-astro
  3.2.1, prettier 3.10.0, prettier-plugin-astro 1.1.2. lint, check and build
  pass. Prettier uses its default double quotes. `js.configs.recommended`
  left out (needs `@eslint/js`, not in the spec). npm reports 10 moderate
  audit warnings, not handled.
