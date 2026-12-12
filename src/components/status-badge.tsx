import { CircleCheck, CircleDashed, CircleDot, ClockAlert, CloudUpload, OctagonAlert } from 'lucide-react';
import { cn } from '../lib/cn';
import { labelForStatus, toneForStatus, type StatusEnumName, type Tone } from '../lib/status-map';

const toneIcon: Record<Tone, typeof CircleCheck> = {
  ok: CircleCheck,
  warn: ClockAlert,
  critical: OctagonAlert,
  active: CircleDot,
  neutral: CircleDashed,
  pendingSync: CloudUpload,
};

const toneClasses: Record<Tone, string> = {
  ok: 'bg-tone-ok-tint text-tone-ok-fg',
  warn: 'bg-tone-warn-tint text-tone-warn-fg',
  critical: 'bg-tone-critical-tint text-tone-critical-fg',
  active: 'bg-tone-active-tint text-tone-active-fg',
  neutral: 'bg-tone-neutral-tint text-tone-neutral-fg',
  pendingSync: 'bg-tone-pending-sync-tint text-tone-pending-sync-fg',
};

export interface StatusBadgeProps {
  enumName: StatusEnumName;
  value: string;
  className?: string;
}

/** Colour + icon + word for an enum value, from the shared status map. Never colour alone. */
export function StatusBadge({ enumName, value, className }: StatusBadgeProps) {
  const tone = toneForStatus(enumName, value);
  const Icon = toneIcon[tone];
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-badge px-2 py-0.5 text-label font-medium', toneClasses[tone], className)}>
      <Icon size={14} aria-hidden="true" />
      {labelForStatus(value)}
    </span>
  );
}
