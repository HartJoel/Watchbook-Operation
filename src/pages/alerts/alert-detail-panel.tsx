import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/button';
import { DetailPanel } from '../../components/detail-panel';
import { Select } from '../../components/select';
import { SeverityBadge } from '../../components/severity-badge';
import { StatusBadge } from '../../components/status-badge';
import { TextareaField } from '../../components/textarea-field';
import { Timeline } from '../../components/timeline';
import type { AlertRecord } from '../../lib/mock-data';

const resolveReasons = [
  { value: 'ACTION_TAKEN', label: 'Action taken' },
  { value: 'FALSE_POSITIVE', label: 'False positive' },
  { value: 'EXCUSED', label: 'Excused' },
  { value: 'CAUSE_CLEARED', label: 'Cause cleared' },
  { value: 'OTHER', label: 'Other' },
];

export interface AlertDetailPanelProps {
  alert: AlertRecord | null;
  onClose: () => void;
  onAcknowledge: (id: string) => void;
  onResolve: (id: string, reason: string, note: string) => void;
}

export function AlertDetailPanel({ alert, onClose, onAcknowledge, onResolve }: AlertDetailPanelProps) {
  const [resolving, setResolving] = useState(false);
  const [reason, setReason] = useState('ACTION_TAKEN');
  const [note, setNote] = useState('');

  if (!alert) return null;

  const canResolve = alert.status === 'OPEN' || alert.status === 'ACKNOWLEDGED';
  const canAcknowledge = alert.status === 'OPEN';

  const handleResolve = () => {
    onResolve(alert.id, reason, note);
    setResolving(false);
    setReason('ACTION_TAKEN');
    setNote('');
  };

  return (
    <DetailPanel
      open={!!alert}
      onClose={() => {
        setResolving(false);
        onClose();
      }}
      title={alert.title}
      meta={
        <>
          <SeverityBadge value={alert.severity} />
          <StatusBadge enumName="AlertStatus" value={alert.status} />
        </>
      }
      footer={
        resolving ? (
          <>
            <Button variant="secondary" onClick={() => setResolving(false)}>
              Cancel
            </Button>
            <Button disabled={!note.trim()} onClick={handleResolve}>
              Resolve
            </Button>
          </>
        ) : (
          <>
            {canAcknowledge && (
              <Button variant="secondary" onClick={() => onAcknowledge(alert.id)}>
                Acknowledge
              </Button>
            )}
            {canResolve && <Button onClick={() => setResolving(true)}>Resolve</Button>}
          </>
        )
      }
    >
      <div className="flex flex-col gap-5">
        <p className="text-body-sm text-text">{alert.description}</p>

        {alert.relatedRecordPath && (
          <Link to={alert.relatedRecordPath} className="self-start text-body-sm text-link hover:underline">
            {alert.relatedRecordLabel ?? 'Open record'}
          </Link>
        )}

        {resolving && (
          <div className="flex flex-col gap-4 rounded-card border border-border bg-surface-sunken p-4">
            <Select label="Reason" value={reason} onChange={(e) => setReason(e.target.value)} options={resolveReasons} />
            <TextareaField label="Note" hint="Required." value={note} onChange={(e) => setNote(e.target.value)} />
          </div>
        )}

        <div>
          <h3 className="mb-2 text-label font-medium text-text">History</h3>
          <Timeline entries={alert.history} />
        </div>
      </div>
    </DetailPanel>
  );
}
