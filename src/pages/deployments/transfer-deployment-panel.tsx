import { useState } from 'react';
import { Button } from '../../components/button';
import { Combobox } from '../../components/combobox';
import { DatePicker } from '../../components/date-picker';
import { DetailPanel } from '../../components/detail-panel';
import { sites, type DeploymentRecord } from '../../lib/mock-data';

export interface TransferDeploymentPanelProps {
  deployment: DeploymentRecord | null;
  guardName: string;
  onClose: () => void;
  onTransfer: (newSite: string, effectiveDate: string) => void;
}

export function TransferDeploymentPanel({ deployment, guardName, onClose, onTransfer }: TransferDeploymentPanelProps) {
  const [newSite, setNewSite] = useState('');
  const [effectiveDate, setEffectiveDate] = useState('');
  const [saving, setSaving] = useState(false);

  const siteOptions = sites.filter((s) => s.name !== deployment?.site).map((s) => ({ value: s.name, label: s.name }));

  const handleTransfer = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      onTransfer(newSite, effectiveDate);
      setNewSite('');
      setEffectiveDate('');
    }, 400);
  };

  return (
    <DetailPanel
      open={!!deployment}
      onClose={onClose}
      title={`Transfer ${guardName}`}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button disabled={!newSite || !effectiveDate} loading={saving} onClick={handleTransfer}>
            Transfer
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <p className="text-body-sm text-text-secondary">
          Currently deployed to <span className="font-medium text-text">{deployment?.site}</span>.
        </p>
        <Combobox label="New site" placeholder="Search sites..." options={siteOptions} value={newSite} onChange={setNewSite} />
        <DatePicker label="Effective date" value={effectiveDate} onChange={setEffectiveDate} />
      </div>
    </DetailPanel>
  );
}
