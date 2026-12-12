import { useState } from 'react';
import { Button } from '../../components/button';
import { Checkbox } from '../../components/checkbox';
import { DetailPanel } from '../../components/detail-panel';
import { Select } from '../../components/select';
import { TextField } from '../../components/text-field';
import { TimePicker } from '../../components/time-picker';
import { patrolRoutes, sites } from '../../lib/mock-data';

const dayOptions = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((label, i) => ({ value: String(i), label }));

export interface AddShiftPanelProps {
  open: boolean;
  onClose: () => void;
  onAdd: (siteId: string, dayIndex: number, startTime: string, endTime: string, requiredGuards: number, patrolPlanNames: string[]) => void;
}

export function AddShiftPanel({ open, onClose, onAdd }: AddShiftPanelProps) {
  const [siteId, setSiteId] = useState(sites[0]?.id ?? '');
  const [dayIndex, setDayIndex] = useState('0');
  const [startTime, setStartTime] = useState('19:00');
  const [endTime, setEndTime] = useState('07:00');
  const [requiredGuards, setRequiredGuards] = useState(1);
  const [plans, setPlans] = useState<string[]>([]);

  const sitePatrolRoutes = patrolRoutes.filter((r) => r.siteId === siteId);

  const togglePlan = (name: string) => setPlans((prev) => (prev.includes(name) ? prev.filter((p) => p !== name) : [...prev, name]));

  const handleAdd = () => {
    onAdd(siteId, Number(dayIndex), startTime, endTime, requiredGuards, plans);
    setPlans([]);
    onClose();
  };

  return (
    <DetailPanel
      open={open}
      onClose={onClose}
      title="Add shift"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleAdd}>Add shift</Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <Select label="Site" value={siteId} onChange={(e) => setSiteId(e.target.value)} options={sites.map((s) => ({ value: s.id, label: s.name }))} />
        <Select label="Day" value={dayIndex} onChange={(e) => setDayIndex(e.target.value)} options={dayOptions} />
        <div className="grid grid-cols-2 gap-4">
          <TimePicker label="Start time" value={startTime} onChange={setStartTime} />
          <TimePicker label="End time" value={endTime} onChange={setEndTime} />
        </div>
        <TextField label="Required headcount" type="number" mono value={requiredGuards} onChange={(e) => setRequiredGuards(Number(e.target.value))} />
        {sitePatrolRoutes.length > 0 && (
          <div>
            <p className="mb-2 text-label font-medium text-text">Patrol plans</p>
            <div className="flex flex-col gap-2">
              {sitePatrolRoutes.map((route) => (
                <Checkbox key={route.id} label={route.name} checked={plans.includes(route.name)} onChange={() => togglePlan(route.name)} />
              ))}
            </div>
          </div>
        )}
      </div>
    </DetailPanel>
  );
}
