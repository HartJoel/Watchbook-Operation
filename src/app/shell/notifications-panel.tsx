import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/button';
import { cn } from '../../lib/cn';
import { formatDateTime } from '../../lib/format';
import { alerts as alertsSeed } from '../../lib/mock-data';

export interface NotificationsPanelProps {
  onClose: () => void;
}

// OFC-32 Notifications panel
export function NotificationsPanel({ onClose }: NotificationsPanelProps) {
  const navigate = useNavigate();
  const [alerts, setAlerts] = useState(() => [...alertsSeed].sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime()));

  const open = (id: string) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, status: a.status === 'OPEN' ? 'ACKNOWLEDGED' : a.status } : a)));
    navigate(`/alerts?open=${id}`);
    onClose();
  };

  return (
    <div role="menu" className="absolute right-0 top-full z-20 mt-1 w-[400px] overflow-hidden rounded-card border border-border bg-surface shadow-e2">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <h2 className="text-title-2 font-semibold text-text">Notifications</h2>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setAlerts((prev) => prev.map((a) => (a.status === 'OPEN' ? { ...a, status: 'ACKNOWLEDGED' } : a)))}
        >
          Mark all as read
        </Button>
      </div>

      <ul className="max-h-96 overflow-y-auto">
        {alerts.length === 0 ? (
          <li className="px-4 py-6 text-center text-body-sm text-text-tertiary">No notifications.</li>
        ) : (
          alerts.map((alert) => {
            const unread = alert.status === 'OPEN';
            return (
              <li key={alert.id}>
                <button
                  type="button"
                  onClick={() => open(alert.id)}
                  className="flex w-full items-start gap-2.5 border-b border-border px-4 py-3 text-left last:border-b-0 hover:bg-surface-sunken"
                >
                  {unread && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-tone-critical-solid" aria-hidden="true" />}
                  <div className={cn('flex-1', !unread && 'pl-[14px]')}>
                    <div className="flex items-center gap-2">
                      <p className={cn('text-body-sm', unread ? 'font-semibold text-text' : 'text-text')}>{alert.title}</p>
                      {unread && <span className="rounded-badge bg-tone-critical-tint px-1.5 py-0.5 text-caption font-medium text-tone-critical-fg">New</span>}
                    </div>
                    <p className="text-caption text-text-tertiary">
                      {alert.site} &middot; {formatDateTime(alert.time)}
                    </p>
                  </div>
                </button>
              </li>
            );
          })
        )}
      </ul>

      <button
        type="button"
        onClick={() => {
          navigate('/alerts');
          onClose();
        }}
        className="block w-full border-t border-border px-4 py-2.5 text-center text-body-sm text-link hover:underline"
      >
        View all alerts
      </button>
    </div>
  );
}
