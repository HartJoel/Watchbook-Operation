export type Tone = 'ok' | 'warn' | 'critical' | 'active' | 'neutral' | 'pendingSync';

export type StatusEnumName =
  | 'ShiftAssignmentStatus'
  | 'ShiftStatus'
  | 'ArrivalStatus'
  | 'GeofenceResult'
  | 'PatrolRunStatus'
  | 'ScheduledInspectionStatus'
  | 'InspectionStatus'
  | 'HandoverStatus'
  | 'SecurityStatus'
  | 'Severity'
  | 'IncidentStatus'
  | 'AlertStatus'
  | 'CompanyStatus'
  | 'SiteStatus'
  | 'ClientStatus'
  | 'PortalUserStatus'
  | 'CheckpointStatus'
  | 'PatrolRouteStatus'
  | 'AppAccountStatus'
  | 'EmploymentStatus'
  | 'DeploymentStatus';

type ToneBuckets = Partial<Record<Tone, readonly string[]>>;

/** Enum value -> tone, one table per enum, shared by every app. */
const STATUS_MAPS: Record<StatusEnumName, ToneBuckets> = {
  ShiftAssignmentStatus: {
    ok: ['COMPLETED'],
    critical: ['NO_SHOW'],
    active: ['CHECKED_IN'],
    neutral: ['ASSIGNED', 'CANCELLED', 'REPLACED'],
  },
  ShiftStatus: {
    ok: ['COMPLETED'],
    active: ['IN_PROGRESS'],
    neutral: ['SCHEDULED', 'CANCELLED'],
  },
  ArrivalStatus: {
    ok: ['ON_TIME'],
    warn: ['LATE', 'EARLY'],
  },
  GeofenceResult: {
    ok: ['INSIDE'],
    warn: ['UNKNOWN'],
    critical: ['OUTSIDE'],
  },
  PatrolRunStatus: {
    ok: ['COMPLETED'],
    warn: ['INCOMPLETE'],
    critical: ['MISSED'],
    active: ['IN_PROGRESS'],
    neutral: ['PENDING', 'CANCELLED'],
  },
  ScheduledInspectionStatus: {
    ok: ['COMPLETED'],
    critical: ['OVERDUE', 'MISSED'],
    neutral: ['SCHEDULED', 'CANCELLED'],
  },
  InspectionStatus: {
    ok: ['REVIEWED'],
    active: ['IN_PROGRESS'],
    neutral: ['SUBMITTED'],
  },
  HandoverStatus: {
    ok: ['COMPLETED'],
    warn: ['DISPUTED'],
    critical: ['ESCALATED'],
    active: ['OUTGOING_SUBMITTED', 'AWAITING_ACKNOWLEDGEMENT'],
    neutral: ['PENDING', 'CANCELLED'],
  },
  SecurityStatus: {
    ok: ['SECURE'],
    warn: ['CONCERNS'],
    critical: ['BREACHED'],
  },
  Severity: {
    warn: ['MEDIUM'],
    critical: ['HIGH', 'CRITICAL'],
    neutral: ['LOW'],
  },
  IncidentStatus: {
    ok: ['RESOLVED'],
    warn: ['ACTION_REQUIRED'],
    active: ['ACKNOWLEDGED', 'UNDER_INVESTIGATION'],
    neutral: ['SUBMITTED', 'CLOSED'],
  },
  AlertStatus: {
    ok: ['RESOLVED', 'AUTO_RESOLVED'],
    warn: ['ACKNOWLEDGED'],
    critical: ['OPEN'],
  },
  CompanyStatus: {
    ok: ['ACTIVE'],
    critical: ['SUSPENDED'],
    active: ['TRIAL'],
    neutral: ['CLOSED'],
  },
  SiteStatus: {
    ok: ['ACTIVE'],
    neutral: ['INACTIVE'],
  },
  ClientStatus: {
    ok: ['ACTIVE'],
    neutral: ['INACTIVE'],
  },
  PortalUserStatus: {
    ok: ['ACTIVE'],
    neutral: ['REVOKED'],
  },
  CheckpointStatus: {
    ok: ['ACTIVE'],
    neutral: ['INACTIVE'],
  },
  PatrolRouteStatus: {
    ok: ['ACTIVE'],
    neutral: ['DRAFT', 'RETIRED'],
  },
  AppAccountStatus: {
    ok: ['ACTIVE'],
    warn: ['LOCKED'],
    neutral: ['NOT_CREATED'],
  },
  EmploymentStatus: {
    ok: ['ACTIVE'],
    neutral: ['INACTIVE'],
  },
  DeploymentStatus: {
    ok: ['ACTIVE'],
    neutral: ['ENDED', 'TRANSFERRED'],
  },
};

export function toneForStatus(enumName: StatusEnumName, value: string): Tone {
  const buckets = STATUS_MAPS[enumName];
  for (const tone of Object.keys(buckets) as Tone[]) {
    if (buckets[tone]?.includes(value)) return tone;
  }
  return 'neutral';
}

/** Enum values reach people as plain words: NO_SHOW -> "No show". */
export function labelForStatus(value: string): string {
  const words = value.toLowerCase().split('_');
  words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1);
  return words.join(' ');
}
