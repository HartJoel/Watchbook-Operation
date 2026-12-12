import { X } from 'lucide-react';
import { cn } from '../../lib/cn';
import { toIsoDate } from '../../lib/calendar';
import { formatTime } from '../../lib/format';
import type { ShiftRecord, SiteRecord } from '../../lib/mock-data';

const dayLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export interface RosterGridProps {
  weekDates: Date[];
  activeSites: SiteRecord[];
  shiftsBySiteAndDate: Map<string, ShiftRecord[]>;
  clashesByShiftId: Record<string, string[]>;
  guardNameFor: (id: string) => string;
  onDropGuard: (shiftId: string, guardId: string) => void;
  onRemoveGuard: (shiftId: string, guardId: string) => void;
  onOpenShift: (shift: ShiftRecord) => void;
}

function ShiftBlock({
  shift,
  clashes,
  guardNameFor,
  onDropGuard,
  onRemoveGuard,
  onOpenShift,
}: {
  shift: ShiftRecord;
  clashes: string[];
  guardNameFor: (id: string) => string;
  onDropGuard: (guardId: string) => void;
  onRemoveGuard: (guardId: string) => void;
  onOpenShift: () => void;
}) {
  const filled = shift.assignedGuards.length;
  const short = filled < shift.requiredGuards;

  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        const guardId = e.dataTransfer.getData('text/guard-id');
        if (guardId) onDropGuard(guardId);
      }}
      onClick={onOpenShift}
      className="mb-1.5 flex cursor-pointer flex-col gap-1 rounded-card border border-border bg-surface p-2 text-left hover:bg-surface-sunken"
    >
      <p className="font-mono text-caption text-text-tertiary">
        {formatTime(`${shift.date}T${shift.startTime}:00`)}–{formatTime(`${shift.date}T${shift.endTime}:00`)}
      </p>
      <p className={cn('text-caption font-medium', short ? 'text-tone-critical-fg' : 'text-tone-ok-fg')}>
        {filled} of {shift.requiredGuards}
        {short && ' · Short'}
      </p>
      {shift.assignedGuards.length > 0 && (
        <ul className="flex flex-col gap-0.5">
          {shift.assignedGuards.map((g) => (
            <li key={g.staffId} className="flex items-center justify-between gap-1 text-caption text-text">
              <span>{guardNameFor(g.staffId)}</span>
              <button
                type="button"
                aria-label={`Remove ${guardNameFor(g.staffId)}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onRemoveGuard(g.staffId);
                }}
                className="text-text-tertiary hover:text-tone-critical-fg"
              >
                <X size={11} />
              </button>
            </li>
          ))}
        </ul>
      )}
      {clashes.map((message, i) => (
        <p key={i} className="text-caption font-medium text-tone-critical-fg">
          Clash: {message}
        </p>
      ))}
    </div>
  );
}

export function RosterGrid({ weekDates, activeSites, shiftsBySiteAndDate, clashesByShiftId, guardNameFor, onDropGuard, onRemoveGuard, onOpenShift }: RosterGridProps) {
  return (
    <div className="overflow-x-auto rounded-card border border-border bg-surface">
      <table className="w-full border-collapse text-left">
        <thead className="bg-surface-sunken text-label font-medium text-text-secondary">
          <tr>
            <th className="w-44 px-3 py-2">Site</th>
            {weekDates.map((date, i) => (
              <th key={date.toISOString()} className="px-2 py-2 font-mono">
                {dayLabels[i]} <span className="text-text-tertiary">{date.getDate()}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {activeSites.map((site) => (
            <tr key={site.id} className="border-t border-border align-top">
              <td className="px-3 py-2 text-body-sm font-medium text-text">{site.name}</td>
              {weekDates.map((date) => {
                const key = `${site.id}_${toIsoDate(date)}`;
                const dayShifts = shiftsBySiteAndDate.get(key) ?? [];
                return (
                  <td key={key} className="min-w-[150px] px-1.5 py-1.5">
                    {dayShifts.map((shift) => (
                      <ShiftBlock
                        key={shift.id}
                        shift={shift}
                        clashes={clashesByShiftId[shift.id] ?? []}
                        guardNameFor={guardNameFor}
                        onDropGuard={(guardId) => onDropGuard(shift.id, guardId)}
                        onRemoveGuard={(guardId) => onRemoveGuard(shift.id, guardId)}
                        onOpenShift={() => onOpenShift(shift)}
                      />
                    ))}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
