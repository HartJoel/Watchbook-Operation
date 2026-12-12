import { CircleCheck, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../../components/button';
import { DetailPanel } from '../../components/detail-panel';
import { Select } from '../../components/select';
import { StatusBadge } from '../../components/status-badge';
import { TextareaField } from '../../components/textarea-field';
import { Timeline } from '../../components/timeline';
import { formatDateTime } from '../../lib/format';
import { sites, staffFullName, staffMembers, type HandoverRecord } from '../../lib/mock-data';

const outcomeOptions = [
  { value: 'ACKNOWLEDGED', label: 'Acknowledged' },
  { value: 'DISPUTED', label: 'Disputed' },
  { value: 'ESCALATED', label: 'Escalated' },
];

export interface HandoverDetailPanelProps {
  handover: HandoverRecord | null;
  onClose: () => void;
  onReview: (id: string, outcome: string, note: string) => void;
}

export function HandoverDetailPanel({ handover, onClose, onReview }: HandoverDetailPanelProps) {
  const [outcome, setOutcome] = useState('ACKNOWLEDGED');
  const [note, setNote] = useState('');

  if (!handover) return null;

  const site = sites.find((s) => s.id === handover.siteId);
  const outgoing = staffMembers.find((s) => s.id === handover.outgoingStaffId);
  const incoming = staffMembers.find((s) => s.id === handover.incomingStaffId);

  const handleSubmit = () => {
    onReview(handover.id, outcome, note);
    setNote('');
  };

  return (
    <DetailPanel
      open={!!handover}
      onClose={onClose}
      title={`${site?.name ?? handover.siteId} handover`}
      meta={
        <>
          <StatusBadge enumName="HandoverStatus" value={handover.status} />
          <StatusBadge enumName="SecurityStatus" value={handover.securityStatus} />
        </>
      }
      wide
      footer={
        <Button disabled={!note.trim()} onClick={handleSubmit}>
          Save review
        </Button>
      }
    >
      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-card border border-border bg-surface p-4">
            <h3 className="mb-2 text-label font-medium text-text">Outgoing report</h3>
            <p className="mb-1 text-caption text-text-tertiary">{outgoing ? staffFullName(outgoing) : handover.outgoingStaffId}</p>
            <p className="mb-3 text-body-sm text-text">{handover.outgoingNotes}</p>
            <ul className="mb-3 flex flex-col gap-1">
              {handover.items.map((item) => (
                <li key={item.id} className="flex items-center gap-2 text-body-sm">
                  {item.missing ? <X size={14} className="text-tone-critical-fg" aria-hidden="true" /> : <CircleCheck size={14} className="text-tone-ok-fg" aria-hidden="true" />}
                  <span className={item.missing ? 'text-tone-critical-fg' : 'text-text'}>{item.label}</span>
                  {item.missing && <span className="text-caption text-tone-critical-fg">Missing</span>}
                </li>
              ))}
            </ul>
            {handover.outgoingPhotos.length > 0 && (
              <div className="grid grid-cols-2 gap-2">
                {handover.outgoingPhotos.map((p) => (
                  <div key={p.id} className="overflow-hidden rounded-card border border-border">
                    <div className="flex aspect-video items-center justify-center bg-surface-sunken text-caption text-text-tertiary">No photo</div>
                    <p className="px-1.5 py-1 text-caption text-text-tertiary">{formatDateTime(p.time)}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-card border border-border bg-surface p-4">
            <h3 className="mb-2 text-label font-medium text-text">Incoming response</h3>
            <p className="mb-1 text-caption text-text-tertiary">{incoming ? staffFullName(incoming) : handover.incomingStaffId}</p>
            {handover.incomingResponse ? (
              <>
                <p className="mb-2 text-body-sm font-medium text-text">{handover.incomingResponse === 'ACCEPTED' ? 'Accepted' : 'Accepted with issues'}</p>
                <p className="text-body-sm text-text">{handover.incomingText}</p>
                {handover.incomingTime && <p className="mt-2 font-mono text-caption text-text-tertiary">{formatDateTime(handover.incomingTime)}</p>}
              </>
            ) : (
              <p className="text-body-sm text-text-tertiary">No response yet.</p>
            )}
          </div>
        </div>

        {handover.escalationInfo && <p className="rounded-card bg-tone-critical-tint px-3 py-2 text-body-sm font-medium text-tone-critical-fg">{handover.escalationInfo}</p>}

        <div>
          <h3 className="mb-2 text-label font-medium text-text">Review history</h3>
          <Timeline entries={handover.reviewHistory} />
        </div>

        <div className="rounded-card border border-border bg-surface p-4">
          <h3 className="mb-3 text-label font-medium text-text">Review</h3>
          <div className="flex flex-col gap-4">
            <Select label="Outcome" value={outcome} onChange={(e) => setOutcome(e.target.value)} options={outcomeOptions} />
            <TextareaField label="Note" value={note} onChange={(e) => setNote(e.target.value)} />
          </div>
        </div>
      </div>
    </DetailPanel>
  );
}
