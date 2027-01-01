# Playly web

Next.js App Router frontend. Organised feature-first: `app/` holds routing and
nothing else, product code lives in `features/`.

```text
app/                    routes only — metadata + one screen element
  (auth)/sign-in        route group, no URL segment
  (auth)/sign-up
  (auth)/reset-password
  discover
  styleguide            dev reference for tokens and primitives
features/
  auth/                 sign in, sign up, password reset
    components/         screens (layout composition) + forms (interaction)
    lib/                feature-local helpers
    index.ts            public API
  events/               discovery list, filters, event card
    components/
    lib/                types, fixtures, formatters, filter logic + tests
    index.ts
components/             shared UI across features
  ui/                   design-system primitives (shadcn registry target)
  brand/                logo
  layout/               app chrome (header)
lib/utils.ts            `cn` re-export for the shadcn CLI alias
```

## Conventions

- **Route files stay thin.** `app/**/page.tsx` exports `metadata` and renders
  one screen component. No feature markup, no state, no data fetching.
- **Import within a feature relatively** (`./password-input`, `../lib/filter`).
  **Across features use the barrel** (`@/features/events`) — never reach into
  another feature's internals.
- **Shared UI lives in `components/`**, not in features. `components/ui` is
  what `components.json` points the shadcn CLI at, so `shadcn add <name>`
  writes to the right place.
- **A feature owns its state, logic, and tests.** Pure logic (filter/sort,
  formatters) goes in `features/<name>/lib` with a colocated `*.test.ts`
  (Vitest); components stay presentational.
- **Adding a feature:** create `features/<name>/{components,lib}`, add an
  `index.ts` with explicit named exports (no `export *`), then add the route
  under `app/` that renders its screen.
- **Client boundaries:** `"use client"` belongs on the interactive leaves
  (forms, toggles, filter views), not on screens or pages.

## Commands

```bash
pnpm dev          # http://localhost:3000
pnpm lint
pnpm check-types
pnpm test         # vitest
pnpm build
```
