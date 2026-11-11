# Phase 2: Theme and atomic UI component library

Read first: `ai/plans/project-setup/requirements.md` › Component library,
`ai/prototype/blueprint.md` › Shared Components and Theme. Use the
prototype's markup in `ai/prototype/index.html` as the visual reference for
each component (search for the matching section), but replace Alpine.js
(`x-*`, `@click`) with props, plain HTML, and small `<script>` blocks.

Rules for every component:
- Typed `interface Props`; no `any`. Shared types in `src/components/types.ts`.
- daisyUI classes for anything daisyUI provides. No one-off colour values;
  only theme colours (`primary`, `secondary`, `base-200`, ...).
- Mobile first (375px), then `md:` / `lg:`.
- Emoji, status, and reaction elements have a text label or `aria-label`.
- Long hints under `p.label` must wrap (daisyUI 5 `.label` is `nowrap`;
  the global rule in Task 2.1 handles it).

## Task 2.1: Theme, fonts, and BaseLayout

Depends on: Task 1.2

### Subtasks
- [ ] In `src/styles/global.css`, add `@plugin "daisyui/theme" { name: "showoff"; default: true; prefersdark: false; color-scheme: light; ... }` with every `--color-*` and `--radius-*` value copied from the `[data-theme="showoff"]` block in `ai/prototype/index.html` (lines 15–45), including `--size-selector`, `--size-field`, `--border`, `--depth`, and `--noise`. `themes: false` removes all daisyUI colours, so every colour variable must be defined
- [ ] Fonts: check https://docs.astro.build/en/guides/fonts/ for Astro 7.4. If the top-level `fonts` config is available without an experimental flag, add Bricolage Grotesque (weights 600, 800; `cssVariable: '--font-display'`) and Plus Jakarta Sans (weights 400, 500, 600, 700; `cssVariable: '--font-body'`) with `fontProviders.google()` in `astro.config.mjs`, and render `<Font cssVariable=... />` for both in the head. If it is still experimental, stop and record it in the task notes, then use the same Google Fonts `<link>` tags as the prototype (lines 7–9)
- [ ] In `global.css`, map the fonts into Tailwind with `@theme` (`--font-sans: var(--font-body), system-ui, sans-serif;` and `--font-display: var(--font-display) ...`) so `font-display` works as a utility like in the prototype. Check the Tailwind 4 docs for the exact `@theme` font variable names
- [ ] In `global.css`, add `.fieldset p.label { white-space: normal; }` and a `@media (prefers-reduced-motion: reduce)` block that turns off animations and transitions
- [ ] Create `src/layouts/BaseLayout.astro`: props `title: string`, `description?: string`; `<html lang="en" data-theme="showoff">`, charset, viewport, `<title>{title} · Showoff Friday</title>`, fonts, imports `global.css`, `<body class="min-h-dvh bg-base-200 text-base-content font-sans">` with a default slot
- [ ] Use `BaseLayout` in `src/pages/index.astro` and remove the direct CSS import

### Key Files
- `src/styles/global.css`
- `astro.config.mjs`
- `src/layouts/BaseLayout.astro`
- `src/pages/index.astro`

### Verification
`npm run lint && npm run check && npm run build` passes. In dev, `/` shows the off-white base, a violet `btn-primary`, and both fonts load (check the Network tab or computed font-family).

---

## Task 2.2: Atoms

Depends on: Task 2.1

### Subtasks
- [ ] Create `src/components/types.ts`: `AvatarValue = { kind: 'emoji'; emoji: string } | { kind: 'image'; url: string }`, `AvatarSize = 'sm' | 'md' | 'lg'`, `PersonSummary = { id: number; name: string; avatar: AvatarValue }`, `ReactionTally = { emoji: string; label: string; count: number }`
- [ ] `atoms/Logo.astro`: link to `/`, logo mark + "Showoff Friday" in `font-display`; prop `compact?: boolean` (mark only, keeps an accessible name)
- [ ] `atoms/Avatar.astro`: props `avatar: AvatarValue`, `name: string`, `size?: AvatarSize`; daisyUI `avatar` (image, `alt={name}`) or `avatar avatar-placeholder` with the emoji (`role="img"`, `aria-label={name}`)
- [ ] `atoms/StatusBadge.astro`: prop `phase: EditionPhase`; label from `EDITION_PHASES`; badge colour per phase as in the prototype
- [ ] `atoms/TagBadge.astro`: prop `label: string`; `badge badge-ghost` (or as in the prototype)
- [ ] `atoms/ReactionCount.astro`: prop `reaction: ReactionTally`; emoji with `aria-hidden="true"`, visible count, and an `sr-only` or `aria-label` text like "3 Mind-blown"

### Key Files
- `src/components/types.ts`
- `src/components/atoms/Logo.astro`
- `src/components/atoms/Avatar.astro`
- `src/components/atoms/StatusBadge.astro`
- `src/components/atoms/TagBadge.astro`
- `src/components/atoms/ReactionCount.astro`

### Verification
`npm run lint && npm run check` passes. (Visual check happens on `/styleguide` in Task 2.5.)

---

## Task 2.3: Molecules

Depends on: Task 2.2

### Subtasks
- [ ] `molecules/FormField.astro`: props `label`, `name`, `type?: 'text' | 'email' | 'password' | 'url' | 'textarea'`, `value?`, `placeholder?`, `hint?`, `error?`, `required?`, `maxlength?`, `showCounter?`, `autocomplete?`, `readonly?`; daisyUI `fieldset` + `fieldset-legend` + `input`/`textarea` (`input-error` when `error`); hint and error in `p.label` linked with `aria-describedby`; `aria-invalid` when `error`. When `showCounter` and `maxlength`, a small `<script>` updates "N / max" on input and adds `text-warning` when within 10 characters of the limit
- [ ] `molecules/ReactionButton.astro`: props `emoji`, `label`, `count`, `pressed?`, `disabled?`, `disabledReason?`, `name?`, `value?`; a real `<button type="submit">` so it works inside a form posting to an Astro Action later; `aria-pressed={pressed}`; pressed style as in the prototype; when `disabled`, show `disabledReason` via `title` and visually hidden text
- [ ] `molecules/ProjectRow.astro`: props `href`, `title`, `coverUrl?`, `author: PersonSummary`; named slot `extra` on the right (vote count, reaction total, radio); cover falls back to a neutral placeholder block
- [ ] `molecules/StatCard.astro`: props `value: string | number`, `label: string`, `hint?`; daisyUI `stat` or the prototype's card style
- [ ] `molecules/EmptyState.astro`: props `icon?: string`, `title`, `text?`; default slot for an action button

### Key Files
- `src/components/molecules/FormField.astro`
- `src/components/molecules/ReactionButton.astro`
- `src/components/molecules/ProjectRow.astro`
- `src/components/molecules/StatCard.astro`
- `src/components/molecules/EmptyState.astro`

### Verification
`npm run lint && npm run check` passes.

---

## Task 2.4: Organisms and app layouts

Depends on: Task 2.3, Task 1.4

### Subtasks
- [ ] `organisms/TopNav.astro`: props `user: PersonSummary & { isAdmin: boolean }`; desktop (`md+`): sticky daisyUI `navbar` with `Logo`, `NAV_ITEMS` links (active one marked with `aria-current="page"` from `Astro.url.pathname`), "+ Post a project" button, avatar `dropdown` (My profile, Settings, Admin only when `isAdmin`, Log out as a `<form method="POST" action="/logout">` button; the endpoint comes with "Accounts & admin"); phone: slim bar with `Logo` and the avatar menu
- [ ] `organisms/BottomDock.astro`: prop `user` (same type); phone only (`md:hidden`), daisyUI `dock` with Friday, Teasers, centre "+" Post (primary, accessible name "Post a project"), Archive, Me (→ `/settings`); active item from the URL; every item has a text label
- [ ] `organisms/ProjectCard.astro`: props `href`, `title`, `tagline`, `coverUrl?`, `photoCount`, `isOwn`, `author: PersonSummary`, `reactions: ReactionTally[]`; shows "Yours" badge (`badge-secondary`) when `isOwn`, photo count, only non-zero reactions via `ReactionCount`
- [ ] `organisms/Modal.astro`: props `id`, `title`; default slot for body, named slot `actions`; renders `<dialog id={id} class="modal modal-bottom sm:modal-middle">` with `modal-box`, a close button, and a `modal-backdrop` form so clicking outside closes it. Add one small `<script>` that opens a dialog for any `[data-modal-open="<id>"]` button with `showModal()` (check daisyUI 5 modal docs for the current markup)
- [ ] `organisms/Toast.astro`: props `message?: string`, `kind?: 'success' | 'info' | 'error'`; renders nothing without a message; daisyUI `toast toast-top toast-center` + `alert`, `role="status"`; a small `<script>` hides it after 4 seconds (no animation under reduced motion)
- [ ] `organisms/PageHeader.astro`: props `title`, `subtitle?`, `backHref?`, `backLabel?`; named slots `badge` (next to the title) and `actions`
- [ ] `src/layouts/AppLayout.astro`: props `title`, `user` (same type as TopNav), `toast?: { message: string; kind?: ... }`; BaseLayout + TopNav + `<main class="mx-auto max-w-5xl px-4 pb-28 md:pb-10 ...">` + BottomDock + Toast. Bottom padding keeps content above the dock on phones
- [ ] `src/layouts/AuthLayout.astro`: prop `title`; BaseLayout with a centred column for the login card, no navigation
- [ ] Update `src/pages/index.astro`: use `AppLayout` with a hard-coded sample user (comment: replaced by `Astro.locals.user` in "Accounts & admin") and an `EmptyState` placeholder; remove the temporary `db` import from Task 1.5

### Key Files
- `src/components/organisms/TopNav.astro`
- `src/components/organisms/BottomDock.astro`
- `src/components/organisms/ProjectCard.astro`
- `src/components/organisms/Modal.astro`
- `src/components/organisms/Toast.astro`
- `src/components/organisms/PageHeader.astro`
- `src/layouts/AppLayout.astro`
- `src/layouts/AuthLayout.astro`
- `src/pages/index.astro`

### Verification
`npm run lint && npm run check && npm run build` passes. In dev at 375px: `/` shows the slim top bar and bottom dock, no horizontal scroll. At 1280px: top navbar with links, no dock.

---

## Task 2.5: Component reference (docs and dev-only catalog)

Depends on: Task 2.4

### Subtasks
- [ ] Create `src/pages/styleguide.astro`: if `!import.meta.env.DEV`, return `new Response(null, { status: 404 })`; otherwise render inside `AppLayout` one section per level (Atoms, Molecules, Organisms, Layouts) and one block per component with its name, file path, and every important variant using sample data (all 3 `StatusBadge` phases, emoji and image `Avatar` in 3 sizes, `FormField` with hint, long hint, error, and counter, `ReactionButton` normal, pressed, and disabled, `ProjectCard` own and not own, a `Modal` with a trigger button, a `Toast`)
- [ ] Add a short "Use daisyUI directly" block on the page showing `btn` variants, `tabs`, `toggle`, `select`, `alert`, `progress` with the theme
- [ ] Create `docs/components.md`: intro (atomic levels, where files live, rule "use daisyUI classes directly when daisyUI has it; add a component only when it adds structure, behaviour, or accessibility"), then one section per component: file path, purpose, props table, a short usage example, notes (accessibility, phone behaviour). End with the "Use daisyUI directly" class list and the theme tokens (colour names and when to use each: `secondary` for awards and "Yours", `accent` for teaser links)
- [ ] Add a "Before building a screen" checklist at the top of `docs/components.md`: read this doc, reuse a component if one fits, add any new shared component here and on `/styleguide` in the same change
- [ ] Add one line to `ai/CONSTRAINTS.md` › Coding Conventions: "UI components: read `docs/components.md` before building a screen; reuse its components; new shared components are added there and on `/styleguide`."

### Key Files
- `src/pages/styleguide.astro`
- `docs/components.md`
- `ai/CONSTRAINTS.md`

### Verification
`npm run lint && npm run check && npm run build` passes. In dev, `/styleguide` shows every component from the requirements table at 375px (no horizontal scroll) and at 1280px, and the look matches the prototype. `npm run build && npm run start`, then `/styleguide` returns 404. Every component in `src/components/` has a section in `docs/components.md`.
