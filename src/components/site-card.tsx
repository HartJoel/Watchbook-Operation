import { TriangleAlert, Users } from 'lucide-react';
import { cn } from '../lib/cn';

export interface SiteCardProps {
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
  onClick?: () => void;
}

function Stat({ label, value, tone }: { label: string; value: string; tone?: 'warn' | 'critical' }) {
  return (
    <div>
      <p className="text-caption text-text-tertiary">{label}</p>
      <p className={cn('font-mono text-body-sm font-semibold', tone === 'warn' && 'text-tone-warn-fg', tone === 'critical' && 'text-tone-critical-fg', !tone && 'text-text')}>{value}</p>
    </div>
  );
}

/** Live-board card. A red outline appears only when the site has a critical issue. */
export function SiteCard({ name, client, guardsOnDuty, guardsRequired, late, missing, patrolDone, patrolTotal, openIncidents, critical, onClick }: SiteCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex w-full flex-col gap-3 rounded-card border bg-surface p-4 text-left transition-colors hover:bg-surface-sunken',
        critical ? 'border-tone-critical-fg' : 'border-border',
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-body font-semibold text-text">{name}</p>
          <p className="text-body-sm text-text-secondary">{client}</p>
        </div>
        {critical && <TriangleAlert size={18} className="shrink-0 text-tone-critical-fg" aria-hidden="true" />}
      </div>

      <div className="grid grid-cols-4 gap-3">
        <Stat label="On duty" value={`${guardsOnDuty} / ${guardsRequired}`} tone={guardsOnDuty < guardsRequired ? 'warn' : undefined} />
        <Stat label="Late" value={String(late)} tone={late > 0 ? 'warn' : undefined} />
        <Stat label="Missing" value={String(missing)} tone={missing > 0 ? 'critical' : undefined} />
        <Stat label="Incidents" value={String(openIncidents)} tone={openIncidents > 0 ? 'critical' : undefined} />
      </div>

      <div className="flex items-center gap-2 text-caption text-text-tertiary">
        <Users size={13} aria-hidden="true" />
        <span className="font-mono">
          Patrol {patrolDone} of {patrolTotal}
        </span>
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-sunken">
          <div className="h-full bg-tone-active-fg" style={{ width: `${patrolTotal > 0 ? (patrolDone / patrolTotal) * 100 : 0}%` }} />
        </div>
      </div>
    </button>
  );
}
