// Demo cast shared by every screen, so the app tells one consistent story.
// "Today" is treated as now, so relative times stay sensible across sessions.

export type DemoRole = 'Company admin' | 'Operations manager' | 'Supervisor';

export interface DemoUser {
  id: string;
  name: string;
  role: DemoRole;
  initials: string;
}

export const company = {
  name: 'Ikenga Guard Services Ltd',
  shortName: 'Ikenga Guard Services',
  city: 'Lagos',
  plan: 'Growth',
  guardCount: 180,
  lateGraceMinutes: 10,
  siteRadiusMeters: 100,
};

export interface AuthCompany {
  id: string;
  name: string;
  role: DemoRole;
}

/** Companies the signing-in person belongs to, for AUTH-06 Choose company. One login, several memberships. */
export const authCompanies: AuthCompany[] = [
  { id: 'co-ikenga', name: 'Ikenga Guard Services', role: 'Operations manager' },
  { id: 'co-shield', name: 'Shield Partners Ltd', role: 'Supervisor' },
  { id: 'co-safeguard', name: 'SafeGuard Nigeria', role: 'Company admin' },
];

export const demoUsers: Record<DemoRole, DemoUser> = {
  'Company admin': { id: 'u-kelechi', name: 'Kelechi Obi', role: 'Company admin', initials: 'KO' },
  'Operations manager': { id: 'u-funmi', name: 'Funmi Bakare', role: 'Operations manager', initials: 'FB' },
  Supervisor: { id: 'u-grace', name: 'Grace Okonkwo', role: 'Supervisor', initials: 'GO' },
};

export interface SiteRecord {
  id: string;
  name: string;
  client: string;
  guardsOnDuty: number;
  guardsRequired: number;
  late: number;
  missing: number;
  patrolDone: number;
  patrolTotal: number;
  openIncidents: number;
  critical: boolean;
}

export const sites: SiteRecord[] = [
  { id: 'site-lekki', name: 'Lekki Phase 1 Gate', client: 'Admiralty Holdings', guardsOnDuty: 2, guardsRequired: 3, late: 1, missing: 0, patrolDone: 3, patrolTotal: 6, openIncidents: 1, critical: true },
  { id: 'site-admiralty', name: 'Admiralty Court Estate', client: 'Admiralty Holdings', guardsOnDuty: 1, guardsRequired: 1, late: 0, missing: 0, patrolDone: 2, patrolTotal: 4, openIncidents: 0, critical: false },
  { id: 'site-bluewater', name: 'Bluewater Towers', client: 'Bluewater Properties', guardsOnDuty: 0, guardsRequired: 1, late: 0, missing: 1, patrolDone: 0, patrolTotal: 4, openIncidents: 1, critical: true },
  { id: 'site-apapa', name: 'Apapa Warehouse', client: 'Keystone Logistics', guardsOnDuty: 1, guardsRequired: 2, late: 0, missing: 1, patrolDone: 1, patrolTotal: 4, openIncidents: 0, critical: false },
  { id: 'site-ikoyi', name: 'Ikoyi Crescent Residence', client: 'Mr Femi Lawal', guardsOnDuty: 1, guardsRequired: 1, late: 0, missing: 0, patrolDone: 4, patrolTotal: 4, openIncidents: 0, critical: false },
];

export interface ClientRecord {
  id: string;
  name: string;
  contact: string;
  siteCount: number;
}

export const clients: ClientRecord[] = [
  { id: 'cli-admiralty', name: 'Admiralty Holdings', contact: 'Mrs Adaeze Nnamdi', siteCount: 2 },
  { id: 'cli-bluewater', name: 'Bluewater Properties', contact: 'Property desk', siteCount: 1 },
  { id: 'cli-keystone', name: 'Keystone Logistics', contact: 'Warehouse ops', siteCount: 1 },
  { id: 'cli-lawal', name: 'Mr Femi Lawal', contact: 'Femi Lawal', siteCount: 1 },
];

export interface EmployeeRecord {
  id: string;
  staffNumber: string;
  name: string;
  role: string;
  site: string;
  status: 'CHECKED_IN' | 'ASSIGNED' | 'NO_SHOW' | 'COMPLETED' | 'CANCELLED';
  shift: 'Day' | 'Night';
  lastSeen: string;
}

const now = Date.now();
const minsAgo = (m: number) => new Date(now - m * 60_000).toISOString();

export const employees: EmployeeRecord[] = [
  { id: 'emp-chinedu', staffNumber: 'WB-0142', name: 'Chinedu Okafor', role: 'Guard', site: 'Lekki Phase 1 Gate', status: 'CHECKED_IN', shift: 'Night', lastSeen: minsAgo(4) },
  { id: 'emp-musa', staffNumber: 'WB-0157', name: 'Musa Abdullahi', role: 'Guard', site: 'Lekki Phase 1 Gate', status: 'CHECKED_IN', shift: 'Night', lastSeen: minsAgo(12) },
  { id: 'emp-blessing', staffNumber: 'WB-0163', name: 'Blessing Eze', role: 'Guard', site: 'Admiralty Court Estate', status: 'CHECKED_IN', shift: 'Night', lastSeen: minsAgo(20) },
  { id: 'emp-tunde', staffNumber: 'WB-0171', name: 'Tunde Adeyemi', role: 'Guard', site: 'Bluewater Towers', status: 'NO_SHOW', shift: 'Night', lastSeen: minsAgo(140) },
  { id: 'emp-emeka', staffNumber: 'WB-0178', name: 'Emeka Nwosu', role: 'Guard', site: 'Lekki Phase 1 Gate', status: 'ASSIGNED', shift: 'Day', lastSeen: minsAgo(600) },
  { id: 'emp-ibrahim', staffNumber: 'WB-0184', name: 'Ibrahim Sule', role: 'Guard', site: 'Apapa Warehouse', status: 'CHECKED_IN', shift: 'Night', lastSeen: minsAgo(18) },
  { id: 'emp-samuel', staffNumber: 'WB-0190', name: 'Samuel Ojo', role: 'Guard', site: 'Unassigned', status: 'ASSIGNED', shift: 'Night', lastSeen: minsAgo(900) },
  { id: 'emp-hauwa', staffNumber: 'WB-0195', name: 'Hauwa Garba', role: 'Guard', site: 'Ikoyi Crescent Residence', status: 'CHECKED_IN', shift: 'Night', lastSeen: minsAgo(9) },
  { id: 'emp-grace', staffNumber: 'WB-0011', name: 'Grace Okonkwo', role: 'Supervisor', site: 'Lekki Phase 1 Gate', status: 'CHECKED_IN', shift: 'Day', lastSeen: minsAgo(2) },
  { id: 'emp-aliyu', staffNumber: 'WB-0012', name: 'Aliyu Bello', role: 'Supervisor', site: 'Apapa Warehouse', status: 'CHECKED_IN', shift: 'Day', lastSeen: minsAgo(30) },
];

export interface IncidentRecord {
  id: string;
  code: string;
  title: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: 'SUBMITTED' | 'ACKNOWLEDGED' | 'UNDER_INVESTIGATION' | 'RESOLVED' | 'CLOSED';
  site: string;
  time: string;
  visibleToClient: boolean;
}

export const incidents: IncidentRecord[] = [
  { id: 'inc-0418', code: 'INC-2026-0418', title: 'Suspicious activity', severity: 'HIGH', status: 'ACKNOWLEDGED', site: 'Lekki Phase 1 Gate', time: minsAgo(85), visibleToClient: true },
  { id: 'inc-0409', code: 'INC-2026-0409', title: 'Theft', severity: 'CRITICAL', status: 'UNDER_INVESTIGATION', site: 'Bluewater Towers', time: minsAgo(260), visibleToClient: false },
];

export interface AlertRecord {
  id: string;
  title: string;
  site: string;
  status: 'OPEN' | 'ACKNOWLEDGED' | 'RESOLVED' | 'AUTO_RESOLVED';
  time: string;
}

export const alerts: AlertRecord[] = [
  { id: 'alt-1', title: 'No-show: Tunde Adeyemi', site: 'Bluewater Towers', status: 'OPEN', time: minsAgo(140) },
  { id: 'alt-2', title: 'Outside site area: Ibrahim Sule', site: 'Apapa Warehouse', status: 'OPEN', time: minsAgo(18) },
  { id: 'alt-3', title: 'Patrol behind schedule', site: 'Bluewater Towers', status: 'ACKNOWLEDGED', time: minsAgo(45) },
];

export const unreadAlertsCount = alerts.filter((a) => a.status === 'OPEN').length;

export interface TimelineEntryRecord {
  id: string;
  time: string;
  person: string;
  change: string;
  internal?: boolean;
}

export const demoTimeline: TimelineEntryRecord[] = [
  { id: 'tl-1', time: minsAgo(260), person: 'Aliyu Bello', change: 'Reported the incident from the Apapa Warehouse gate.' },
  { id: 'tl-2', time: minsAgo(230), person: 'Funmi Bakare', change: 'Acknowledged the incident and assigned it for review.' },
  { id: 'tl-3', time: minsAgo(140), person: 'Funmi Bakare', change: 'Added an internal note on the missing inventory.', internal: true },
  { id: 'tl-4', time: minsAgo(20), person: 'Kelechi Obi', change: 'Marked the incident as under investigation.' },
];

export interface EvidenceRecordDemo {
  photoUrl?: string;
  siteName: string;
  geofenceResult: 'INSIDE' | 'OUTSIDE' | 'UNKNOWN';
  accuracyMeters: number;
  timeOnDevice: string;
  timeReceived: string;
  device: string;
  who: string;
}

export const demoEvidence: EvidenceRecordDemo = {
  siteName: 'Apapa Warehouse',
  geofenceResult: 'OUTSIDE',
  accuracyMeters: 18,
  timeOnDevice: minsAgo(18),
  timeReceived: minsAgo(17),
  device: 'Tecno Spark 10, Android 13',
  who: 'Ibrahim Sule · WB-0184',
};

export interface CommandPaletteEntry {
  id: string;
  kind: 'Guard' | 'Site' | 'Incident';
  label: string;
  sublabel: string;
  path: string;
}

export const commandPaletteIndex: CommandPaletteEntry[] = [
  ...employees
    .filter((e) => e.role === 'Guard')
    .map((e) => ({ id: e.id, kind: 'Guard' as const, label: e.name, sublabel: `${e.staffNumber} · ${e.site}`, path: '/employees' })),
  ...sites.map((s) => ({ id: s.id, kind: 'Site' as const, label: s.name, sublabel: s.client, path: '/sites' })),
  ...incidents.map((i) => ({ id: i.id, kind: 'Incident' as const, label: i.title, sublabel: i.code, path: '/incidents' })),
];

export interface SessionRecord {
  id: string;
  device: string;
  browser: string;
  city: string;
  lastActive: string;
  current: boolean;
}

export const currentUserSessions: SessionRecord[] = [
  { id: 'sess-1', device: 'MacBook Pro', browser: 'Chrome on macOS', city: 'Lagos, Nigeria', lastActive: minsAgo(1), current: true },
  { id: 'sess-2', device: 'iPhone 14', browser: 'Safari on iOS', city: 'Lagos, Nigeria', lastActive: minsAgo(95), current: false },
  { id: 'sess-3', device: 'Dell Inspiron', browser: 'Edge on Windows', city: 'Abuja, Nigeria', lastActive: minsAgo(4320), current: false },
];

/** Shown as "Last changed by <name> ·  <date>" under each settings section. */
export const lastChangedAt = '2026-11-26T13:02:00Z';

export const companySettings = {
  profile: {
    name: company.name,
    rcNumber: 'RC 1904522',
    address: '48 Adeola Odeku Street, Victoria Island, Lagos',
    phone: '+234 802 555 0133',
    email: 'ops@ikengaguard.ng',
    timeZone: 'Africa/Lagos (WAT)',
  },
  attendance: {
    lateGraceMinutes: 10,
    checkOutGraceMinutes: 15,
    checkInMethod: 'QR_AND_LOCATION' as 'QR_AND_LOCATION' | 'QR_ONLY' | 'LOCATION_ONLY',
    outsideSiteArea: 'REJECT' as 'REJECT' | 'ACCEPT_AND_FLAG',
    requireQrForCheckOut: true,
  },
  sites: {
    defaultRadiusMeters: 100,
  },
  patrols: {
    flagOutOfOrderScans: true,
    graceAfterRoundWindowMinutes: 10,
  },
};
