import { cn } from '../lib/cn';

export type Severity = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

const labels: Record<Severity, string> = {
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
  CRITICAL: 'Critical',
};

const classes: Record<Severity, string> = {
  LOW: 'bg-tone-neutral-tint text-tone-neutral-fg',
  MEDIUM: 'bg-tone-warn-tint text-tone-warn-fg',
  HIGH: 'bg-tone-critical-tint text-tone-critical-fg',
  CRITICAL: 'bg-tone-critical-solid text-tone-critical-solid-text',
};

export interface SeverityBadgeProps {
  value: Severity;
  className?: string;
}

/** Critical gets a solid fill so it stays distinguishable from High. */
export function SeverityBadge({ value, className }: SeverityBadgeProps) {
  return (
    <span className={cn('inline-flex items-center rounded-badge px-2 py-0.5 text-label font-medium', classes[value], className)}>
      {labels[value]}
    </span>
  );
}
