import { Link } from 'react-router-dom';
import { DetailPanel } from '../../components/detail-panel';
import { formatDateTime } from '../../lib/format';
import type { AuditLogEntry } from '../../lib/mock-data';

export interface AuditDetailPanelProps {
  entry: AuditLogEntry | null;
  onClose: () => void;
}

export function AuditDetailPanel({ entry, onClose }: AuditDetailPanelProps) {
  if (!entry) return null;

  const fields = Array.from(new Set([...Object.keys(entry.before), ...Object.keys(entry.after)]));

  return (
    <DetailPanel open={!!entry} onClose={onClose} title={entry.action} meta={<span className="text-body-sm text-text-secondary">{formatDateTime(entry.time)}</span>}>
      <div className="flex flex-col gap-5">
        <div>
          <p className="text-caption text-text-tertiary">Record</p>
          {entry.recordPath ? (
            <Link to={entry.recordPath} className="text-body-sm text-link hover:underline">
              {entry.recordLabel}
            </Link>
          ) : (
            <p className="text-body-sm text-text">{entry.recordLabel}</p>
          )}
        </div>

        <div>
          <p className="mb-2 text-label font-medium text-text">Changes</p>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-card border border-border bg-surface-sunken p-3">
              <p className="mb-2 text-caption font-medium uppercase tracking-wide text-text-tertiary">Before</p>
              {fields.map((f) => (
                <p key={f} className="text-body-sm text-text">
                  <span className="text-text-tertiary">{f}:</span> {entry.before[f] ?? '--'}
                </p>
              ))}
            </div>
            <div className="rounded-card border border-border bg-surface-sunken p-3">
              <p className="mb-2 text-caption font-medium uppercase tracking-wide text-text-tertiary">After</p>
              {fields.map((f) => (
                <p key={f} className="text-body-sm text-text">
                  <span className="text-text-tertiary">{f}:</span> {entry.after[f] ?? '--'}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DetailPanel>
  );
}
