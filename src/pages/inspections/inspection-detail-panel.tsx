import { useState } from 'react';
import { Button } from '../../components/button';
import { DatePicker } from '../../components/date-picker';
import { DetailPanel } from '../../components/detail-panel';
import { Radio } from '../../components/radio';
import { SeverityBadge } from '../../components/severity-badge';
import { TextareaField } from '../../components/textarea-field';
import { formatDateTime } from '../../lib/format';
import { inspectionTemplates, sites, staffFullName, staffMembers, type InspectionRecord, type InspectionReview } from '../../lib/mock-data';

export interface InspectionDetailPanelProps {
  inspection: InspectionRecord | null;
  onClose: () => void;
  onReview: (id: string, review: InspectionReview) => void;
}

export function InspectionDetailPanel({ inspection, onClose, onReview }: InspectionDetailPanelProps) {
  const [outcome, setOutcome] = useState<InspectionReview['outcome']>('ACKNOWLEDGED');
  const [note, setNote] = useState('');
  const [followUpDue, setFollowUpDue] = useState('');

  if (!inspection) return null;

  const template = inspectionTemplates.find((t) => t.id === inspection.templateId);
  const site = sites.find((s) => s.id === inspection.siteId);
  const staff = staffMembers.find((s) => s.id === inspection.inspectorStaffId);

  const handleSubmit = () => {
    onReview(inspection.id, { outcome, note, followUpDue: outcome === 'FOLLOW_UP_REQUIRED' ? followUpDue : undefined });
    setNote('');
    setFollowUpDue('');
  };

  return (
    <DetailPanel
      open={!!inspection}
      onClose={onClose}
      title={template?.name ?? inspection.templateId}
      meta={<span className="text-body-sm text-text-secondary">{site?.name}</span>}
      wide
      footer={
        !inspection.review && (
          <Button disabled={!note.trim()} onClick={handleSubmit}>
            Save review
          </Button>
        )
      }
    >
      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-2 gap-3 text-body-sm">
          <div>
            <p className="text-caption text-text-tertiary">Inspector</p>
            <p className="text-text">{staff ? staffFullName(staff) : inspection.inspectorStaffId}</p>
          </div>
          <div>
            <p className="text-caption text-text-tertiary">Date</p>
            <p className="font-mono text-text">{formatDateTime(inspection.date)}</p>
          </div>
          <div>
            <p className="text-caption text-text-tertiary">Score</p>
            <p className="font-mono text-text">{inspection.score}%</p>
          </div>
        </div>

        <div>
          <h3 className="mb-2 text-label font-medium text-text">Answers</h3>
          <ul className="flex flex-col gap-1.5">
            {inspection.answers.map((a) => (
              <li key={a.questionId} className="flex items-center justify-between rounded-card border border-border px-3 py-2 text-body-sm">
                <span className="text-text">{a.questionText}</span>
                <span className="font-mono text-text-secondary">{a.value}</span>
              </li>
            ))}
          </ul>
        </div>

        {inspection.findings.length > 0 && (
          <div>
            <h3 className="mb-2 text-label font-medium text-text">Findings</h3>
            <ul className="flex flex-col gap-1.5">
              {inspection.findings.map((f) => (
                <li key={f.id} className="flex flex-col gap-1 rounded-card border border-border bg-surface-sunken px-3 py-2 text-body-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-text">{f.questionText}</span>
                    <SeverityBadge value={f.severity} />
                  </div>
                  <p className="text-text-secondary">{f.note}</p>
                </li>
              ))}
            </ul>
          </div>
        )}

        {inspection.photos.length > 0 && (
          <div>
            <h3 className="mb-2 text-label font-medium text-text">Photos</h3>
            <div className="grid grid-cols-3 gap-2">
              {inspection.photos.map((p) => (
                <div key={p.id} className="overflow-hidden rounded-card border border-border">
                  <div className="flex aspect-video items-center justify-center bg-surface-sunken text-caption text-text-tertiary">No photo</div>
                  <p className="px-2 py-1 text-caption text-text-tertiary">
                    {formatDateTime(p.time)} &middot; {p.who}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="rounded-card border border-border bg-surface p-4">
          <h3 className="mb-3 text-label font-medium text-text">Review</h3>
          {inspection.review ? (
            <div className="text-body-sm">
              <p className="font-medium text-text">{inspection.review.outcome === 'ACKNOWLEDGED' ? 'Acknowledged' : 'Follow-up required'}</p>
              <p className="text-text-secondary">{inspection.review.note}</p>
              {inspection.review.followUpDue && <p className="mt-1 font-mono text-caption text-text-tertiary">Follow-up due {inspection.review.followUpDue}</p>}
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-2">
                <Radio name="review-outcome" label="Acknowledged" checked={outcome === 'ACKNOWLEDGED'} onChange={() => setOutcome('ACKNOWLEDGED')} />
                <Radio name="review-outcome" label="Follow-up required" checked={outcome === 'FOLLOW_UP_REQUIRED'} onChange={() => setOutcome('FOLLOW_UP_REQUIRED')} />
              </div>
              <TextareaField label="Note" value={note} onChange={(e) => setNote(e.target.value)} />
              {outcome === 'FOLLOW_UP_REQUIRED' && <DatePicker label="Follow-up due date" value={followUpDue} onChange={setFollowUpDue} />}
            </div>
          )}
        </div>
      </div>
    </DetailPanel>
  );
}
