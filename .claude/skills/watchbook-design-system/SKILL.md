---
name: "watchbook-design-system"
description: "Use for any Watchbook UI work (field app, office web, client portal, platform console): brand, voice, tokens, colours, type, status mapping, banned patterns and demo data."
---

# Watchbook design system

Watchbook is the operations record for private security companies in Nigeria. It replaces the paper occurrence book ("OB") and proves who was on duty, what was patrolled, what happened and who took over, for every site and shift.

Four apps share this system:
- **Watchbook Field**: React Native + Expo, for guards and supervisors (one app, navigation by role). Also load `watchbook-field-ui`.
- **Watchbook Office**: Vite + React web, for company admins and operations managers. Also load `watchbook-web-ui`.
- **Watchbook for Clients**: responsive web, read-only. Also load `watchbook-web-ui`.
- **Watchbook Platform**: web console for the SaaS owner. Also load `watchbook-web-ui`.

If the repo already has `packages/tokens` and `packages/status-map`, import from them; never hard-code values in components. The values below are the source of truth when they disagree with code.

## Personality and voice

A dependable duty officer: calm, plain-spoken, exact about times and places, fair to everyone on the record. Not military, not a startup toy, not a surveillance tool aimed at guards.

- Short sentences. Buttons start with a verb: "Check in", "Scan checkpoint", "Report incident".
- Times are 24-hour WAT (18:00). Add the date when it isn't today ("Tue 1 Dec, 06:00").
- No blame words: "Missed check-in", never "Guard failed". A late guard sees "12 minutes late", never a telling-off.
- Be exact: "12 minutes late", not "recently" or "some issues".
- Enum values reach people as plain words: NO_SHOW -> "No show", UNDER_INVESTIGATION -> "Under investigation".

## Principles

1. **Proof over decoration.** Every record shows timestamp, location result, photo and who did it.
2. **One thumb, one glance (field).** One primary action per screen, fixed at the bottom, full width, 56px tall.
3. **Status is never colour alone.** Every status = colour + icon + word.
4. **Cheap phone, weak network.** Design for a 6.5" 720p Android with 2 GB RAM on 3G. Every write works offline and shows its sync state.
5. **Field is simple, office is dense.** Field shows one task at a time; office shows tables, filters and many rows.
6. **Calm escalation.** Red only for things someone must act on now.

## Typography

IBM Plex Sans (400, 500, 600) for all UI. IBM Plex Mono (400, 500) for codes, IDs, times in tables and coordinates. Turn on tabular numbers wherever numbers change or line up (`font-variant-numeric: tabular-nums`; React Native `fontVariant: ['tabular-nums']`). Never use 300 weight.

| Token | Mobile (sp) size/line weight | Web (px) size/line weight |
| --- | --- | --- |
| display | 34/40 600 | 30/36 600 |
| title-1 / h1 | 26/32 600 | 24/32 600 |
| title-2 / h2 | 21/28 600 | 18/26 600 |
| h3 | — | 15/22 600 |
| body-lg | 18/26 400 | — |
| body | 16/24 400 | 14/20 400 |
| body-sm | — | 13/18 400 |
| label | 16/20 600 | 13/16 500 |
| caption | 14/20 400 | 12/16 400 |
| mono | 16/22 500 | 13/18 400 |

Minimum 13sp on mobile, 12px on web. Respect the phone's font-size setting; test at 130%.

## Colour

**Light**

| Token | Hex | Use |
| --- | --- | --- |
| brand-ink | #13294B | Logo, app icon, office sidebar |
| primary | #1C3160 | Primary buttons, selected tab, focus ring (white text 12.7:1) |
| link | #2B4FB8 | Links, secondary actions |
| accent | #F2A93B | Logo dot and rare highlights only; never a status |
| bg | #F7F6F2 | App background ("ledger paper") |
| surface | #FFFFFF | Cards, tables, sheets |
| surface-sunken | #EFEDE7 | Inputs, table header, wells |
| border | #DAD7CE | Dividers, card edges |
| border-strong | #8E8A80 | Input borders, focusable edges |
| text | #161B22 | Primary text |
| text-secondary | #4A5361 | Secondary text |
| text-tertiary | #69707C | Timestamps, hints |

**Status tones** (foreground / tint / solid fill / Lucide icon)

| Tone | Meaning | Foreground | Tint | Solid | Icon |
| --- | --- | --- | --- | --- | --- |
| ok | On time, done, secure | #1B6B3A | #E3F2E7 | #1E7B43, white text | circle-check |
| warn | Late, due soon, concerns | #8A5300 | #FCEFD6 | #F2A93B, text #2E1E00 | clock-alert |
| critical | Missed, overdue, breached | #B42318 | #FBE7E5 | #C0271C, white text | octagon-alert |
| active | In progress, on duty now | #0B6E99 | #E2F1F8 | — | circle-dot |
| neutral | Scheduled, cancelled, closed | #4A5361 | #ECEDEF | — | circle-dashed |
| pending-sync | Saved on phone, not sent | #5B3FB5 | #EEE9FB | — | cloud-upload |

`pending-sync` is neither good nor bad. It must never look like an error.

**Night (dark)**: bg #0C1117; surface #141B24; surface-raised #1B2430 (sheets, menus); border-strong #5A6778; text #E8ECF1; text-secondary #A9B4C2; text-tertiary #8995A5; primary button fill #7D9BF0 with text #0C1117. Foreground/tint: ok #4CC37A/#12301F; warn #F2B54A/#3A2A0E; critical #FF8A7F/#3D1714 (solid stays #C0271C with white text); active #5BC0EC/#0E2A3A; neutral #A9B4C2/#1F2833; pending-sync #B9A5FF/#251C45. Raise surfaces by lightening them, never with shadows. The field app follows the phone setting, with an override (Follow phone / Always on / Off); web follows the system.

**Sunlight**: the guard home screen and all result screens use solid fills, not tints, because tints wash out in glare.

## Status mapping

One shared mapping (`status-map`), used by every app:

| Enum | ok | warn | critical | active | neutral |
| --- | --- | --- | --- | --- | --- |
| ShiftAssignmentStatus | COMPLETED | — | NO_SHOW | CHECKED_IN | ASSIGNED, CANCELLED, REPLACED |
| ShiftStatus | COMPLETED | — | — | IN_PROGRESS | SCHEDULED, CANCELLED |
| ArrivalStatus / DepartureStatus | ON_TIME | LATE, EARLY | — | — | — |
| GeofenceResult | INSIDE | UNKNOWN | OUTSIDE | — | — |
| PatrolRunStatus | COMPLETED | INCOMPLETE | MISSED | IN_PROGRESS | PENDING, CANCELLED |
| ScheduledInspectionStatus | COMPLETED | — | OVERDUE, MISSED | — | SCHEDULED, CANCELLED |
| InspectionStatus | REVIEWED | — | — | IN_PROGRESS | SUBMITTED |
| HandoverStatus | COMPLETED | DISPUTED | ESCALATED | OUTGOING_SUBMITTED, AWAITING_ACKNOWLEDGEMENT | PENDING, CANCELLED |
| SecurityStatus | SECURE | CONCERNS | BREACHED | — | — |
| Severity | — | MEDIUM | HIGH, CRITICAL | — | LOW |
| IncidentStatus | RESOLVED | ACTION_REQUIRED | — | ACKNOWLEDGED, UNDER_INVESTIGATION | SUBMITTED, CLOSED |
| AlertStatus | RESOLVED, AUTO_RESOLVED | ACKNOWLEDGED | OPEN | — | — |
| Company status (platform) | ACTIVE | — | SUSPENDED | TRIAL | CLOSED |

CRITICAL severity adds a solid fill and the word "Critical" so it stays distinguishable from HIGH. A SUBMITTED incident is neutral because its severity badge carries the urgency.

## Spacing, shape, elevation

- 4px base: 4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 80.
- Side margins: field 16, office 24.
- Touch targets: at least 48x48; primary actions 56 tall; 8 between adjacent targets.
- Radius: 4 badges/inputs, 8 buttons/cards, 12 sheets/modals, full for avatars and status dots. Keep corners modest.
- Elevation: flat; separate cards with borders. Shadows only for sticky headers (e1), menus/popovers (e2), modals/bottom sheets (e3).

## Icons

Lucide only (`lucide-react`, `lucide-react-native`), 2px stroke. 24px in the field app, 16 or 20px in office. In the field app an icon always sits next to a word. Office icon-only buttons need a tooltip and an accessible label.

Core set: log-in check in, log-out check out, scan-line scan checkpoint, route patrol, clipboard-check inspection, repeat-2 handover, triangle-alert incident, notebook-pen routine report, bell alerts, map-pin site, users staff, calendar-clock shifts, building-2 client, cloud-off offline, cloud-upload pending sync.

## Motion

120ms presses and toggles, 200ms sheets and page changes, 300ms maximum. Ease-out entering, ease-in leaving. With reduce motion on, use fades instead of slides. No decorative animation, no confetti, and no skeleton shimmer in the field app (static placeholders instead).

## Logo

A rounded square in #13294B holding an open book seen from above (two vertical strokes), with a small #F2A93B dot at the top of the right page ("the moment recorded"). Wordmark: "watchbook", lowercase, IBM Plex Sans SemiBold, -1% letter spacing. It must read at 48px.

## Never

- Purple-gradient AI styling, glassmorphism, neon dark themes.
- Shields, padlocks, eyes, CCTV cameras, badges, stars, camouflage, stencil fonts, crosshairs.
- Red as decoration or brand.
- Stock photos of guards; text over photos.
- Status as a lone coloured dot or colour alone.
- Thin 300-weight fonts, grey-on-grey text.
- Icon-only buttons in the field app; long single-page forms on mobile.
- Infinite scroll in office tables (use cursor pagination with "Load more").
- Anything that hides when a record was made or edited, or by whom.

## Demo data

Use this cast for mock data so every app tells the same story. All names are invented.

- Today Mon 30 Nov 2026, now 21:40 WAT. Tenant: Ikenga Guard Services Ltd, Lagos (Growth plan, 180 guards; late grace 10 min; site radius 100 m; check-in QR and location).
- Office: Kelechi Obi (Company admin), Funmi Bakare (Operations manager).
- Supervisors: Grace Okonkwo WB-0011 (Lekki Phase 1 Gate primary, Admiralty Court Estate, Bluewater Towers), Aliyu Bello WB-0012 (Apapa Warehouse, Ikoyi Crescent Residence).
- Guards: Chinedu Okafor WB-0142 (night, Lekki, on time 18:04); Musa Abdullahi WB-0157 (Lekki, 12 min late); Blessing Eze WB-0163 (Admiralty); Tunde Adeyemi WB-0171 (Bluewater, no show); Emeka Nwosu WB-0178 (day relief, Lekki); Ibrahim Sule WB-0184 (Apapa, outside site area); Samuel Ojo WB-0190 (free tonight); Hauwa Garba WB-0195 (Ikoyi).
- Clients: Admiralty Holdings (Mrs Adaeze Nnamdi), Bluewater Properties, Keystone Logistics, Mr Femi Lawal.
- Checkpoints at Lekki: LK1-ENT site entry, LK1-CP-01 to 06 (Gatehouse, Generator house, Back fence, Car park, Pump room, Side gate). Route "Night perimeter" v3, 40 min rounds every 2 h from 19:00; the 21:00 round is 3 of 6 done.
- Incidents: INC-2026-0418 Suspicious activity, High, Lekki 20:15, acknowledged; INC-2026-0409 Theft, Critical, Bluewater, under investigation.

## Before you finish any screen

- Every status shows colour + icon + word, using the shared mapping.
- Only token values: no stray hex colours, font sizes or spacing.
- Times are 24h, in mono where they line up; dates added when not today.
- Copy follows the voice rules (verbs on buttons, no blame).
- Light and night both checked; contrast at least 4.5:1 for text and 3:1 for borders and icons.
- Empty, loading, error and (field) offline / pending-sync states exist.
- Nothing from the Never list.
