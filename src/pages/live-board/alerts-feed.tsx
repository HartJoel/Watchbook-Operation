import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { SeverityBadge } from '../../components/severity-badge';
import { formatDateTime } from '../../lib/format';
import { alerts } from '../../lib/mock-data';

const severityRank = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, LOW: 3 };

export function AlertsFeed() {
  const navigate = useNavigate();

  const open = useMemo(
    () =>
      alerts
        .filter((a) => a.status === 'OPEN' || a.status === 'ACKNOWLEDGED')
        .sort((a, b) => severityRank[a.severity] - severityRank[b.severity] || new Date(b.time).getTime() - new Date(a.time).getTime()),
    [],
  );

  return (
    <div className="rounded-card border border-border bg-surface p-4">
      <h2 className="mb-3 text-title-2 font-semibold text-text">Alerts</h2>
      {open.length === 0 ? (
        <p className="text-body-sm text-text-tertiary">No open alerts.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {open.map((alert) => (
            <li key={alert.id}>
              <button
                type="button"
                onClick={() => navigate(`/alerts?open=${alert.id}`)}
                className="flex w-full flex-col gap-1 rounded-card border border-border p-3 text-left hover:bg-surface-sunken"
              >
                <div className="flex items-center justify-between gap-2">
                  <SeverityBadge value={alert.severity} />
                  <span className="font-mono text-caption text-text-tertiary">{formatDateTime(alert.time)}</span>
                </div>
                <p className="text-body-sm font-medium text-text">{alert.title}</p>
                <p className="text-caption text-text-tertiary">{alert.site}</p>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
