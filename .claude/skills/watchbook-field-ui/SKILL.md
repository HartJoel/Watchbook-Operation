---
name: "watchbook-field-ui"
description: "Use when building or porting Watchbook Field screens (React Native + Expo app for guards and supervisors): navigation, screen recipe, components, offline/sync, hold-to-confirm and page IDs."
---

# Watchbook Field UI

Load `watchbook-design-system` first; this skill adds the field-app patterns.

## Stack and target

- React Native + Expo + TypeScript, Expo Router (file-based), TanStack Query with a persisted cache, React Hook Form + Zod (schemas from `packages/contracts`).
- Device features: expo-camera (QR), expo-location, expo-secure-store (refresh token), expo-notifications, expo-haptics, expo-sqlite (offline queue), expo-image-manipulator (compress photos).
- Icons `lucide-react-native`; fonts `@expo-google-fonts/ibm-plex-sans` and `@expo-google-fonts/ibm-plex-mono`.
- Styling: StyleSheet with the tokens package (or NativeWind if the repo already uses it). No raw hex values in components.
- Target: 360x800 dp Android first, a cheap 720p phone on 3G. Test light, night and 130% font scale. Android first, then iOS.

## Navigation

```text
app/(auth)/        splash, sign-in, forgot-password, set-password, choose-company, permissions
app/(guard)/(tabs)/       home, shifts, report, me          Home · Shifts · Report · Me
app/(supervisor)/(tabs)/  home, sites, inbox, me            Home · Sites · Inbox · Me
app/(shared)/      notifications, sync-queue, profile
app/(dev)/         gallery (dev builds only)
```

After `GET /me`, a guard sees only `(guard)` routes and a supervisor only `(supervisor)` routes. The header holds the title, the SyncChip and the bell with an unread count. Supervisor mode adds a SiteSwitcher ("All my sites" or one site) that filters every list. The supervisor Inbox is a segmented control: Alerts · Incidents · Handovers · Reports, with counts.

## Screen recipe

Every field screen follows this shape:

1. Header: title, SyncChip, bell.
2. One clear status or content block (DutyCard, checklist, form step, list).
3. A BottomActionBar with **one** primary action (56dp, full width, label = verb + object). Secondary actions are text buttons or a "More" bottom sheet.
4. All states: loading (static placeholder, no shimmer), empty (EmptyState with one line and an action), error, offline (works, shows "Will send when online"), pending sync.

Long tasks become steppers with a progress strip (check-in: Location > Scan gate code > Confirm; incident: What > Details > Photos > Review; handover: Status > Notes and items > Photos > Review). Inspections show one question per screen.

## Core components

Use these exact names everywhere (Figma, code, docs).

| Component | Spec |
| --- | --- |
| DutyCard | Large card, solid status fill, status word in `display` size, one context line, optional CountdownTimer. Guard home only. |
| HoldToConfirmButton | Press and hold 600ms while a ring fills; success haptic on completion; early release cancels with "Keep holding to confirm". |
| BottomActionBar | Fixed bottom, full width, safe-area aware, one primary button. |
| StatusBadge | Tint + Lucide icon + plain word, from status-map. |
| SeverityBadge | Low / Medium / High / Critical; Critical gets a solid fill. |
| GeofenceResultTag | Inside site area / Outside site area / Location unknown, with accuracy ("± 18 m"). |
| SyncChip | "Online", "Offline · 3 waiting", "Syncing". Tapping opens the sync queue. |
| PendingSyncBadge | Purple, cloud-upload, "Waiting to send". On every record not yet ACCEPTED. |
| CountdownTimer | "8 min left"; warn under 10 min; critical "5 min overdue". |
| PatrolProgress | Ring with "3 of 6". |
| ChecklistStep | Numbered row: done (ticked + time in mono), next (highlighted), later (neutral). |
| SiteCard | Compact; counters (Guards, Patrols, Incidents, Inspections), each a StatusBadge with number + word. |
| EvidencePanel | Time on phone, time received, geofence tag, small map pin, photo, device, who. |
| Timeline | Time, person, event; corrections never overwrite, they append. |
| Others | Card, ListItem, Avatar (initials), EmptyState, InlineAlert, Banner (offline, maintenance), Toast, BottomSheet, ConfirmSheet, SegmentedControl, TextField (56dp), TextArea, Picker (as bottom sheet), PhotoPicker (per-photo progress), ProgressBar, ScannerView, ScanResult. |

## Interaction rules

- **Hold to confirm** for actions that create a permanent record: check in, check out, submit handover, submit incident, submit inspection. Normal taps for everything else.
- **Bottom sheets** for choices and confirmations, never centre dialogs.
- **Camera first**: incident and inspection flows open the camera early, compress photos on the phone and show upload progress per photo.
- **Result screens** (check-in, scan) are full-screen solid blocks: big icon, one plain sentence, haptic. Guards often scan without looking.
- **Haptics** (expo-haptics): success on an accepted scan or check-in; error on a rejected scan or outside-geofence result. Sound is off by default.
- **Inputs**: pickers instead of free text wherever possible; free text relies on keyboard dictation.
- **Reduce motion**: check `AccessibilityInfo.isReduceMotionEnabled`; fade instead of slide.
- **Night shifts**: night mode follows the phone, with an override in Me > Settings.

## Offline and sync

- Every write (check-in, scan, incident, handover, routine report, inspection) is saved to the phone first as a queue row: clientEventId (UUID, also the idempotency key), type, payload, phone time, attempts, status, last error.
- Photos upload before the event that references them.
- The sync runner sends up to 50 events per `POST /sync/batch`, oldest first: when the network returns, when the app comes to the foreground, and every 30s while items wait.
- ACCEPTED and DUPLICATE clear the badge. REJECTED stays on the Sync queue screen with a plain reason and what to do ("Shift was cancelled by the office. This check-in was not saved. Speak to your supervisor.").
- Records keep the time they happened on the phone; the office sees both times.
- Signing out with items waiting shows a ConfirmSheet warning that they'll be lost.

## Data layer for UI work

Keep mock data in `src/mocks` and expose it only through hooks shaped like the real queries, so swapping in the API changes one file per feature. Query keys: `['me']`, `['shifts','me','current']`, `['shifts','me',range]`, `['patrols','runs','me']`, `['dashboards','supervisor']`, `['alerts',filters]`, `['notifications','unread']`, `['<feature>',filters]`, `['<feature>',id]`.

## Page index

Guard (GRD): 01 Home with duty states (off duty, shift starting, on duty, patrol in progress, patrol overdue, handover due, waiting for relief, shift complete) · 02 My shifts · 03 Shift detail · 04 Check in · 05 Check-in result · 06 My patrols · 07 Patrol run · 08 Scanner · 09 Scan result · 10 Handover outgoing · 11 Handover incoming · 12 Check out · 13 Report incident (+ "Report critical incident" shortcut, which notes "For emergencies also call 112") · 14 My incidents · 15 Routine report · 16 My attendance · 17 My activity (proposed).

Supervisor (SUP): 01 Home (Needs action + site cards) · 02 My sites · 03 Site detail (Now · Timeline · Checkpoints · Info) · 04 Roll call · 05 Attendance record and correction · 06 Replace a guard (Free / Clash tags) · 07 Patrol monitor · 08 Run detail and scan review · 09 My inspections · 10 Conduct inspection · 11 Inspection detail · 12 Incidents inbox · 13 Incident detail and actions · 14 Handovers review · 15 Alerts · 16 Routine reports feed.

Shared: AUTH-01 Splash, 02 Sign in (username or email), 03 Forgot password, 05 Set password, 06 Choose company, 08 Permissions primer · FLD-01 Notifications, 02 Sync queue, 03 Profile and settings · SYS-01 Maintenance banner, 03 Session expired, 04 Update required (proposed).

Name screen files after the page and put the ID in a header comment, e.g. `check-in.tsx` with `// GRD-04 Check in`.

## Copy you can reuse

- Late: "Checked in 18:22 · 12 minutes late"
- Outside area: "You're outside the site area. Your check-in will be flagged for your supervisor."
- Offline: "You're offline. Your records are saved and will send when you reconnect."
- Saved offline: "Saved on phone · will send when online"
- Empty supervisor inbox: "Nothing needs you right now."
- No email for reset: "No email? Ask your supervisor or the office to reset your password."

## Before you finish

- One primary action per screen, in the BottomActionBar.
- Hold to confirm on every permanent record.
- Works offline and shows PendingSyncBadge.
- Every tappable area at least 48x48 dp, 8 dp apart.
- Checked on a 360x800 Android emulator in light, night and 130% font scale.
- Rules in `watchbook-design-system` all pass.
