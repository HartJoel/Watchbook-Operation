import { formatDateTime } from '../lib/format';

export interface TimelineEntry {
  id: string;
  time: string;
  person: string;
  change: string;
  internal?: boolean;
}

export interface TimelineProps {
  entries: TimelineEntry[];
}

/** Vertical history: incident events, handover history, attendance corrections, audit entries. Corrections append, never overwrite. */
export function Timeline({ entries }: TimelineProps) {
  if (entries.length === 0) {
    return <p className="text-body-sm text-text-tertiary">No activity yet.</p>;
  }

  return (
    <ol className="relative flex flex-col gap-5 border-l border-border pl-5">
      {entries.map((entry) => (
        <li key={entry.id} className="relative">
          <span className="absolute -left-[25px] top-1 h-2.5 w-2.5 rounded-full border-2 border-surface bg-border-strong" aria-hidden="true" />
          <div className="flex items-center gap-2 text-caption text-text-tertiary">
            <span className="font-mono">{formatDateTime(entry.time)}</span>
            <span>&middot;</span>
            <span>{entry.person}</span>
            {entry.internal && <span className="rounded-badge bg-tone-neutral-tint px-1.5 py-0.5 font-medium text-tone-neutral-fg">Internal</span>}
          </div>
          <p className="mt-0.5 text-body-sm text-text">{entry.change}</p>
        </li>
      ))}
    </ol>
  );
}
