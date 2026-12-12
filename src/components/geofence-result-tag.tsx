import { CircleCheck, CircleHelp, OctagonAlert } from 'lucide-react';
import { cn } from '../lib/cn';

export type GeofenceResult = 'INSIDE' | 'OUTSIDE' | 'UNKNOWN';

const config: Record<GeofenceResult, { label: string; icon: typeof CircleCheck; classes: string }> = {
  INSIDE: { label: 'Inside site area', icon: CircleCheck, classes: 'bg-tone-ok-tint text-tone-ok-fg' },
  OUTSIDE: { label: 'Outside site area', icon: OctagonAlert, classes: 'bg-tone-critical-tint text-tone-critical-fg' },
  UNKNOWN: { label: 'Location unknown', icon: CircleHelp, classes: 'bg-tone-warn-tint text-tone-warn-fg' },
};

export interface GeofenceResultTagProps {
  value: GeofenceResult;
  accuracyMeters?: number;
  className?: string;
}

export function GeofenceResultTag({ value, accuracyMeters, className }: GeofenceResultTagProps) {
  const { label, icon: Icon, classes } = config[value];
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-badge px-2 py-0.5 text-label font-medium', classes, className)}>
      <Icon size={14} aria-hidden="true" />
      {label}
      {accuracyMeters !== undefined && <span className="font-mono font-normal text-caption">± {accuracyMeters} m</span>}
    </span>
  );
}
