import { useState } from 'react';
import { Button } from '../../components/button';
import { Combobox } from '../../components/combobox';
import { DatePicker } from '../../components/date-picker';
import { DetailPanel } from '../../components/detail-panel';
import { Select } from '../../components/select';
import { TimePicker } from '../../components/time-picker';
import { inspectionTemplates, sites, staffFullName, staffMembers, type InspectionScheduleRecord } from '../../lib/mock-data';

export interface NewSchedulePanelProps {
  open: boolean;
  onClose: () => void;
  onCreate: (schedule: Omit<InspectionScheduleRecord, 'id' | 'status' | 'nextDue'>) => void;
}

const frequencyOptions = [
  { value: 'WEEKLY', label: 'Weekly' },
  { value: 'MONTHLY', label: 'Monthly' },
  { value: 'CUSTOM', label: 'Custom' },
];

export function NewSchedulePanel({ open, onClose, onCreate }: NewSchedulePanelProps) {
  const [templateId, setTemplateId] = useState(inspectionTemplates[0]?.id ?? '');
  const [siteId, setSiteId] = useState(sites[0]?.id ?? '');
  const [inspectorStaffId, setInspectorStaffId] = useState('');
  const [frequency, setFrequency] = useState<InspectionScheduleRecord['frequency']>('WEEKLY');
  const [startDate, setStartDate] = useState('');
  const [dueTime, setDueTime] = useState('10:00');

  const supervisorOptions = staffMembers.filter((s) => s.jobRole === 'SUPERVISOR').map((s) => ({ value: s.id, label: staffFullName(s), sublabel: s.site }));

  const handleCreate = () => {
    onCreate({ templateId, siteId, inspectorStaffId, frequency, startDate, dueTime });
    onClose();
  };

  return (
    <DetailPanel
      open={open}
      onClose={onClose}
      title="New schedule"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button disabled={!templateId || !siteId || !inspectorStaffId || !startDate} onClick={handleCreate}>
            Create schedule
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <Select label="Template" value={templateId} onChange={(e) => setTemplateId(e.target.value)} options={inspectionTemplates.map((t) => ({ value: t.id, label: t.name }))} />
        <Select label="Site" value={siteId} onChange={(e) => setSiteId(e.target.value)} options={sites.map((s) => ({ value: s.id, label: s.name }))} />
        <Combobox label="Supervisor" placeholder="Search supervisors..." options={supervisorOptions} value={inspectorStaffId} onChange={setInspectorStaffId} />
        <Select label="Frequency" value={frequency} onChange={(e) => setFrequency(e.target.value as InspectionScheduleRecord['frequency'])} options={frequencyOptions} />
        <DatePicker label="Start date" value={startDate} onChange={setStartDate} />
        <TimePicker label="Due time" value={dueTime} onChange={setDueTime} />
      </div>
    </DetailPanel>
  );
}
