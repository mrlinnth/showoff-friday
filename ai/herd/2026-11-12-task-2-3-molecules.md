# Herd: project-setup Task 2.3 (molecules)

## Request

Build Task 2.3 of `ai/plans/project-setup/02-ui-library.md`.

## Decisions

- The task spec in `ai/plans/project-setup/02-ui-library.md` › Task 2.3 and
  the "Rules for every component" at the top of that file are the source of
  truth.
- Reuse atoms from Task 2.2 (`src/components/atoms/`) and types from
  `src/components/types.ts` (`PersonSummary`). Do not redefine them.
- FormField: follow the prototype's `fieldset` markup
  (`ai/prototype/index.html` ~lines 101-108 and 455-512). Hint and error go
  in `p.label`; the prototype adds `.fieldset p.label { white-space: normal; }`
  (line 49) because daisyUI 5 `.label` does not wrap and long hints overflow
  on phones. Make the hint wrap (for example with the `whitespace-normal`
  utility on the `p.label`).
- ReactionButton: pressed style from the prototype (~lines 379-388):
  pressed → `btn-primary`, not pressed → `btn-outline border-base-300`; emoji
  `aria-hidden`, count in bold.
- ProjectRow: follow the prototype's `list-row` (~lines 301-307). Author shown
  with the `Avatar` atom.
- StatCard: daisyUI `stat` (`stat-title`, `stat-value`, `stat-desc`) as in
  the prototype (~lines 263-266). The parent supplies the `stats` wrapper.
- EmptyState: the prototype has none; a centred block with an `aria-hidden`
  icon, a heading, optional text, and the default slot below.

## Ruled out

- Wrapper components for plain daisyUI classes (e.g. `Button`): no gain
  (from `ai/PROGRESS.md`).
- Alpine.js: CONSTRAINTS allows only small `<script>` blocks.

## Assumptions

- Autonomous mode (CONSTRAINTS): no interview or approval wait.
- No component is used on a page yet; the styleguide comes in Task 2.5.
- Only theme colours; no one-off colour values.
- FormField counter script handles every counter field on the page (select
  by a data attribute), since the component can appear many times.

## Phase 1: Molecules [DONE]

Worker: sonnet

Steps:

1. Read `ai/CONSTRAINTS.md`, `src/components/types.ts`, the atoms in
   `src/components/atoms/`, and `ai/plans/project-setup/02-ui-library.md`
   (the top rules and Task 2.3 only). Read the prototype lines named in
   Decisions. `~/refs` has no daisyUI docs: check daisyUI 5 class names in
   `node_modules/daisyui` (for `fieldset`, `input`, `textarea`, `stat`,
   `list-row`, `btn`). Do not guess class names.
2. Create the 5 files listed in Task 2.3 › Key Files, following every
   subtask and the Decisions above.
3. Do not start Task 2.4 or later. Do not edit other files. Do not add
   packages.
4. Do not commit. Do not tick the checkboxes in the plan file.

Done criteria:

- All 5 files exist with typed `interface Props`, no `any`.
- FormField: `label` linked to the control (`fieldset-legend` plus `for`/`id`
  or `aria-labelledby`); hint and error linked with `aria-describedby`;
  `aria-invalid` and `input-error`/`textarea-error` only when `error`;
  counter script shows "N / max" and adds `text-warning` within 10 of the
  limit; hint wraps on phones.
- ReactionButton: `<button type="submit">` with `name`/`value` passed
  through, `aria-pressed`, accessible name includes label and count;
  disabled shows `disabledReason` via `title` and visually hidden text.
- ProjectRow: whole row links to `href`; cover placeholder when no
  `coverUrl`; named slot `extra`.
- StatCard and EmptyState match the subtasks.
- Only theme colours; mobile first.

Tests: `npm run lint && npm run check` must pass. No unit tests.

## Result

- Phase 1: 5 molecules added in `src/components/molecules/`. Lint and check
  pass. FormField counter script finds fields by `data-counter`; textarea
  value uses `set:text`. ReactionButton label is `sr-only` below `sm`, like
  the prototype. Open (minor): ProjectRow empty cover is `bg-base-200`, same
  as the row hover; author name is read twice by screen readers (Avatar name
  plus text).
