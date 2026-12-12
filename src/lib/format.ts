const WAT_TIME_ZONE = 'Africa/Lagos';

const timeFormatter = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
  timeZone: WAT_TIME_ZONE,
});

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  timeZone: WAT_TIME_ZONE,
});

const dayFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: WAT_TIME_ZONE,
});

function isToday(date: Date): boolean {
  const now = new Date();
  const todayKey = dayFormatter.format(now);
  return dayFormatter.format(date) === todayKey;
}

/** 24h WAT, e.g. "18:00". */
export function formatTime(value: Date | string): string {
  const date = typeof value === 'string' ? new Date(value) : value;
  return timeFormatter.format(date);
}

/** "18:00" today, or "Tue 1 Dec, 06:00" when not today. */
export function formatDateTime(value: Date | string): string {
  const date = typeof value === 'string' ? new Date(value) : value;
  if (isToday(date)) return formatTime(date);
  return `${dateFormatter.format(date)}, ${formatTime(date)}`;
}

/** "Tue 1 Dec" */
export function formatDate(value: Date | string): string {
  const date = typeof value === 'string' ? new Date(value) : value;
  return dateFormatter.format(date);
}

/** "1 Dec 2026" */
export function formatDayLong(value: Date | string): string {
  const date = typeof value === 'string' ? new Date(value) : value;
  return dayFormatter.format(date);
}

export function formatNaira(amount: number): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-NG').format(value);
}

/** "12 minutes late", "on time", "3 minutes early" */
export function formatMinutesDelta(minutes: number): string {
  if (minutes === 0) return 'on time';
  if (minutes > 0) return `${minutes} minute${minutes === 1 ? '' : 's'} late`;
  const early = Math.abs(minutes);
  return `${early} minute${early === 1 ? '' : 's'} early`;
}

/** "Updated 21:40" */
export function formatUpdatedAt(value: Date | string): string {
  return `Updated ${formatTime(value)}`;
}
