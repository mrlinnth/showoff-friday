# Herd: project-setup Task 1.2 (Tailwind 4 and daisyUI 5)

## Request

Build Task 1.2 of `ai/plans/project-setup/01-scaffold.md`.

## Decisions

- The task spec in `ai/plans/project-setup/01-scaffold.md` › Task 1.2 is the
  source of truth. Versions are pinned in `ai/CONSTRAINTS.md` › Stack
  (Tailwind 4.3, daisyUI 5.7).
- Tailwind through the Vite plugin `@tailwindcss/vite`, as the Astro docs say.
- npm on the host, no Docker for development (CONSTRAINTS).

## Ruled out

- `@astrojs/tailwind`: deprecated for Tailwind 4 (from the task spec).

## Assumptions

- Autonomous mode (CONSTRAINTS): no interview or approval wait.
- If `npx astro add tailwind` installs versions outside the pins, the worker
  re-pins them to `~4.3` in `package.json` and reinstalls.
- If `npx astro add tailwind` creates its own CSS file, the worker keeps only
  `src/styles/global.css` with the content from the spec.
- If a pinned version cannot be installed, the worker stops and reports
  instead of picking another version.

## Phase 1: Tailwind 4 and daisyUI 5 [DONE]

Worker: sonnet

Steps:

1. Read `ai/CONSTRAINTS.md` and `ai/plans/project-setup/01-scaffold.md`
   › Task 1.2 (only that task). Docs for tools live in `~/refs/<tool>`
   (index `~/refs/sources.txt`); grep there before the web. Check the Astro
   styling docs for Tailwind and the daisyUI 5 install docs. Do not guess
   config options.
2. Do every subtask in Task 1.2. Files: `astro.config.mjs`, `package.json`,
   `package-lock.json` (from npm), `src/styles/global.css`,
   `src/pages/index.astro`.
3. Add one `<button class="btn btn-primary">` to `src/pages/index.astro` so
   the check below works. It is a placeholder.
4. Do not start Task 1.3 or later. Do not add other packages or files.
5. Do not commit. Do not tick the checkboxes in the plan file.

Done criteria:

- `tailwindcss` and `@tailwindcss/vite` pinned to `~4.3`, `daisyui` to `~5.7`
  in devDependencies (or dependencies for the two Tailwind packages if the
  Astro docs put them there); `npm ls tailwindcss @tailwindcss/vite daisyui`
  shows matching versions.
- `astro.config.mjs` adds the Tailwind Vite plugin and keeps the Node adapter
  and `output: 'server'`.
- `src/styles/global.css` has `@import "tailwindcss";` and
  `@plugin "daisyui" { themes: false; }`.
- `src/pages/index.astro` imports `global.css`.

Tests:

- `npm run check && npm run build` passes.
- `npm run dev`: fetch `/` and the CSS it links (curl); the CSS contains a
  `.btn` rule and a `.btn-primary` rule. Then stop the dev server.

## Result

- Phase 1: Tailwind and daisyUI added (tailwindcss 4.3.5, @tailwindcss/vite
  4.3.5 in dependencies as `astro add` placed them, daisyui 5.7.50 dev).
  check and build pass. Astro 7 dev inlines CSS in a `<style>` tag; it has
  `.btn` and `.btn-primary`. Note: `astro dev` runs as a daemon; stop it
  with `astro dev stop`.
