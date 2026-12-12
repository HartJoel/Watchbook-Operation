---
name: "watchbook-web-architecture"
description: "Use when creating or changing code in the Watchbook web apps (Office + client portal in apps/web, platform console in apps/platform): React + TypeScript feature-based structure, data, mocks, routing and conventions."
---

# Watchbook web architecture

How the Watchbook web code is organised. Pair it with `watchbook-design-system` (rules), `watchbook-web-ui` (screens) and `watchbook-web-page-patterns` (code skeletons).

## Monorepo

```text
watchbook/
  apps/
    web/         Office app + client portal (two shells, chosen by role)
    platform/    Platform console for the Watchbook team (separate deploy)
    field/       Expo mobile app (not covered here)
    api/         Express backend
  packages/
    web-ui/      shared web components: AppShell parts, DataTable, DetailPanel, EvidencePanel,
                 Timeline, KpiTile, SiteCard, StatusBadge, form fields, dialogs, toasts
    tokens/      colours, type, spacing, radius (feeds the Tailwind config)
    status-map/  enum -> tone, icon, label
    contracts/   Zod schemas + TypeScript types for every API request and response
    api-client/  typed fetch wrapper: base URL, auth header, single refresh, error mapping
    mocks/       demo cast and fixtures shared by every app
```

`apps/web` and `apps/platform` never import from each other. Anything both need goes into a package.

## Stack

Vite + React + TypeScript (strict), React Router (data router), TanStack Query, TanStack Table, React Hook Form + Zod (`@hookform/resolvers/zod`), Tailwind CSS from `packages/tokens`, Radix primitives inside `web-ui`, `lucide-react`, `@fontsource/ibm-plex-sans` and `-mono`, Recharts for the few charts, MSW for mock data. Don't add a dependency without asking.

## App structure (same in apps/web and apps/platform)

```text
src/
  app/
    router.tsx        composes every feature's routes, lazy-loaded per feature
    providers.tsx     QueryClient, theme, toaster
    shells/           OfficeShell, ClientShell (web) or PlatformShell (platform)
    guards.tsx        RequireAuth, RequireRole
  features/
    <feature>/
      api.ts          one function per endpoint, calling api-client, typed with contracts
      queries.ts      query-key factory + useQuery/useMutation hooks
      pages/          one file per page, e.g. employees-page.tsx with "// OFC-04 Employees" on line 1
      components/     components used only by this feature
      mocks.ts        MSW handlers for this feature's endpoints, using packages/mocks fixtures
      routes.tsx      the feature's route objects
      index.ts        exports routes and anything other features may use; nothing else
  shared/
    lib/              format.ts (24h WAT times, dates, naira), url-state.ts, cn.ts
    hooks/             small cross-feature hooks (useDebounce, useUnsavedChangesGuard)
  mocks/
    browser.ts        starts the MSW worker in mock mode, registers every feature's handlers
    scenarios.ts      named scenarios selectable with ?scenario=
  main.tsx
```

**Features in apps/web.** Office: auth, setup, live-board, dashboards, alerts, attendance, patrols, inspections, handovers, incidents, routine-reports, roster, deployments, employees, clients, sites, checkpoints, patrol-routes, reports, settings, audit, account, notifications, billing. Client portal: client-overview, client-sites, client-attendance, client-patrols, client-incidents, client-reports, client-account.

**Features in apps/platform:** auth, platform-dashboard, companies, plans, platform-audit, support-sessions.

## Import rules

- A feature imports from `shared/`, `packages/*` and other features' `index.ts` only, never from inside another feature's folder.
- Pages never call `fetch` or `api-client` directly; they use hooks from `queries.ts`.
- UI comes from `@watchbook/web-ui` first. Create a feature component only when nothing there fits. If two features need it, move it into `web-ui`.
- Never hard-code colours, font sizes or spacing; use Tailwind classes generated from tokens.

## Data

- Query-key factory per feature: `employeeKeys.all`, `.list(filters)`, `.detail(id)`.
- Lists use cursor pagination (`useInfiniteQuery`) with a "Load more" button; filters, sort and the open row live in the URL (`shared/lib/url-state.ts`).
- Every mutation invalidates its own feature keys and the dashboards it affects (an incident write invalidates `incidents`, `alerts` and `dashboards`).
- Writes with optimistic locking send `version`. On 409, show "Someone else changed this; reload to see their change."
- Polling: live board and alerts every 30 s; unread count every 60 s; everything else refetches on focus.
- Times are shown in 24h WAT via `shared/lib/format.ts`; never format dates inline.

## Mock data

- `VITE_DATA_SOURCE=mock|api`, default `mock` in development. Switching to the real API changes nothing in features.
- MSW intercepts the real REST paths under `/api/v1`. Each feature owns its handlers in `mocks.ts`. Fixtures come from `packages/mocks` (the demo cast in `watchbook-design-system`), so web and mobile tell the same story.
- Handlers add 300 ms latency and keep simple in-memory state, so a write shows up on the next read.
- Scenarios via URL: `?scenario=empty`, `?scenario=error`, `?scenario=slow`, plus role scenarios (`company-admin`, `ops-manager`, `client`, `platform-admin`). Every page must look right in `empty` and `error`.

## Auth and roles

- Access token in memory, refresh token in an httpOnly cookie. `api-client` refreshes once on a 401 and queues other requests while it does; if the refresh fails, it goes to SYS-03 and returns to the same page after sign-in.
- After `GET /me`, office roles get OfficeShell and clients get ClientShell. `apps/platform` accepts platform admins only.
- `RequireRole` hides what a role can't use. The API still enforces permissions.

## Conventions

- Files kebab-case (`employee-form.tsx`), components PascalCase, hooks `useX`. Page files end in `-page.tsx`, and their first line is the page ID comment.
- Keep files under about 250 lines; split by section, not by tiny wrappers.
- Comments only for why, never for what the code says.
- Strict TypeScript: no `any`, no non-null assertions on API data; types come from `contracts`.

## No automated tests

This project doesn't write automated tests (no Vitest, Testing Library, Playwright or Storybook). Don't add test files or testing dependencies. Before calling a page done:

1. `pnpm typecheck` and `pnpm lint` pass.
2. Run the page in mock mode at 1366x768 and 1440 wide, in light and night.
3. Load it with `?scenario=empty` and `?scenario=error`.
4. Walk the `watchbook-web-ui` and `watchbook-design-system` checklists.

## Keep the codebase small and the work cheap

- Reuse before you create: check `web-ui` and the feature's existing components first.
- Read only the feature you're working on, `web-ui`'s index and the relevant contracts. Don't scan the whole repo.
- One feature (or one flow) per session. Don't reprint unchanged files.
- Don't create README or docs files. Update the app's `CLAUDE.md` only when the structure or a convention changes.
- No speculative abstractions, config flags or unused props.

## Adding a page

1. Find its ID and spec in `watchbook-web-ui` (OFC, CLI or PLT).
2. Add or extend the contracts types for its endpoints.
3. `api.ts` -> `queries.ts` -> `mocks.ts` (handlers + fixtures from `packages/mocks`).
4. Build the page from `watchbook-web-page-patterns` using `web-ui` components.
5. Register it in `routes.tsx`, add the sidebar entry and role guard.
6. Run the done checks above.
