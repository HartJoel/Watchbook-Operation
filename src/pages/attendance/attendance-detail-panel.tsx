import { useState } from 'react';
import { Button } from '../../components/button';
import { DetailPanel } from '../../components/detail-panel';
import { EvidencePanel } from '../../components/evidence-panel';
import { TextareaField } from '../../components/textarea-field';
import { TextField } from '../../components/text-field';
import { Timeline } from '../../components/timeline';
import { staffFullName, staffMembers, type AttendanceRecord } from '../../lib/mock-data';

export interface AttendanceDetailPanelProps {
  record: AttendanceRecord | null;
  onClose: () => void;
  onCorrect: (id: string, reason: string, newTime: string, note: string) => void;
}

export function AttendanceDetailPanel({ record, onClose, onCorrect }: AttendanceDetailPanelProps) {
  const [correcting, setCorrecting] = useState(false);
  const [reason, setReason] = useState('');
  const [newTime, setNewTime] = useState('');
  const [note, setNote] = useState('');

  if (!record) return null;

  const staff = staffMembers.find((s) => s.id === record.staffId);
  const canSubmit = reason.trim() && newTime.trim() && note.trim();

  const handleSubmit = () => {
    onCorrect(record.id, reason, newTime, note);
    setCorrecting(false);
    setReason('');
    setNewTime('');
    setNote('');
  };

  return (
    <DetailPanel
      open={!!record}
      onClose={() => {
        setCorrecting(false);
        onClose();
      }}
      title={staff ? staffFullName(staff) : record.staffId}
      meta={<span className="text-body-sm text-text-secondary">{record.site}</span>}
      footer={
        correcting ? (
          <>
            <Button variant="secondary" onClick={() => setCorrecting(false)}>
              Cancel
            </Button>
            <Button disabled={!canSubmit} onClick={handleSubmit}>
              Save correction
            </Button>
          </>
        ) : (
          <Button variant="secondary" onClick={() => setCorrecting(true)}>
            Correct record
          </Button>
        )
      }
    >
      <div className="flex flex-col gap-5">
        <EvidencePanel
          siteName={record.site}
          geofenceResult={record.geofenceResult}
          accuracyMeters={record.accuracyMeters}
          timeOnDevice={record.checkIn}
          timeReceived={record.timeReceived}
          device={record.device}
          who={staff ? `${staffFullName(staff)} · ${staff.staffNumber}` : record.staffId}
        />

        {correcting && (
          <div className="flex flex-col gap-4 rounded-card border border-border bg-surface-sunken p-4">
            <TextField label="Reason" placeholder="e.g. Kiosk clock was wrong" value={reason} onChange={(e) => setReason(e.target.value)} />
            <TextField label="New time" mono placeholder="18:58" value={newTime} onChange={(e) => setNewTime(e.target.value)} />
            <TextareaField label="Note" hint="Required." value={note} onChange={(e) => setNote(e.target.value)} />
          </div>
        )}

        <div>
          <h3 className="mb-2 text-label font-medium text-text">Corrections</h3>
          {record.corrections.length === 0 ? <p className="text-body-sm text-text-tertiary">No corrections made.</p> : <Timeline entries={record.corrections} />}
        </div>
      </div>
    </DetailPanel>
  );
}
