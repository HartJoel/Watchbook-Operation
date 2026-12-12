// Demo cast shared by every screen, so the app tells one consistent story.
// "Today" is treated as now, so relative times stay sensible across sessions.

const now = Date.now();
const minsAgo = (m: number) => new Date(now - m * 60_000).toISOString();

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
  address: string;
  status: 'ACTIVE' | 'INACTIVE';
  supervisors: string[];
  guardsPerShift: { day: number; night: number };
  radiusMeters: number;
  lat: number;
  lng: number;
  postInstructions: string;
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
  {
    id: 'site-lekki',
    name: 'Lekki Phase 1 Gate',
    client: 'Admiralty Holdings',
    address: '12 Admiralty Way, Lekki Phase 1, Lagos',
    status: 'ACTIVE',
    supervisors: ['Grace Okonkwo'],
    guardsPerShift: { day: 1, night: 2 },
    radiusMeters: 100,
    lat: 6.4406,
    lng: 3.4785,
    postInstructions: 'Log every visitor at the gate. Do not let delivery vehicles past the barrier without a call-ahead.',
    guardsOnDuty: 2,
    guardsRequired: 3,
    late: 1,
    missing: 0,
    patrolDone: 3,
    patrolTotal: 6,
    openIncidents: 1,
    critical: true,
  },
  {
    id: 'site-admiralty',
    name: 'Admiralty Court Estate',
    client: 'Admiralty Holdings',
    address: '4 Admiralty Court Close, Lekki, Lagos',
    status: 'ACTIVE',
    supervisors: ['Grace Okonkwo'],
    guardsPerShift: { day: 1, night: 1 },
    radiusMeters: 80,
    lat: 6.449,
    lng: 3.472,
    postInstructions: 'Residents only past the inner gate. Visitors wait at the gatehouse to be signed in.',
    guardsOnDuty: 1,
    guardsRequired: 1,
    late: 0,
    missing: 0,
    patrolDone: 2,
    patrolTotal: 4,
    openIncidents: 0,
    critical: false,
  },
  {
    id: 'site-bluewater',
    name: 'Bluewater Towers',
    client: 'Bluewater Properties',
    address: '8 Marina Road, Lagos Island, Lagos',
    status: 'ACTIVE',
    supervisors: [],
    guardsPerShift: { day: 1, night: 1 },
    radiusMeters: 120,
    lat: 6.4531,
    lng: 3.3958,
    postInstructions: 'Lobby desk must be staffed at all times. Check contractor IDs against the day\'s work order.',
    guardsOnDuty: 0,
    guardsRequired: 1,
    late: 0,
    missing: 1,
    patrolDone: 0,
    patrolTotal: 4,
    openIncidents: 1,
    critical: true,
  },
  {
    id: 'site-apapa',
    name: 'Apapa Warehouse',
    client: 'Keystone Logistics',
    address: '21 Wharf Road, Apapa, Lagos',
    status: 'ACTIVE',
    supervisors: ['Aliyu Bello'],
    guardsPerShift: { day: 1, night: 1 },
    radiusMeters: 150,
    lat: 6.4474,
    lng: 3.3598,
    postInstructions: 'Weigh every outgoing truck and match it against the manifest before opening the gate.',
    guardsOnDuty: 1,
    guardsRequired: 2,
    late: 0,
    missing: 1,
    patrolDone: 1,
    patrolTotal: 4,
    openIncidents: 0,
    critical: false,
  },
  {
    id: 'site-ikoyi',
    name: 'Ikoyi Crescent Residence',
    client: 'Mr Femi Lawal',
    address: '15 Bourdillon Crescent, Ikoyi, Lagos',
    status: 'INACTIVE',
    supervisors: [],
    guardsPerShift: { day: 0, night: 1 },
    radiusMeters: 60,
    lat: 6.4541,
    lng: 3.4316,
    postInstructions: 'Family and listed staff only. Call the house line before letting anyone else through.',
    guardsOnDuty: 1,
    guardsRequired: 1,
    late: 0,
    missing: 0,
    patrolDone: 4,
    patrolTotal: 4,
    openIncidents: 0,
    critical: false,
  },
];

export interface SiteActivityEntry {
  id: string;
  siteId: string;
  time: string;
  person: string;
  change: string;
  type: 'check-in' | 'patrol' | 'incident' | 'handover';
}

export const siteActivityLog: SiteActivityEntry[] = [
  { id: 'sa-1', siteId: 'site-lekki', time: minsAgo(4), person: 'Chinedu Okafor', change: 'Checked in for the night shift.', type: 'check-in' },
  { id: 'sa-2', siteId: 'site-lekki', time: minsAgo(12), person: 'Musa Abdullahi', change: 'Checked in 12 minutes late.', type: 'check-in' },
  { id: 'sa-3', siteId: 'site-lekki', time: minsAgo(35), person: 'Chinedu Okafor', change: 'Completed round 3 of 6 on the Night perimeter route.', type: 'patrol' },
  { id: 'sa-4', siteId: 'site-lekki', time: minsAgo(85), person: 'Musa Abdullahi', change: 'Reported suspicious activity near the back fence.', type: 'incident' },
  { id: 'sa-5', siteId: 'site-lekki', time: minsAgo(610), person: 'Emeka Nwosu', change: 'Handed over to the night shift.', type: 'handover' },
];

export interface CheckpointRecord {
  id: string;
  siteId: string;
  name: string;
  kind: 'SITE_ENTRY' | 'PATROL';
  code: string;
  status: 'ACTIVE' | 'INACTIVE';
  lastScanned: string | null;
}

export const checkpoints: CheckpointRecord[] = [
  { id: 'cp-lk-ent', siteId: 'site-lekki', name: 'Site entry', kind: 'SITE_ENTRY', code: 'LK1-ENT', status: 'ACTIVE', lastScanned: minsAgo(35) },
  { id: 'cp-lk-01', siteId: 'site-lekki', name: 'Gatehouse', kind: 'PATROL', code: 'LK1-CP-01', status: 'ACTIVE', lastScanned: minsAgo(35) },
  { id: 'cp-lk-02', siteId: 'site-lekki', name: 'Generator house', kind: 'PATROL', code: 'LK1-CP-02', status: 'ACTIVE', lastScanned: minsAgo(40) },
  { id: 'cp-lk-03', siteId: 'site-lekki', name: 'Back fence', kind: 'PATROL', code: 'LK1-CP-03', status: 'ACTIVE', lastScanned: minsAgo(44) },
  { id: 'cp-lk-04', siteId: 'site-lekki', name: 'Car park', kind: 'PATROL', code: 'LK1-CP-04', status: 'ACTIVE', lastScanned: null },
  { id: 'cp-lk-05', siteId: 'site-lekki', name: 'Pump room', kind: 'PATROL', code: 'LK1-CP-05', status: 'ACTIVE', lastScanned: null },
  { id: 'cp-lk-06', siteId: 'site-lekki', name: 'Side gate', kind: 'PATROL', code: 'LK1-CP-06', status: 'INACTIVE', lastScanned: minsAgo(2000) },
];

export type ClientType = 'CORPORATE' | 'RESIDENTIAL_ESTATE' | 'PRIVATE_INDIVIDUAL';

export interface ClientRecord {
  id: string;
  name: string;
  type: ClientType;
  address: string;
  contactName: string;
  phone: string;
  email: string;
  notes: string;
  status: 'ACTIVE' | 'INACTIVE';
}

export const clients: ClientRecord[] = [
  {
    id: 'cli-admiralty',
    name: 'Admiralty Holdings',
    type: 'CORPORATE',
    address: '48 Adeola Odeku Street, Victoria Island, Lagos',
    contactName: 'Mrs Adaeze Nnamdi',
    phone: '+234 803 555 0122',
    email: 'adaeze.nnamdi@admiraltyholdings.ng',
    notes: 'Prefers a weekly summary by email in addition to the monthly report.',
    status: 'ACTIVE',
  },
  {
    id: 'cli-bluewater',
    name: 'Bluewater Properties',
    type: 'CORPORATE',
    address: '8 Marina Road, Lagos Island, Lagos',
    contactName: 'Property desk',
    phone: '+234 802 555 0147',
    email: 'facilities@bluewaterproperties.ng',
    notes: '',
    status: 'ACTIVE',
  },
  {
    id: 'cli-keystone',
    name: 'Keystone Logistics',
    type: 'CORPORATE',
    address: '21 Wharf Road, Apapa, Lagos',
    contactName: 'Warehouse ops',
    phone: '+234 807 555 0190',
    email: 'ops@keystonelogistics.ng',
    notes: 'Gate must weigh every outgoing truck; see site post instructions.',
    status: 'ACTIVE',
  },
  {
    id: 'cli-lawal',
    name: 'Mr Femi Lawal',
    type: 'PRIVATE_INDIVIDUAL',
    address: '15 Bourdillon Crescent, Ikoyi, Lagos',
    contactName: 'Femi Lawal',
    phone: '+234 806 555 0111',
    email: 'femi.lawal@gmail.com',
    notes: 'Site is currently inactive while the family is abroad.',
    status: 'INACTIVE',
  },
];

export interface PortalUserRecord {
  id: string;
  clientId: string;
  name: string;
  email: string;
  siteIds: string[];
  lastSignIn: string | null;
  status: 'ACTIVE' | 'REVOKED';
}

export const clientPortalUsers: PortalUserRecord[] = [
  { id: 'pu-1', clientId: 'cli-admiralty', name: 'Adaeze Nnamdi', email: 'adaeze.nnamdi@admiraltyholdings.ng', siteIds: ['site-lekki', 'site-admiralty'], lastSignIn: minsAgo(260), status: 'ACTIVE' },
  { id: 'pu-2', clientId: 'cli-admiralty', name: 'Chukwuemeka Nnamdi', email: 'emeka.nnamdi@admiraltyholdings.ng', siteIds: ['site-lekki'], lastSignIn: minsAgo(4300), status: 'ACTIVE' },
  { id: 'pu-3', clientId: 'cli-bluewater', name: 'Property desk', email: 'facilities@bluewaterproperties.ng', siteIds: ['site-bluewater'], lastSignIn: null, status: 'ACTIVE' },
  { id: 'pu-4', clientId: 'cli-keystone', name: 'Warehouse ops', email: 'ops@keystonelogistics.ng', siteIds: ['site-apapa'], lastSignIn: minsAgo(1500), status: 'REVOKED' },
];

export interface PublishedReportRecord {
  id: string;
  clientId: string;
  period: string;
  type: string;
  publishedBy: string;
  date: string;
}

export const clientPublishedReports: PublishedReportRecord[] = [
  { id: 'pr-1', clientId: 'cli-admiralty', period: 'Nov 2026', type: 'Monthly summary', publishedBy: 'Funmi Bakare', date: minsAgo(2900) },
  { id: 'pr-2', clientId: 'cli-admiralty', period: 'Week 47', type: 'Weekly summary', publishedBy: 'Funmi Bakare', date: minsAgo(9500) },
  { id: 'pr-3', clientId: 'cli-bluewater', period: 'Nov 2026', type: 'Monthly summary', publishedBy: 'Funmi Bakare', date: minsAgo(2900) },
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

export type IncidentCategory = 'SUSPICIOUS_ACTIVITY' | 'THEFT' | 'TRESPASSING' | 'VANDALISM' | 'MEDICAL' | 'FIRE' | 'ACCESS_BREACH' | 'OTHER';

export interface IncidentHistoryEntry {
  id: string;
  time: string;
  person: string;
  change: string;
  internal?: boolean;
}

export interface IncidentEvidenceItem {
  id: string;
  photoUrl?: string;
  time: string;
  who: string;
}

export interface IncidentRecord {
  id: string;
  code: string;
  title: string;
  category: IncidentCategory;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: 'SUBMITTED' | 'ACKNOWLEDGED' | 'UNDER_INVESTIGATION' | 'RESOLVED' | 'CLOSED';
  site: string;
  client: string;
  reportedBy: string;
  owner: string | null;
  time: string;
  visibleToClient: boolean;
  whatHappened: string;
  witnesses: string[];
  evidence: IncidentEvidenceItem[];
  history: IncidentHistoryEntry[];
}

export const incidents: IncidentRecord[] = [
  {
    id: 'inc-0418',
    code: 'INC-2026-0418',
    title: 'Suspicious activity',
    category: 'SUSPICIOUS_ACTIVITY',
    severity: 'HIGH',
    status: 'ACKNOWLEDGED',
    site: 'Lekki Phase 1 Gate',
    client: 'Admiralty Holdings',
    reportedBy: 'Musa Abdullahi',
    owner: 'Funmi Bakare',
    time: minsAgo(85),
    visibleToClient: true,
    whatHappened: 'A grey Toyota Hiace parked outside the back fence for over 20 minutes with its engine running. Two occupants were seen filming the compound before driving off when approached.',
    witnesses: ['Chinedu Okafor'],
    evidence: [
      { id: 'ev-1', time: minsAgo(86), who: 'Musa Abdullahi' },
      { id: 'ev-2', time: minsAgo(84), who: 'Musa Abdullahi' },
    ],
    history: [
      { id: 'inc-0418-h1', time: minsAgo(85), person: 'Musa Abdullahi', change: 'Reported the incident from the back fence.' },
      { id: 'inc-0418-h2', time: minsAgo(70), person: 'Funmi Bakare', change: 'Acknowledged the incident and assigned it for review.' },
      { id: 'inc-0418-h3', time: minsAgo(40), person: 'Funmi Bakare', change: 'Called the client to flag the vehicle for their own CCTV review.', internal: true },
    ],
  },
  {
    id: 'inc-0409',
    code: 'INC-2026-0409',
    title: 'Theft',
    category: 'THEFT',
    severity: 'CRITICAL',
    status: 'UNDER_INVESTIGATION',
    site: 'Bluewater Towers',
    client: 'Bluewater Properties',
    reportedBy: 'Tunde Adeyemi',
    owner: 'Kelechi Obi',
    time: minsAgo(260),
    visibleToClient: false,
    whatHappened: 'Generator diesel was found missing from the storage tank at the start of shift. The padlock on the tank access hatch was cut.',
    witnesses: [],
    evidence: [{ id: 'ev-3', time: minsAgo(258), who: 'Tunde Adeyemi' }],
    history: [
      { id: 'inc-0409-h1', time: minsAgo(260), person: 'Tunde Adeyemi', change: 'Reported missing diesel and a cut padlock.' },
      { id: 'inc-0409-h2', time: minsAgo(230), person: 'Kelechi Obi', change: 'Acknowledged and opened an investigation.' },
      { id: 'inc-0409-h3', time: minsAgo(90), person: 'Kelechi Obi', change: 'Requested the building CCTV footage from the property manager.', internal: true },
    ],
  },
  {
    id: 'inc-0399',
    code: 'INC-2026-0399',
    title: 'Trespassing',
    category: 'TRESPASSING',
    severity: 'MEDIUM',
    status: 'RESOLVED',
    site: 'Apapa Warehouse',
    client: 'Keystone Logistics',
    reportedBy: 'Ibrahim Sule',
    owner: 'Funmi Bakare',
    time: minsAgo(10_000),
    visibleToClient: true,
    whatHappened: 'Two individuals were found inside the warehouse yard without authorisation. They claimed to be looking for scrap metal and left when asked.',
    witnesses: ['Aliyu Bello'],
    evidence: [],
    history: [
      { id: 'inc-0399-h1', time: minsAgo(10_000), person: 'Ibrahim Sule', change: 'Reported two trespassers in the yard.' },
      { id: 'inc-0399-h2', time: minsAgo(9_800), person: 'Funmi Bakare', change: 'Acknowledged.' },
      { id: 'inc-0399-h3', time: minsAgo(9_000), person: 'Funmi Bakare', change: 'Resolved: action taken. Perimeter gate latch repaired.' },
    ],
  },
  {
    id: 'inc-0390',
    code: 'INC-2026-0390',
    title: 'Access card not working',
    category: 'ACCESS_BREACH',
    severity: 'LOW',
    status: 'SUBMITTED',
    site: 'Admiralty Court Estate',
    client: 'Admiralty Holdings',
    reportedBy: 'Blessing Eze',
    owner: null,
    time: minsAgo(500),
    visibleToClient: false,
    whatHappened: "A resident's access card failed to open the pedestrian gate twice this evening. Manually let them through both times.",
    witnesses: [],
    evidence: [],
    history: [{ id: 'inc-0390-h1', time: minsAgo(500), person: 'Blessing Eze', change: 'Reported a resident access card not working.' }],
  },
];

export interface AlertHistoryEntry {
  id: string;
  time: string;
  person: string;
  change: string;
}

export interface AlertRecord {
  id: string;
  title: string;
  type: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  site: string;
  person?: string;
  status: 'OPEN' | 'ACKNOWLEDGED' | 'RESOLVED' | 'AUTO_RESOLVED';
  time: string;
  owner: string;
  description: string;
  relatedRecordLabel?: string;
  relatedRecordPath?: string;
  history: AlertHistoryEntry[];
}

export const alerts: AlertRecord[] = [
  {
    id: 'alt-1',
    title: 'No-show: Tunde Adeyemi',
    type: 'No-show',
    severity: 'CRITICAL',
    site: 'Bluewater Towers',
    person: 'Tunde Adeyemi',
    status: 'OPEN',
    time: minsAgo(140),
    owner: 'Funmi Bakare',
    description: 'Tunde Adeyemi did not check in for the 19:00 shift at Bluewater Towers.',
    relatedRecordLabel: 'Open attendance record',
    relatedRecordPath: '/employees/staff-tunde?tab=attendance',
    history: [{ id: 'alt-1-h1', time: minsAgo(140), person: 'System', change: 'Alert raised: no check-in within the grace period.' }],
  },
  {
    id: 'alt-2',
    title: 'Outside site area: Ibrahim Sule',
    type: 'Outside site area',
    severity: 'HIGH',
    site: 'Apapa Warehouse',
    person: 'Ibrahim Sule',
    status: 'OPEN',
    time: minsAgo(18),
    owner: 'Funmi Bakare',
    description: "Ibrahim Sule's check-in was outside the site's radius.",
    relatedRecordLabel: 'Open attendance record',
    relatedRecordPath: '/attendance?open=att-6',
    history: [{ id: 'alt-2-h1', time: minsAgo(18), person: 'System', change: 'Alert raised: check-in location outside the site area.' }],
  },
  {
    id: 'alt-3',
    title: 'Patrol behind schedule',
    type: 'Patrol behind schedule',
    severity: 'MEDIUM',
    site: 'Bluewater Towers',
    status: 'ACKNOWLEDGED',
    time: minsAgo(45),
    owner: 'Kelechi Obi',
    description: 'The scheduled round at Bluewater Towers is more than 30 minutes behind.',
    relatedRecordLabel: 'Open site activity',
    relatedRecordPath: '/sites/site-bluewater?tab=activity',
    history: [
      { id: 'alt-3-h1', time: minsAgo(45), person: 'System', change: 'Alert raised: round overdue.' },
      { id: 'alt-3-h2', time: minsAgo(30), person: 'Kelechi Obi', change: 'Acknowledged the alert.' },
    ],
  },
  {
    id: 'alt-4',
    title: 'Late check-in: Musa Abdullahi',
    type: 'Late check-in',
    severity: 'LOW',
    site: 'Lekki Phase 1 Gate',
    person: 'Musa Abdullahi',
    status: 'RESOLVED',
    time: minsAgo(12),
    owner: 'Funmi Bakare',
    description: 'Musa Abdullahi checked in 12 minutes after shift start.',
    relatedRecordLabel: 'Open attendance record',
    relatedRecordPath: '/employees/staff-musa?tab=attendance',
    history: [
      { id: 'alt-4-h1', time: minsAgo(12), person: 'System', change: 'Alert raised: late check-in.' },
      { id: 'alt-4-h2', time: minsAgo(10), person: 'Funmi Bakare', change: 'Resolved: action taken. Spoke with the guard about the late arrival.' },
    ],
  },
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
  ...sites.map((s) => ({ id: s.id, kind: 'Site' as const, label: s.name, sublabel: s.client, path: `/sites/${s.id}` })),
  ...incidents.map((i) => ({ id: i.id, kind: 'Incident' as const, label: i.title, sublabel: i.code, path: `/incidents/${i.id}` })),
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

export interface PatrolRouteRecord {
  id: string;
  siteId: string;
  name: string;
  checkpointIds: string[];
  durationMinutes: number;
  version: number;
  status: 'ACTIVE' | 'DRAFT' | 'RETIRED';
}

export const patrolRoutes: PatrolRouteRecord[] = [
  {
    id: 'route-night-perimeter',
    siteId: 'site-lekki',
    name: 'Night perimeter',
    checkpointIds: ['cp-lk-01', 'cp-lk-02', 'cp-lk-03', 'cp-lk-04', 'cp-lk-05', 'cp-lk-06'],
    durationMinutes: 40,
    version: 3,
    status: 'ACTIVE',
  },
];

export type JobRole = 'GUARD' | 'SUPERVISOR' | 'OFFICE';
export type EmploymentType = 'FULL_TIME' | 'CONTRACT' | 'CASUAL';
export type AppAccountStatus = 'ACTIVE' | 'NOT_CREATED' | 'LOCKED';
export type AppRole = 'GUARD' | 'SUPERVISOR' | 'OPERATIONS_MANAGER' | 'COMPANY_ADMIN';

export interface StaffAppAccount {
  status: AppAccountStatus;
  identifier?: string;
  role: AppRole;
  lastSignIn: string | null;
  registeredPhone?: string;
}

export interface StaffHistoryEntry {
  id: string;
  time: string;
  event: string;
}

export interface StaffRecord {
  id: string;
  staffNumber: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: string;
  jobRole: JobRole;
  employmentType: EmploymentType;
  startDate: string;
  licenceNumber?: string;
  licenceExpiry?: string;
  site: string;
  employmentStatus: 'ACTIVE' | 'INACTIVE';
  appAccount: StaffAppAccount;
  monthlyStats: { daysWorked: number; lateCount: number; incidentCount: number };
  history: StaffHistoryEntry[];
}

export function staffFullName(staff: StaffRecord): string {
  return `${staff.firstName} ${staff.lastName}`;
}

export const staffMembers: StaffRecord[] = [
  {
    id: 'staff-chinedu',
    staffNumber: 'WB-0142',
    firstName: 'Chinedu',
    lastName: 'Okafor',
    phone: '+234 802 111 2222',
    email: '',
    address: '14 Ajose Adeogun Street, Lekki, Lagos',
    jobRole: 'GUARD',
    employmentType: 'FULL_TIME',
    startDate: '2024-03-04',
    licenceNumber: 'NSCDC-LA-22104',
    licenceExpiry: '2027-03-04',
    site: 'Lekki Phase 1 Gate',
    employmentStatus: 'ACTIVE',
    appAccount: { status: 'ACTIVE', identifier: 'chinedu.okafor', role: 'GUARD', lastSignIn: minsAgo(4), registeredPhone: '+234 802 111 2222' },
    monthlyStats: { daysWorked: 18, lateCount: 1, incidentCount: 0 },
    history: [{ id: 'h-chinedu-1', time: '2024-03-04T08:00:00Z', event: 'Joined as a guard at Lekki Phase 1 Gate.' }],
  },
  {
    id: 'staff-musa',
    staffNumber: 'WB-0157',
    firstName: 'Musa',
    lastName: 'Abdullahi',
    phone: '+234 803 222 3333',
    email: '',
    address: '9 Freedom Way, Lekki, Lagos',
    jobRole: 'GUARD',
    employmentType: 'FULL_TIME',
    startDate: '2024-06-01',
    licenceNumber: 'NSCDC-LA-22187',
    licenceExpiry: '2027-06-01',
    site: 'Lekki Phase 1 Gate',
    employmentStatus: 'ACTIVE',
    appAccount: { status: 'ACTIVE', identifier: 'musa.abdullahi', role: 'GUARD', lastSignIn: minsAgo(12), registeredPhone: '+234 803 222 3333' },
    monthlyStats: { daysWorked: 17, lateCount: 3, incidentCount: 1 },
    history: [{ id: 'h-musa-1', time: '2024-06-01T08:00:00Z', event: 'Joined as a guard at Lekki Phase 1 Gate.' }],
  },
  {
    id: 'staff-blessing',
    staffNumber: 'WB-0163',
    firstName: 'Blessing',
    lastName: 'Eze',
    phone: '+234 805 333 4444',
    email: '',
    address: '3 Glover Road, Ikoyi, Lagos',
    jobRole: 'GUARD',
    employmentType: 'FULL_TIME',
    startDate: '2023-11-20',
    licenceNumber: 'NSCDC-LA-21960',
    licenceExpiry: '2026-11-20',
    site: 'Admiralty Court Estate',
    employmentStatus: 'ACTIVE',
    appAccount: { status: 'NOT_CREATED', role: 'GUARD', lastSignIn: null },
    monthlyStats: { daysWorked: 19, lateCount: 0, incidentCount: 0 },
    history: [{ id: 'h-blessing-1', time: '2023-11-20T08:00:00Z', event: 'Joined as a guard at Admiralty Court Estate.' }],
  },
  {
    id: 'staff-tunde',
    staffNumber: 'WB-0171',
    firstName: 'Tunde',
    lastName: 'Adeyemi',
    phone: '+234 806 444 5555',
    email: '',
    address: '27 Marina Road, Lagos Island, Lagos',
    jobRole: 'GUARD',
    employmentType: 'CONTRACT',
    startDate: '2025-01-10',
    licenceNumber: 'NSCDC-LA-23041',
    licenceExpiry: '2028-01-10',
    site: 'Bluewater Towers',
    employmentStatus: 'ACTIVE',
    appAccount: { status: 'LOCKED', identifier: 'tunde.adeyemi', role: 'GUARD', lastSignIn: minsAgo(4300), registeredPhone: '+234 806 444 5555' },
    monthlyStats: { daysWorked: 14, lateCount: 2, incidentCount: 0 },
    history: [
      { id: 'h-tunde-1', time: '2025-01-10T08:00:00Z', event: 'Joined as a guard at Bluewater Towers.' },
      { id: 'h-tunde-2', time: minsAgo(140), event: 'App account locked after a missed shift.' },
    ],
  },
  {
    id: 'staff-emeka',
    staffNumber: 'WB-0178',
    firstName: 'Emeka',
    lastName: 'Nwosu',
    phone: '+234 807 555 6666',
    email: '',
    address: '5 Chevron Drive, Lekki, Lagos',
    jobRole: 'GUARD',
    employmentType: 'CASUAL',
    startDate: '2025-07-02',
    licenceNumber: 'NSCDC-LA-23510',
    licenceExpiry: '2028-07-02',
    site: 'Lekki Phase 1 Gate',
    employmentStatus: 'ACTIVE',
    appAccount: { status: 'NOT_CREATED', role: 'GUARD', lastSignIn: null },
    monthlyStats: { daysWorked: 9, lateCount: 0, incidentCount: 0 },
    history: [{ id: 'h-emeka-1', time: '2025-07-02T08:00:00Z', event: 'Joined as a day-relief guard at Lekki Phase 1 Gate.' }],
  },
  {
    id: 'staff-ibrahim',
    staffNumber: 'WB-0184',
    firstName: 'Ibrahim',
    lastName: 'Sule',
    phone: '+234 808 666 7777',
    email: '',
    address: '18 Creek Road, Apapa, Lagos',
    jobRole: 'GUARD',
    employmentType: 'FULL_TIME',
    startDate: '2024-08-15',
    licenceNumber: 'NSCDC-LA-22390',
    licenceExpiry: '2027-08-15',
    site: 'Apapa Warehouse',
    employmentStatus: 'ACTIVE',
    appAccount: { status: 'ACTIVE', identifier: 'ibrahim.sule', role: 'GUARD', lastSignIn: minsAgo(18), registeredPhone: '+234 808 666 7777' },
    monthlyStats: { daysWorked: 20, lateCount: 0, incidentCount: 0 },
    history: [{ id: 'h-ibrahim-1', time: '2024-08-15T08:00:00Z', event: 'Joined as a guard at Apapa Warehouse.' }],
  },
  {
    id: 'staff-samuel',
    staffNumber: 'WB-0190',
    firstName: 'Samuel',
    lastName: 'Ojo',
    phone: '+234 809 777 8888',
    email: '',
    address: '2 Allen Avenue, Ikeja, Lagos',
    jobRole: 'GUARD',
    employmentType: 'CASUAL',
    startDate: '2025-09-01',
    licenceNumber: 'NSCDC-LA-23688',
    licenceExpiry: '2028-09-01',
    site: 'Unassigned',
    employmentStatus: 'ACTIVE',
    appAccount: { status: 'NOT_CREATED', role: 'GUARD', lastSignIn: null },
    monthlyStats: { daysWorked: 4, lateCount: 0, incidentCount: 0 },
    history: [{ id: 'h-samuel-1', time: '2025-09-01T08:00:00Z', event: 'Joined as a reserve guard, not yet deployed.' }],
  },
  {
    id: 'staff-hauwa',
    staffNumber: 'WB-0195',
    firstName: 'Hauwa',
    lastName: 'Garba',
    phone: '+234 810 888 9999',
    email: '',
    address: '11 Bourdillon Road, Ikoyi, Lagos',
    jobRole: 'GUARD',
    employmentType: 'FULL_TIME',
    startDate: '2023-05-02',
    licenceNumber: 'NSCDC-LA-21500',
    licenceExpiry: '2026-05-02',
    site: 'Ikoyi Crescent Residence',
    employmentStatus: 'ACTIVE',
    appAccount: { status: 'ACTIVE', identifier: 'hauwa.garba', role: 'GUARD', lastSignIn: minsAgo(9), registeredPhone: '+234 810 888 9999' },
    monthlyStats: { daysWorked: 20, lateCount: 0, incidentCount: 0 },
    history: [{ id: 'h-hauwa-1', time: '2023-05-02T08:00:00Z', event: 'Joined as a guard at Ikoyi Crescent Residence.' }],
  },
  {
    id: 'staff-grace',
    staffNumber: 'WB-0011',
    firstName: 'Grace',
    lastName: 'Okonkwo',
    phone: '+234 811 999 0000',
    email: 'grace.okonkwo@ikengaguard.ng',
    address: '6 Admiralty Way, Lekki, Lagos',
    jobRole: 'SUPERVISOR',
    employmentType: 'FULL_TIME',
    startDate: '2022-02-14',
    licenceNumber: 'NSCDC-LA-19802',
    licenceExpiry: '2026-02-14',
    site: 'Lekki Phase 1 Gate',
    employmentStatus: 'ACTIVE',
    appAccount: { status: 'ACTIVE', identifier: 'grace.okonkwo', role: 'SUPERVISOR', lastSignIn: minsAgo(2), registeredPhone: '+234 811 999 0000' },
    monthlyStats: { daysWorked: 21, lateCount: 0, incidentCount: 0 },
    history: [
      { id: 'h-grace-1', time: '2022-02-14T08:00:00Z', event: 'Joined as a guard at Lekki Phase 1 Gate.' },
      { id: 'h-grace-2', time: '2023-09-01T08:00:00Z', event: 'Promoted to supervisor.' },
    ],
  },
  {
    id: 'staff-aliyu',
    staffNumber: 'WB-0012',
    firstName: 'Aliyu',
    lastName: 'Bello',
    phone: '+234 812 000 1111',
    email: 'aliyu.bello@ikengaguard.ng',
    address: '4 Wharf Road, Apapa, Lagos',
    jobRole: 'SUPERVISOR',
    employmentType: 'FULL_TIME',
    startDate: '2022-06-20',
    licenceNumber: 'NSCDC-LA-19955',
    licenceExpiry: '2026-06-20',
    site: 'Apapa Warehouse',
    employmentStatus: 'ACTIVE',
    appAccount: { status: 'ACTIVE', identifier: 'aliyu.bello', role: 'SUPERVISOR', lastSignIn: minsAgo(30), registeredPhone: '+234 812 000 1111' },
    monthlyStats: { daysWorked: 21, lateCount: 0, incidentCount: 0 },
    history: [{ id: 'h-aliyu-1', time: '2022-06-20T08:00:00Z', event: 'Joined as a supervisor at Apapa Warehouse.' }],
  },
  {
    id: 'staff-kelechi',
    staffNumber: 'WB-0002',
    firstName: 'Kelechi',
    lastName: 'Obi',
    phone: '+234 813 111 2222',
    email: 'kelechi.obi@ikengaguard.ng',
    address: '48 Adeola Odeku Street, Victoria Island, Lagos',
    jobRole: 'OFFICE',
    employmentType: 'FULL_TIME',
    startDate: '2021-01-05',
    site: 'Head office',
    employmentStatus: 'ACTIVE',
    appAccount: { status: 'ACTIVE', identifier: 'kelechi.obi@ikengaguard.ng', role: 'COMPANY_ADMIN', lastSignIn: minsAgo(20), registeredPhone: '+234 813 111 2222' },
    monthlyStats: { daysWorked: 21, lateCount: 0, incidentCount: 0 },
    history: [{ id: 'h-kelechi-1', time: '2021-01-05T08:00:00Z', event: 'Joined as company admin.' }],
  },
  {
    id: 'staff-funmi',
    staffNumber: 'WB-0003',
    firstName: 'Funmi',
    lastName: 'Bakare',
    phone: '+234 814 222 3333',
    email: 'funmi.bakare@ikengaguard.ng',
    address: '48 Adeola Odeku Street, Victoria Island, Lagos',
    jobRole: 'OFFICE',
    employmentType: 'FULL_TIME',
    startDate: '2021-09-13',
    site: 'Head office',
    employmentStatus: 'ACTIVE',
    appAccount: { status: 'ACTIVE', identifier: 'funmi.bakare@ikengaguard.ng', role: 'OPERATIONS_MANAGER', lastSignIn: minsAgo(6), registeredPhone: '+234 814 222 3333' },
    monthlyStats: { daysWorked: 21, lateCount: 0, incidentCount: 0 },
    history: [{ id: 'h-funmi-1', time: '2021-09-13T08:00:00Z', event: 'Joined as operations manager.' }],
  },
];

export interface CorrectionEntry {
  id: string;
  time: string;
  person: string;
  change: string;
}

export interface AttendanceRecord {
  id: string;
  staffId: string;
  site: string;
  shift: 'Day' | 'Night';
  checkIn: string;
  checkOut: string | null;
  arrivalStatus: 'ON_TIME' | 'LATE' | 'EARLY';
  geofenceResult: 'INSIDE' | 'OUTSIDE' | 'UNKNOWN';
  accuracyMeters: number;
  device: string;
  timeReceived: string;
  corrected: boolean;
  corrections: CorrectionEntry[];
}

export const attendanceRecords: AttendanceRecord[] = [
  {
    id: 'att-1',
    staffId: 'staff-chinedu',
    site: 'Lekki Phase 1 Gate',
    shift: 'Night',
    checkIn: minsAgo(4),
    checkOut: null,
    arrivalStatus: 'ON_TIME',
    geofenceResult: 'INSIDE',
    accuracyMeters: 10,
    device: 'Tecno Spark 10, Android 13',
    timeReceived: minsAgo(4),
    corrected: false,
    corrections: [],
  },
  {
    id: 'att-2',
    staffId: 'staff-chinedu',
    site: 'Lekki Phase 1 Gate',
    shift: 'Night',
    checkIn: minsAgo(1450),
    checkOut: minsAgo(730),
    arrivalStatus: 'ON_TIME',
    geofenceResult: 'INSIDE',
    accuracyMeters: 9,
    device: 'Tecno Spark 10, Android 13',
    timeReceived: minsAgo(1449),
    corrected: false,
    corrections: [],
  },
  {
    id: 'att-3',
    staffId: 'staff-chinedu',
    site: 'Lekki Phase 1 Gate',
    shift: 'Night',
    checkIn: minsAgo(2890),
    checkOut: minsAgo(2170),
    arrivalStatus: 'LATE',
    geofenceResult: 'INSIDE',
    accuracyMeters: 11,
    device: 'Tecno Spark 10, Android 13',
    timeReceived: minsAgo(2889),
    corrected: false,
    corrections: [],
  },
  {
    id: 'att-4',
    staffId: 'staff-musa',
    site: 'Lekki Phase 1 Gate',
    shift: 'Night',
    checkIn: minsAgo(12),
    checkOut: null,
    arrivalStatus: 'LATE',
    geofenceResult: 'INSIDE',
    accuracyMeters: 14,
    device: 'Samsung Galaxy A14, Android 14',
    timeReceived: minsAgo(11),
    corrected: false,
    corrections: [],
  },
  {
    id: 'att-5',
    staffId: 'staff-musa',
    site: 'Lekki Phase 1 Gate',
    shift: 'Night',
    checkIn: minsAgo(1460),
    checkOut: minsAgo(740),
    arrivalStatus: 'LATE',
    geofenceResult: 'INSIDE',
    accuracyMeters: 13,
    device: 'Samsung Galaxy A14, Android 14',
    timeReceived: minsAgo(1458),
    corrected: true,
    corrections: [{ id: 'att-5-c1', time: minsAgo(700), person: 'Funmi Bakare', change: 'Corrected check-in time from 18:52 to 18:58. Reason: clock on the kiosk device was wrong.' }],
  },
  {
    id: 'att-6',
    staffId: 'staff-ibrahim',
    site: 'Apapa Warehouse',
    shift: 'Night',
    checkIn: minsAgo(18),
    checkOut: null,
    arrivalStatus: 'ON_TIME',
    geofenceResult: 'OUTSIDE',
    accuracyMeters: 42,
    device: 'Tecno Spark 10, Android 13',
    timeReceived: minsAgo(17),
    corrected: false,
    corrections: [],
  },
];

export interface DeploymentRecord {
  id: string;
  staffId: string;
  site: string;
  type: 'PERMANENT' | 'TEMPORARY';
  from: string;
  to: string | null;
  status: 'ACTIVE' | 'ENDED' | 'TRANSFERRED';
}

export const deployments: DeploymentRecord[] = [
  { id: 'dep-1', staffId: 'staff-chinedu', site: 'Lekki Phase 1 Gate', type: 'PERMANENT', from: '2024-03-04', to: null, status: 'ACTIVE' },
  { id: 'dep-2', staffId: 'staff-musa', site: 'Lekki Phase 1 Gate', type: 'PERMANENT', from: '2024-06-01', to: null, status: 'ACTIVE' },
  { id: 'dep-3', staffId: 'staff-blessing', site: 'Admiralty Court Estate', type: 'PERMANENT', from: '2023-11-20', to: null, status: 'ACTIVE' },
  { id: 'dep-4', staffId: 'staff-tunde', site: 'Bluewater Towers', type: 'PERMANENT', from: '2025-01-10', to: null, status: 'ACTIVE' },
  { id: 'dep-5', staffId: 'staff-emeka', site: 'Lekki Phase 1 Gate', type: 'TEMPORARY', from: '2026-12-01', to: '2026-12-21', status: 'ACTIVE' },
  { id: 'dep-6', staffId: 'staff-ibrahim', site: 'Apapa Warehouse', type: 'PERMANENT', from: '2024-08-15', to: null, status: 'ACTIVE' },
  { id: 'dep-7', staffId: 'staff-hauwa', site: 'Ikoyi Crescent Residence', type: 'PERMANENT', from: '2023-05-02', to: null, status: 'ACTIVE' },
  { id: 'dep-8', staffId: 'staff-samuel', site: 'Bluewater Towers', type: 'TEMPORARY', from: '2025-09-01', to: '2025-09-30', status: 'ENDED' },
];

export interface ShiftAssignmentDetail {
  staffId: string;
  attendanceStatus: 'CHECKED_IN' | 'ASSIGNED' | 'NO_SHOW' | 'COMPLETED' | 'CANCELLED';
  checkInTime: string | null;
}

export interface ShiftRecord {
  id: string;
  siteId: string;
  date: string;
  startTime: string;
  endTime: string;
  requiredGuards: number;
  status: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  assignedGuards: ShiftAssignmentDetail[];
  patrolPlanNames: string[];
  handoverStatus: 'PENDING' | 'OUTGOING_SUBMITTED' | 'AWAITING_ACKNOWLEDGEMENT' | 'COMPLETED' | 'DISPUTED' | 'ESCALATED' | 'CANCELLED';
}

function mondayOfWeek(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = (day === 0 ? -6 : 1) - day;
  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

function isoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const todayDate = new Date(now);
export const rosterWeekStart = isoDate(mondayOfWeek(todayDate));
const todayDayIndex = Math.round((todayDate.getTime() - mondayOfWeek(todayDate).getTime()) / 86_400_000);

export const shifts: ShiftRecord[] = [
  {
    id: 'shift-lekki-night',
    siteId: 'site-lekki',
    date: isoDate(todayDate),
    startTime: '19:00',
    endTime: '07:00',
    requiredGuards: 2,
    status: 'IN_PROGRESS',
    assignedGuards: [
      { staffId: 'staff-chinedu', attendanceStatus: 'CHECKED_IN', checkInTime: minsAgo(4) },
      { staffId: 'staff-musa', attendanceStatus: 'CHECKED_IN', checkInTime: minsAgo(12) },
    ],
    patrolPlanNames: ['Night perimeter'],
    handoverStatus: 'PENDING',
  },
  {
    id: 'shift-lekki-day',
    siteId: 'site-lekki',
    date: isoDate(todayDate),
    startTime: '07:00',
    endTime: '19:00',
    requiredGuards: 1,
    status: 'COMPLETED',
    assignedGuards: [{ staffId: 'staff-emeka', attendanceStatus: 'COMPLETED', checkInTime: minsAgo(780) }],
    patrolPlanNames: [],
    handoverStatus: 'COMPLETED',
  },
];

interface RosterPattern {
  siteId: string;
  startTime: string;
  endTime: string;
  requiredGuards: number;
  patrolPlanNames: string[];
  assignedByDay: string[][];
}

const rosterPatterns: RosterPattern[] = [
  {
    siteId: 'site-lekki',
    startTime: '19:00',
    endTime: '07:00',
    requiredGuards: 2,
    patrolPlanNames: ['Night perimeter'],
    assignedByDay: [
      ['staff-chinedu', 'staff-musa'],
      ['staff-chinedu', 'staff-musa'],
      ['staff-chinedu'],
      ['staff-chinedu', 'staff-musa'],
      ['staff-chinedu', 'staff-musa'],
      ['staff-chinedu', 'staff-musa'],
      ['staff-chinedu', 'staff-musa'],
    ],
  },
  {
    siteId: 'site-admiralty',
    startTime: '19:00',
    endTime: '07:00',
    requiredGuards: 1,
    patrolPlanNames: [],
    assignedByDay: Array.from({ length: 7 }, () => ['staff-blessing']),
  },
  {
    siteId: 'site-bluewater',
    startTime: '06:00',
    endTime: '18:00',
    requiredGuards: 1,
    patrolPlanNames: [],
    assignedByDay: [[], [], [], [], [], [], ['staff-tunde']],
  },
  {
    siteId: 'site-apapa',
    startTime: '19:00',
    endTime: '07:00',
    requiredGuards: 1,
    patrolPlanNames: [],
    assignedByDay: [['staff-ibrahim'], ['staff-ibrahim'], ['staff-samuel'], ['staff-ibrahim'], ['staff-ibrahim'], ['staff-ibrahim'], ['staff-ibrahim']],
  },
];

export const rosterShifts: ShiftRecord[] = rosterPatterns.flatMap((pattern) =>
  pattern.assignedByDay
    .map((staffIds, dayIndex) => {
      if (pattern.siteId === 'site-lekki' && pattern.startTime === '19:00' && dayIndex === todayDayIndex) return null;
      const date = new Date(mondayOfWeek(todayDate));
      date.setDate(date.getDate() + dayIndex);
      const record: ShiftRecord = {
        id: `roster-${pattern.siteId}-${dayIndex}`,
        siteId: pattern.siteId,
        date: isoDate(date),
        startTime: pattern.startTime,
        endTime: pattern.endTime,
        requiredGuards: pattern.requiredGuards,
        status: dayIndex === todayDayIndex ? 'IN_PROGRESS' : dayIndex < todayDayIndex ? 'COMPLETED' : 'SCHEDULED',
        assignedGuards: staffIds.map((staffId) => ({ staffId, attendanceStatus: 'ASSIGNED' as const, checkInTime: null })),
        patrolPlanNames: pattern.patrolPlanNames,
        handoverStatus: 'PENDING',
      };
      return record;
    })
    .filter((record): record is ShiftRecord => record !== null),
);

shifts.push(...rosterShifts);

export interface RoutineReportSlot {
  id: string;
  site: string;
  staffId: string | null;
  expectedTime: string;
  report: { category: string; note: string; hasPhoto: boolean; submittedAt: string } | null;
}

export const routineReportSlots: RoutineReportSlot[] = [
  { id: 'rr-1', site: 'Lekki Phase 1 Gate', staffId: 'staff-chinedu', expectedTime: minsAgo(35), report: { category: 'Security check', note: 'All gates secure. Generator running normally.', hasPhoto: true, submittedAt: minsAgo(34) } },
  { id: 'rr-2', site: 'Lekki Phase 1 Gate', staffId: 'staff-chinedu', expectedTime: minsAgo(155), report: { category: 'Visitor log', note: 'Two deliveries logged, both expected.', hasPhoto: false, submittedAt: minsAgo(150) } },
  { id: 'rr-3', site: 'Lekki Phase 1 Gate', staffId: 'staff-musa', expectedTime: minsAgo(275), report: null },
  { id: 'rr-4', site: 'Admiralty Court Estate', staffId: 'staff-blessing', expectedTime: minsAgo(60), report: { category: 'Security check', note: 'Perimeter walked, no issues.', hasPhoto: true, submittedAt: minsAgo(58) } },
  { id: 'rr-5', site: 'Admiralty Court Estate', staffId: 'staff-blessing', expectedTime: minsAgo(300), report: null },
  { id: 'rr-6', site: 'Apapa Warehouse', staffId: 'staff-ibrahim', expectedTime: minsAgo(20), report: { category: 'Equipment', note: 'Forklift left running overnight, switched off and reported to supervisor.', hasPhoto: true, submittedAt: minsAgo(15) } },
  { id: 'rr-7', site: 'Apapa Warehouse', staffId: 'staff-ibrahim', expectedTime: minsAgo(140), report: null },
];

export interface PatrolScanRecord {
  checkpointId: string;
  scannedAt: string | null;
  geofenceResult: 'INSIDE' | 'OUTSIDE' | 'UNKNOWN';
  flagged: boolean;
  flagReason?: 'OUT_OF_ORDER' | 'OUTSIDE_WINDOW' | 'OUTSIDE_AREA' | 'MANUAL_CODE_ENTRY';
  accuracyMeters?: number;
  device?: string;
}

export interface PatrolRunRecord {
  id: string;
  siteId: string;
  routeId: string;
  date: string;
  staffId: string;
  windowStart: string;
  windowEnd: string;
  status: 'COMPLETED' | 'INCOMPLETE' | 'MISSED' | 'IN_PROGRESS' | 'PENDING' | 'CANCELLED';
  scans: PatrolScanRecord[];
}

export const patrolRuns: PatrolRunRecord[] = [
  {
    id: 'run-1',
    siteId: 'site-lekki',
    routeId: 'route-night-perimeter',
    date: isoDate(todayDate),
    staffId: 'staff-chinedu',
    windowStart: minsAgo(60),
    windowEnd: minsAgo(-60),
    status: 'IN_PROGRESS',
    scans: [
      { checkpointId: 'cp-lk-01', scannedAt: minsAgo(35), geofenceResult: 'INSIDE', flagged: false },
      { checkpointId: 'cp-lk-02', scannedAt: minsAgo(32), geofenceResult: 'INSIDE', flagged: false },
      { checkpointId: 'cp-lk-04', scannedAt: minsAgo(28), geofenceResult: 'INSIDE', flagged: true, flagReason: 'OUT_OF_ORDER', accuracyMeters: 9, device: 'Tecno Spark 10, Android 13' },
      { checkpointId: 'cp-lk-03', scannedAt: null, geofenceResult: 'UNKNOWN', flagged: false },
      { checkpointId: 'cp-lk-05', scannedAt: null, geofenceResult: 'UNKNOWN', flagged: false },
      { checkpointId: 'cp-lk-06', scannedAt: null, geofenceResult: 'UNKNOWN', flagged: false },
    ],
  },
  {
    id: 'run-2',
    siteId: 'site-lekki',
    routeId: 'route-night-perimeter',
    date: isoDate(new Date(todayDate.getTime() - 86_400_000)),
    staffId: 'staff-musa',
    windowStart: minsAgo(1500),
    windowEnd: minsAgo(1380),
    status: 'COMPLETED',
    scans: [
      { checkpointId: 'cp-lk-01', scannedAt: minsAgo(1470), geofenceResult: 'INSIDE', flagged: false },
      { checkpointId: 'cp-lk-02', scannedAt: minsAgo(1465), geofenceResult: 'INSIDE', flagged: false },
      { checkpointId: 'cp-lk-03', scannedAt: minsAgo(1460), geofenceResult: 'INSIDE', flagged: false },
      { checkpointId: 'cp-lk-04', scannedAt: minsAgo(1455), geofenceResult: 'OUTSIDE', flagged: true, flagReason: 'OUTSIDE_AREA', accuracyMeters: 38, device: 'Samsung Galaxy A14, Android 14' },
      { checkpointId: 'cp-lk-05', scannedAt: minsAgo(1450), geofenceResult: 'INSIDE', flagged: false },
      { checkpointId: 'cp-lk-06', scannedAt: minsAgo(1445), geofenceResult: 'INSIDE', flagged: false },
    ],
  },
  {
    id: 'run-3',
    siteId: 'site-lekki',
    routeId: 'route-night-perimeter',
    date: isoDate(new Date(todayDate.getTime() - 2 * 86_400_000)),
    staffId: 'staff-chinedu',
    windowStart: minsAgo(2940),
    windowEnd: minsAgo(2820),
    status: 'INCOMPLETE',
    scans: [
      { checkpointId: 'cp-lk-01', scannedAt: minsAgo(2900), geofenceResult: 'INSIDE', flagged: false },
      { checkpointId: 'cp-lk-02', scannedAt: minsAgo(2895), geofenceResult: 'INSIDE', flagged: false },
      { checkpointId: 'cp-lk-03', scannedAt: minsAgo(2800), geofenceResult: 'INSIDE', flagged: true, flagReason: 'OUTSIDE_WINDOW', accuracyMeters: 11, device: 'Tecno Spark 10, Android 13' },
      { checkpointId: 'cp-lk-04', scannedAt: null, geofenceResult: 'UNKNOWN', flagged: false },
      { checkpointId: 'cp-lk-05', scannedAt: null, geofenceResult: 'UNKNOWN', flagged: false },
      { checkpointId: 'cp-lk-06', scannedAt: minsAgo(2780), geofenceResult: 'INSIDE', flagged: true, flagReason: 'MANUAL_CODE_ENTRY', accuracyMeters: 10, device: 'Tecno Spark 10, Android 13' },
    ],
  },
];

export type InspectionQuestionType = 'YES_NO' | 'PASS_FAIL_NA' | 'RATING_1_5' | 'NUMBER' | 'TEXT' | 'PHOTO';

export interface InspectionQuestion {
  id: string;
  text: string;
  type: InspectionQuestionType;
  required: boolean;
  failCreatesFinding: boolean;
}

export interface InspectionTemplateRecord {
  id: string;
  name: string;
  version: number;
  questions: InspectionQuestion[];
  scheduleCount: number;
}

export const inspectionTemplates: InspectionTemplateRecord[] = [
  {
    id: 'tpl-site-security',
    name: 'Site security check',
    version: 2,
    scheduleCount: 2,
    questions: [
      { id: 'q-1', text: 'Is the perimeter fence intact?', type: 'YES_NO', required: true, failCreatesFinding: true },
      { id: 'q-2', text: 'Gatehouse condition', type: 'PASS_FAIL_NA', required: true, failCreatesFinding: true },
      { id: 'q-3', text: 'Rate the guard’s uniform and presentation', type: 'RATING_1_5', required: true, failCreatesFinding: false },
      { id: 'q-4', text: 'Number of visitor log entries today', type: 'NUMBER', required: false, failCreatesFinding: false },
      { id: 'q-5', text: 'Photo of the checkpoint log book', type: 'PHOTO', required: true, failCreatesFinding: false },
      { id: 'q-6', text: 'Any other observations', type: 'TEXT', required: false, failCreatesFinding: false },
    ],
  },
  {
    id: 'tpl-fire-safety',
    name: 'Fire safety walk-through',
    version: 1,
    scheduleCount: 1,
    questions: [
      { id: 'q-7', text: 'Are fire extinguishers in place and charged?', type: 'YES_NO', required: true, failCreatesFinding: true },
      { id: 'q-8', text: 'Fire exits clear of obstruction', type: 'PASS_FAIL_NA', required: true, failCreatesFinding: true },
      { id: 'q-9', text: 'Photo of the fire register', type: 'PHOTO', required: false, failCreatesFinding: false },
    ],
  },
];

export interface InspectionScheduleRecord {
  id: string;
  templateId: string;
  siteId: string;
  inspectorStaffId: string;
  frequency: 'WEEKLY' | 'MONTHLY' | 'CUSTOM';
  startDate: string;
  dueTime: string;
  nextDue: string;
  status: 'SCHEDULED' | 'OVERDUE' | 'MISSED' | 'CANCELLED' | 'COMPLETED';
}

export const inspectionSchedules: InspectionScheduleRecord[] = [
  { id: 'sched-1', templateId: 'tpl-site-security', siteId: 'site-lekki', inspectorStaffId: 'staff-grace', frequency: 'WEEKLY', startDate: '2026-01-05', dueTime: '10:00', nextDue: isoDate(new Date(todayDate.getTime() + 2 * 86_400_000)), status: 'SCHEDULED' },
  { id: 'sched-2', templateId: 'tpl-site-security', siteId: 'site-apapa', inspectorStaffId: 'staff-aliyu', frequency: 'MONTHLY', startDate: '2026-01-10', dueTime: '09:00', nextDue: isoDate(new Date(todayDate.getTime() - 86_400_000)), status: 'OVERDUE' },
  { id: 'sched-3', templateId: 'tpl-fire-safety', siteId: 'site-lekki', inspectorStaffId: 'staff-grace', frequency: 'CUSTOM', startDate: '2026-02-01', dueTime: '14:00', nextDue: isoDate(new Date(todayDate.getTime() + 10 * 86_400_000)), status: 'SCHEDULED' },
];

export interface InspectionFinding {
  id: string;
  questionText: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  note: string;
}

export interface InspectionAnswer {
  questionId: string;
  questionText: string;
  type: InspectionQuestionType;
  value: string;
}

export interface InspectionPhoto {
  id: string;
  time: string;
  who: string;
}

export interface InspectionReview {
  outcome: 'ACKNOWLEDGED' | 'FOLLOW_UP_REQUIRED';
  note: string;
  followUpDue?: string;
}

export interface InspectionRecord {
  id: string;
  scheduleId: string | null;
  templateId: string;
  siteId: string;
  inspectorStaffId: string;
  date: string;
  score: number;
  answers: InspectionAnswer[];
  findings: InspectionFinding[];
  photos: InspectionPhoto[];
  status: 'SUBMITTED' | 'IN_PROGRESS' | 'REVIEWED';
  review: InspectionReview | null;
}

export const inspectionRecords: InspectionRecord[] = [
  {
    id: 'insp-1',
    scheduleId: 'sched-1',
    templateId: 'tpl-site-security',
    siteId: 'site-lekki',
    inspectorStaffId: 'staff-grace',
    date: minsAgo(2000),
    score: 83,
    answers: [
      { questionId: 'q-1', questionText: 'Is the perimeter fence intact?', type: 'YES_NO', value: 'Yes' },
      { questionId: 'q-2', questionText: 'Gatehouse condition', type: 'PASS_FAIL_NA', value: 'Fail' },
      { questionId: 'q-3', questionText: 'Rate the guard’s uniform and presentation', type: 'RATING_1_5', value: '4' },
      { questionId: 'q-5', questionText: 'Photo of the checkpoint log book', type: 'PHOTO', value: 'Attached' },
    ],
    findings: [{ id: 'find-1', questionText: 'Gatehouse condition', severity: 'MEDIUM', note: 'Gatehouse door lock is loose and needs tightening.' }],
    photos: [{ id: 'insp-1-p1', time: minsAgo(2000), who: 'Grace Okonkwo' }],
    status: 'REVIEWED',
    review: { outcome: 'FOLLOW_UP_REQUIRED', note: 'Facilities to fix the gatehouse lock.', followUpDue: isoDate(new Date(todayDate.getTime() + 5 * 86_400_000)) },
  },
  {
    id: 'insp-2',
    scheduleId: null,
    templateId: 'tpl-site-security',
    siteId: 'site-apapa',
    inspectorStaffId: 'staff-aliyu',
    date: minsAgo(400),
    score: 100,
    answers: [
      { questionId: 'q-1', questionText: 'Is the perimeter fence intact?', type: 'YES_NO', value: 'Yes' },
      { questionId: 'q-2', questionText: 'Gatehouse condition', type: 'PASS_FAIL_NA', value: 'Pass' },
    ],
    findings: [],
    photos: [],
    status: 'SUBMITTED',
    review: null,
  },
];

export interface HandoverItem {
  id: string;
  label: string;
  missing: boolean;
}

export interface HandoverReviewEntry {
  id: string;
  time: string;
  person: string;
  change: string;
}

export interface HandoverRecord {
  id: string;
  date: string;
  siteId: string;
  outgoingStaffId: string;
  incomingStaffId: string;
  status: 'PENDING' | 'OUTGOING_SUBMITTED' | 'AWAITING_ACKNOWLEDGEMENT' | 'COMPLETED' | 'DISPUTED' | 'ESCALATED' | 'CANCELLED';
  securityStatus: 'SECURE' | 'CONCERNS' | 'BREACHED';
  reviewed: boolean;
  outgoingNotes: string;
  items: HandoverItem[];
  outgoingPhotos: InspectionPhoto[];
  incomingResponse: 'ACCEPTED' | 'ISSUES' | null;
  incomingText: string;
  incomingTime: string | null;
  escalationInfo: string | null;
  reviewHistory: HandoverReviewEntry[];
}

export const handovers: HandoverRecord[] = [
  {
    id: 'ho-1',
    date: isoDate(todayDate),
    siteId: 'site-lekki',
    outgoingStaffId: 'staff-emeka',
    incomingStaffId: 'staff-chinedu',
    status: 'COMPLETED',
    securityStatus: 'SECURE',
    reviewed: true,
    outgoingNotes: 'Quiet day shift. Two deliveries logged, both expected. Generator fuel topped up.',
    items: [
      { id: 'it-1', label: 'Gate keys', missing: false },
      { id: 'it-2', label: 'Patrol tablet', missing: false },
      { id: 'it-3', label: 'Visitor log book', missing: false },
    ],
    outgoingPhotos: [{ id: 'ho-1-p1', time: minsAgo(790), who: 'Emeka Nwosu' }],
    incomingResponse: 'ACCEPTED',
    incomingText: 'All items received, nothing outstanding.',
    incomingTime: minsAgo(785),
    escalationInfo: null,
    reviewHistory: [{ id: 'ho-1-h1', time: minsAgo(780), person: 'Funmi Bakare', change: 'Reviewed and closed.' }],
  },
  {
    id: 'ho-2',
    date: isoDate(new Date(todayDate.getTime() - 86_400_000)),
    siteId: 'site-bluewater',
    outgoingStaffId: 'staff-tunde',
    incomingStaffId: 'staff-samuel',
    status: 'ESCALATED',
    securityStatus: 'BREACHED',
    reviewed: false,
    outgoingNotes: 'Diesel missing from the generator tank, padlock cut. Reported as incident INC-2026-0409.',
    items: [
      { id: 'it-4', label: 'Gate keys', missing: false },
      { id: 'it-5', label: 'Generator room key', missing: true },
    ],
    outgoingPhotos: [{ id: 'ho-2-p1', time: minsAgo(4400), who: 'Tunde Adeyemi' }],
    incomingResponse: null,
    incomingText: '',
    incomingTime: null,
    escalationInfo: 'Relief not here · escalated 06:20',
    reviewHistory: [{ id: 'ho-2-h1', time: minsAgo(4200), person: 'System', change: 'Escalated: no incoming guard confirmed within the grace period.' }],
  },
];

export const dashboardKpis = {
  attendanceRate: { value: 96.4, changePts: 1.2, good: true },
  punctuality: { value: 91, changePts: -1.5, good: false },
  patrolCompliance: { value: 88, changePts: 3, good: true },
  inspectionsOnTime: { value: 75, changePts: -4, good: false },
  incidentsCount: { value: 14, changePts: 2, good: false },
};

export const attendanceRateByWeek = [
  { label: 'W41', value: 93 },
  { label: 'W42', value: 94.5 },
  { label: 'W43', value: 92 },
  { label: 'W44', value: 95 },
  { label: 'W45', value: 96 },
  { label: 'W46', value: 95.5 },
  { label: 'W47', value: 96.4 },
];

export const patrolComplianceBySite = [
  { label: 'Lekki Phase 1 Gate', value: 94 },
  { label: 'Admiralty Court Estate', value: 97 },
  { label: 'Bluewater Towers', value: 61 },
  { label: 'Apapa Warehouse', value: 89 },
  { label: 'Ikoyi Crescent Residence', value: 100 },
];

export const incidentsByCategory = [
  { label: 'Theft', value: 4 },
  { label: 'Suspicious activity', value: 5 },
  { label: 'Trespassing', value: 2 },
  { label: 'Access breach', value: 2 },
  { label: 'Other', value: 1 },
];

export const lateCheckInsByDayOfWeek = [
  { label: 'Mon', value: 3 },
  { label: 'Tue', value: 1 },
  { label: 'Wed', value: 4 },
  { label: 'Thu', value: 2 },
  { label: 'Fri', value: 5 },
  { label: 'Sat', value: 2 },
  { label: 'Sun', value: 1 },
];

export type ReportType = 'ATTENDANCE' | 'PATROL_COMPLIANCE' | 'INSPECTIONS' | 'HANDOVERS' | 'INCIDENTS' | 'ROUTINE_ACTIVITY' | 'ALERTS';

export const reportTypes: { id: ReportType; label: string }[] = [
  { id: 'ATTENDANCE', label: 'Attendance' },
  { id: 'PATROL_COMPLIANCE', label: 'Patrol compliance' },
  { id: 'INSPECTIONS', label: 'Inspections' },
  { id: 'HANDOVERS', label: 'Handovers' },
  { id: 'INCIDENTS', label: 'Incidents' },
  { id: 'ROUTINE_ACTIVITY', label: 'Routine activity' },
  { id: 'ALERTS', label: 'Alerts' },
];

export interface ExportJob {
  id: string;
  reportType: ReportType;
  format: 'PDF' | 'SPREADSHEET';
  status: 'GENERATING' | 'READY' | 'FAILED';
  progress: number;
  createdAt: string;
  createdBy: string;
}

export const exportJobs: ExportJob[] = [
  { id: 'exp-1', reportType: 'ATTENDANCE', format: 'PDF', status: 'READY', progress: 100, createdAt: minsAgo(2900), createdBy: 'Funmi Bakare' },
  { id: 'exp-2', reportType: 'INCIDENTS', format: 'SPREADSHEET', status: 'READY', progress: 100, createdAt: minsAgo(9500), createdBy: 'Funmi Bakare' },
  { id: 'exp-3', reportType: 'PATROL_COMPLIANCE', format: 'PDF', status: 'FAILED', progress: 0, createdAt: minsAgo(60), createdBy: 'Kelechi Obi' },
];

export interface AuditLogEntry {
  id: string;
  time: string;
  person: string;
  action: string;
  recordType: string;
  recordLabel: string;
  recordPath?: string;
  before: Record<string, string>;
  after: Record<string, string>;
}

export const auditLog: AuditLogEntry[] = [
  {
    id: 'audit-1',
    time: minsAgo(700),
    person: 'Funmi Bakare',
    action: 'Corrected attendance',
    recordType: 'Attendance',
    recordLabel: 'Musa Abdullahi · Lekki Phase 1 Gate',
    recordPath: '/employees/staff-musa?tab=attendance',
    before: { 'Check-in time': '18:52' },
    after: { 'Check-in time': '18:58' },
  },
  {
    id: 'audit-2',
    time: minsAgo(50_000),
    person: 'Kelechi Obi',
    action: 'Changed late grace',
    recordType: 'Company settings',
    recordLabel: 'Attendance rules',
    recordPath: '/settings/company',
    before: { 'Late grace': '10 min' },
    after: { 'Late grace': '15 min' },
  },
  {
    id: 'audit-3',
    time: minsAgo(90_000),
    person: 'Kelechi Obi',
    action: 'Deactivated employee',
    recordType: 'Employee',
    recordLabel: 'Samuel Ojo · WB-0190',
    recordPath: '/employees/staff-samuel',
    before: { Status: 'Active' },
    after: { Status: 'Inactive' },
  },
];

