import { useState } from 'react';
import { Button } from '../../components/button';
import { DetailPanel } from '../../components/detail-panel';
import { EvidencePanel } from '../../components/evidence-panel';
import { TextareaField } from '../../components/textarea-field';
import { checkpoints, sites, staffFullName, staffMembers } from '../../lib/mock-data';
import type { FlaggedScanRow } from './scans-to-review-tab';

export interface ScanReviewPanelProps {
  scan: FlaggedScanRow | null;
  onClose: () => void;
  onAccept: (key: string) => void;
  onReject: (key: string, note: string) => void;
}

export function ScanReviewPanel({ scan, onClose, onAccept, onReject }: ScanReviewPanelProps) {
  const [rejecting, setRejecting] = useState(false);
  const [note, setNote] = useState('');

  if (!scan) return null;

  const checkpoint = checkpoints.find((c) => c.id === scan.checkpointId);
  const site = sites.find((s) => s.id === scan.siteId);
  const staff = staffMembers.find((s) => s.id === scan.staffId);

  const handleReject = () => {
    onReject(scan.key, note);
    setRejecting(false);
    setNote('');
  };

  return (
    <DetailPanel
      open={!!scan}
      onClose={() => {
        setRejecting(false);
        onClose();
      }}
      title={checkpoint?.name ?? scan.checkpointId}
      meta={<span className="rounded-badge bg-tone-warn-tint px-2 py-0.5 text-caption font-medium text-tone-warn-fg">{scan.reasonLabel}</span>}
      footer={
        rejecting ? (
          <>
            <Button variant="secondary" onClick={() => setRejecting(false)}>
              Cancel
            </Button>
            <Button variant="danger" disabled={!note.trim()} onClick={handleReject}>
              Reject scan
            </Button>
          </>
        ) : (
          <>
            <Button variant="danger" onClick={() => setRejecting(true)}>
              Reject scan
            </Button>
            <Button onClick={() => onAccept(scan.key)}>Accept scan</Button>
          </>
        )
      }
    >
      <div className="flex flex-col gap-4">
        <EvidencePanel
          siteName={site?.name ?? scan.siteId}
          geofenceResult={scan.geofenceResult}
          accuracyMeters={scan.accuracyMeters ?? 0}
          timeOnDevice={scan.time}
          timeReceived={scan.time}
          device={scan.device ?? 'Unknown device'}
          who={staff ? `${staffFullName(staff)} · ${staff.staffNumber}` : scan.staffId}
        />
        {rejecting && <TextareaField label="Note" hint="Required." value={note} onChange={(e) => setNote(e.target.value)} />}
      </div>
    </DetailPanel>
  );
}
