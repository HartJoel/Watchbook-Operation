---
name: "watchbook-web-ui"
description: "Use when building Watchbook web screens (Office app, client portal in apps/web; platform console in apps/platform, Vite + React): shell, DataTable, detail panel, evidence, forms, live board and page IDs."
---

# Watchbook web UI

Load `watchbook-design-system` first; this skill adds the web patterns for the Office app, the client portal and the platform console. For where code goes and how features are structured, load `watchbook-web-architecture`; for code skeletons, load `watchbook-web-page-patterns`.

The Office app and client portal live in `apps/web` (two shells chosen by role). The platform console is a separate app, `apps/platform`. Both import shared components from `packages/web-ui`. The project doesn't use automated tests: verify pages by running them in mock mode and walking the checklists.

## Stack

- Vite + React + TypeScript, React Router, TanStack Query (server data) and TanStack Table, React Hook Form + Zod (schemas from `packages/contracts`).
- Tailwind CSS fed by the tokens package; Radix primitives for menus, dialogs and popovers; `lucide-react`; `@fontsource/ibm-plex-sans` and `@fontsource/ibm-plex-mono`.
- Charts: Recharts, kept to a few simple charts that use only brand and status colours, with direct labels.
- Mock data: MSW on the real `/api/v1` paths, fixtures from `packages/mocks` (see `watchbook-web-architecture`).
- Live data: polling first (live board every 30s), Socket.IO only if the API enables it.

## Breakpoints

| Name | Min width | Layout |
| --- | --- | --- |
| sm | 0 | Client portal on phones: single column, bottom tab bar |
| md | 768 | Tablet: collapsible sidebar, two columns |
| lg | 1024 | Office default: fixed 240px sidebar |
| xl | 1440 | Control room: list plus detail panel open by default |

Design the Office app for 1366x768 first (the most common laptop in Nigerian offices), on a 12-column grid with 24px gutters and 24px page padding.

## Office shell

- Left sidebar, 240px, brand ink #13294B, white text, logo at top. It collapses to icons at 768–1023px. Groups:
  - Operations: Live board, Alerts, Attendance, Patrols, Inspections, Handovers, Incidents, Routine reports
  - Planning: Roster, Deployments
  - People: Employees
  - Clients and sites: Clients, Sites
  - Reports: Reports
  - Settings: Company settings, Audit log, Plan and billing
- Top bar: company name, global search with a "Ctrl K" hint, alerts bell with count, account menu.
- Page header: breadcrumbs, h1, a short description, actions on the right.

## Core patterns

- **DataTable**: sticky header, column sort, filter bar whose filters live in the URL, saved-filter chips (e.g. "Open critical"), row selection with a bulk-action bar, density toggle (Comfortable 48px / Compact 36px rows), cursor pagination with "Load more" and "Showing 50 of 312". No page numbers, no infinite scroll. Times and IDs in mono.
- **DetailPanel**: clicking a row opens a 480px right-hand panel so the list keeps its place (640px when comparing two sides, e.g. handovers). Header (title, status, close), tabs, sticky action footer. Use full pages only for complex editing (roster, patrol routes, inspection templates, incident case page, site and employee hubs).
- **EvidencePanel**: photos, map pin with the site circle and geofence result, time on device vs time received, device, who. Used by attendance, scans, inspections and incidents.
- **Timeline**: one vertical component for incident events, handover history, attendance corrections and audit entries; each entry has time, person and what changed. Internal notes are marked "Internal".
- **KPI tile**: number in display size, label, change vs previous period with arrow and word.
- **SiteCard (live board)**: site, client, guards on duty vs required, late, missing, patrol progress, open incidents; red outline only when the site has a critical issue.
- **Forms**: labels above fields, inline validation from the shared Zod schemas, an unsaved-changes guard, sticky Save / Discard footer on long settings pages. Under every company rule, one line on what it does in the guard app.
- **Dangerous actions**: ConfirmDialog; deactivate, suspend and close need a reason, and the platform needs the name typed.
- **Command palette** (Ctrl/Cmd + K): jump to a guard, site or incident by name or code.
- **Optimistic locking**: on a 409 conflict, show "Someone else changed this; reload to see their change" instead of overwriting.
- **Icons**: 16 or 20px; icon-only buttons need a tooltip and an accessible label.

## Live board (OFC-01)

KPI row on top (guards on duty vs required, late, no-shows, patrols behind, open incidents), a grid of SiteCards, and a 320px alerts column on the right. New critical alerts slide in at the top without reordering the grid. Caption: "Updated 21:40 · refreshes every 30 s".

## Client portal rules

- Read-only. Clients see only the sites in their access list, only incidents the office marked visible, and only published reports.
- Phone first; top nav on desktop and bottom tabs on phones: Overview · Attendance · Patrols · Incidents · Reports. The header shows the security provider's name and logo, with a small "Powered by Watchbook".
- Calmer than the office app: fewer colours, most numbers in plain text.
- Never show coordinates, internal notes or staff phone numbers. Guard names appear as first name and initial ("Chinedu O.").

## Platform console rules

- Separate sidebar: Dashboard · Companies · Plans · Audit, with a small "Platform" label under the logo.
- While a support session is active, a full-width purple (#5B3FB5) banner is fixed at the very top: "Support session in <company> · started 21:05 · every action is logged", with "End session".
- Suspend, reactivate and close need the company name typed and a reason. Prices are in naira (₦).

## Page index

Office (OFC): 00 Setup checklist · 01 Live board · 02 Management dashboard · 03 Alerts centre · 04 Employees · 05 Add/edit employee · 06 Employee profile · 07 App account (one-time temporary password in large mono) · 08 Clients · 09 Add/edit client · 10 Client detail (Sites · Portal users · Published reports) · 11 Sites · 12 Add/edit site (map pin + radius circle) · 13 Site detail hub · 14 Checkpoints (A4 QR sticker sheet; one site entry only) · 15 Patrol route builder (versioned) · 16 Deployments · 17 Roster (week grid, drag guards, inline clashes) · 18 Shift detail · 19 Attendance register · 20 Patrols · 21 Inspection templates (versioned) · 22 Inspection schedules · 23 Inspections register · 24 Handovers register · 25 Incidents register · 26 Incident case page ("Visible to client" switch) · 27 Routine reports · 28 Reports hub (export, publish to client) · 29 Company settings · 30 Audit log · 31 My account · 32 Notifications panel · 33 Plan and billing (proposed).

Client (CLI): 01 Overview · 02 My sites · 03 Attendance · 04 Patrols · 05 Incidents · 06 Incident detail · 07 Reports · 08 My account.

Platform (PLT): 01 Dashboard · 02 Companies · 03 Company detail · 04 Plans · 05 Platform audit log.

Shared web: AUTH-02 Sign in, 03 Forgot password, 04 Reset password, 05 Activate account, 06 Choose company, 07 Register company · SYS-01 Maintenance banner, 02 Not found / no access, 03 Session expired.

Put the page ID in a comment at the top of each page file.

## Before you finish

- Lists use DataTable with filters in the URL and "Load more"; row click opens a DetailPanel.
- Evidence and history are visible wherever a record can be disputed.
- Works at 1366x768 and 1440+; the client portal also works at 390px.
- Focus rings are visible (primary colour); every input has a label.
- Rules in `watchbook-design-system` all pass.
