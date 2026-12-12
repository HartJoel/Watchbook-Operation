import { ArrowDown, ArrowUp } from 'lucide-react';
import { cn } from '../lib/cn';

export interface KpiChange {
  value: string;
  direction: 'up' | 'down';
  good: boolean;
}

export interface KpiTileProps {
  label: string;
  value: string;
  change?: KpiChange;
  tone?: 'neutral' | 'warn' | 'critical';
}

export function KpiTile({ label, value, change, tone = 'neutral' }: KpiTileProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-1.5 rounded-card border bg-surface px-4 py-3.5',
        tone === 'warn' && 'border-tone-warn-fg/40',
        tone === 'critical' && 'border-tone-critical-fg/40',
        tone === 'neutral' && 'border-border',
      )}
    >
      <p className="text-label font-medium text-text-secondary">{label}</p>
      <p className="font-mono text-display font-semibold text-text">{value}</p>
      {change && (
        <p className={cn('flex items-center gap-1 text-body-sm font-medium', change.good ? 'text-tone-ok-fg' : 'text-tone-critical-fg')}>
          {change.direction === 'up' ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
          {change.value}
          <span className="font-normal text-text-tertiary">vs last period</span>
        </p>
      )}
    </div>
  );
}
