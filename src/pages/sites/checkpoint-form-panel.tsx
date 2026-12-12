import { useEffect, useState } from 'react';
import { Button } from '../../components/button';
import { DetailPanel } from '../../components/detail-panel';
import { InlineAlert } from '../../components/inline-alert';
import { Radio } from '../../components/radio';
import { TextField } from '../../components/text-field';
import type { CheckpointRecord } from '../../lib/mock-data';

export interface CheckpointFormPanelProps {
  open: boolean;
  onClose: () => void;
  checkpoint?: CheckpointRecord;
  siteEntryExists: boolean;
  onSave: (name: string, kind: CheckpointRecord['kind']) => void;
}

// Part of OFC-14 Checkpoints
export function CheckpointFormPanel({ open, onClose, checkpoint, siteEntryExists, onSave }: CheckpointFormPanelProps) {
  const isEdit = !!checkpoint;
  const [name, setName] = useState('');
  const [kind, setKind] = useState<CheckpointRecord['kind']>('PATROL');
  const [saving, setSaving] = useState(false);

  const hideSiteEntryOption = siteEntryExists && !(isEdit && checkpoint?.kind === 'SITE_ENTRY');

  useEffect(() => {
    if (!open) return;
    setName(checkpoint?.name ?? '');
    setKind(checkpoint?.kind ?? 'PATROL');
  }, [open, checkpoint]);

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      onSave(name, kind);
      onClose();
    }, 300);
  };

  return (
    <DetailPanel
      open={open}
      onClose={onClose}
      title={isEdit ? 'Edit checkpoint' : 'Add checkpoint'}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button disabled={!name} loading={saving} onClick={handleSave}>
            Save checkpoint
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <TextField label="Name" placeholder="e.g. Gatehouse" value={name} onChange={(e) => setName(e.target.value)} />
        <div>
          <p className="mb-2 text-label font-medium text-text">Kind</p>
          <div className="flex flex-col gap-2">
            {!hideSiteEntryOption && <Radio name="checkpoint-kind" label="Site entry" checked={kind === 'SITE_ENTRY'} onChange={() => setKind('SITE_ENTRY')} />}
            <Radio name="checkpoint-kind" label="Patrol" checked={kind === 'PATROL'} onChange={() => setKind('PATROL')} />
          </div>
          {hideSiteEntryOption && <InlineAlert tone="info" title="This site already has a site entry checkpoint." description="Only one is allowed per site." className="mt-2" />}
        </div>
      </div>
    </DetailPanel>
  );
}
