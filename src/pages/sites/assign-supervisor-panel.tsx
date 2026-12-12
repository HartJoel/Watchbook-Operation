import { useState } from 'react';
import { Button } from '../../components/button';
import { Combobox } from '../../components/combobox';
import { DetailPanel } from '../../components/detail-panel';
import { Switch } from '../../components/switch';
import { employees } from '../../lib/mock-data';

export interface AssignSupervisorPanelProps {
  open: boolean;
  onClose: () => void;
  onAssign: (name: string, primary: boolean) => void;
}

export function AssignSupervisorPanel({ open, onClose, onAssign }: AssignSupervisorPanelProps) {
  const [supervisor, setSupervisor] = useState('');
  const [primary, setPrimary] = useState(false);

  const options = employees.filter((e) => e.role === 'Supervisor').map((e) => ({ value: e.name, label: e.name, sublabel: e.staffNumber }));

  const handleAssign = () => {
    if (!supervisor) return;
    onAssign(supervisor, primary);
    setSupervisor('');
    setPrimary(false);
    onClose();
  };

  return (
    <DetailPanel
      open={open}
      onClose={onClose}
      title="Assign supervisor"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button disabled={!supervisor} onClick={handleAssign}>
            Assign
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <Combobox label="Supervisor" placeholder="Search supervisors..." options={options} value={supervisor} onChange={setSupervisor} />
        <Switch label="Primary supervisor for this site" checked={primary} onChange={setPrimary} />
      </div>
    </DetailPanel>
  );
}
