import { useMemo, useState } from 'react';
import { Button } from '../../components/button';
import { Combobox } from '../../components/combobox';
import { DatePicker } from '../../components/date-picker';
import { DetailPanel } from '../../components/detail-panel';
import { InlineAlert } from '../../components/inline-alert';
import { Radio } from '../../components/radio';
import { deployments, sites, staffFullName, staffMembers, type DeploymentRecord } from '../../lib/mock-data';

export interface NewDeploymentPanelProps {
  open: boolean;
  onClose: () => void;
  onCreate: (deployment: Omit<DeploymentRecord, 'id' | 'status'>) => void;
}

export function NewDeploymentPanel({ open, onClose, onCreate }: NewDeploymentPanelProps) {
  const [staffId, setStaffId] = useState('');
  const [site, setSite] = useState('');
  const [type, setType] = useState<DeploymentRecord['type']>('PERMANENT');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [saving, setSaving] = useState(false);

  const staffOptions = staffMembers.filter((s) => s.jobRole !== 'OFFICE').map((s) => ({ value: s.id, label: staffFullName(s), sublabel: s.staffNumber }));
  const siteOptions = sites.map((s) => ({ value: s.name, label: s.name }));

  const conflict = useMemo(() => {
    if (!staffId || type !== 'PERMANENT') return null;
    const existing = deployments.find((d) => d.staffId === staffId && d.type === 'PERMANENT' && d.status === 'ACTIVE');
    if (!existing) return null;
    const staff = staffMembers.find((s) => s.id === staffId);
    return staff ? `${staffFullName(staff)} is already permanently deployed to ${existing.site}. End or transfer that first.` : null;
  }, [staffId, type]);

  const handleCreate = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      onCreate({ staffId, site, type, from, to: type === 'TEMPORARY' ? to || null : null });
      setStaffId('');
      setSite('');
      setFrom('');
      setTo('');
      onClose();
    }, 400);
  };

  return (
    <DetailPanel
      open={open}
      onClose={onClose}
      title="New deployment"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button disabled={!staffId || !site || !from || !!conflict} loading={saving} onClick={handleCreate}>
            Deploy
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <Combobox label="Guard" placeholder="Search guards..." options={staffOptions} value={staffId} onChange={setStaffId} />
        <Combobox label="Site" placeholder="Search sites..." options={siteOptions} value={site} onChange={setSite} />
        <div>
          <p className="mb-2 text-label font-medium text-text">Type</p>
          <div className="flex flex-col gap-2">
            <Radio name="deployment-type" label="Permanent" checked={type === 'PERMANENT'} onChange={() => setType('PERMANENT')} />
            <Radio name="deployment-type" label="Temporary" checked={type === 'TEMPORARY'} onChange={() => setType('TEMPORARY')} />
          </div>
        </div>
        {conflict && <InlineAlert tone="warn" title={conflict} />}
        <div className="grid grid-cols-2 gap-4">
          <DatePicker label="From" value={from} onChange={setFrom} />
          {type === 'TEMPORARY' && <DatePicker label="To" value={to} onChange={setTo} />}
        </div>
      </div>
    </DetailPanel>
  );
}
