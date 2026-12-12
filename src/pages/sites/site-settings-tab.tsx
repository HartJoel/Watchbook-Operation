import { useState } from 'react';
import { Button } from '../../components/button';
import { Select } from '../../components/select';
import { Switch } from '../../components/switch';
import { TimePicker } from '../../components/time-picker';
import { useToast } from '../../components/toast';

export function SiteSettingsTab() {
  const toast = useToast();
  const [intervalHours, setIntervalHours] = useState('2');
  const [startTime, setStartTime] = useState('19:00');
  const [nightsOnly, setNightsOnly] = useState(true);
  const [saving, setSaving] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast.success('Routine report schedule saved');
    }, 400);
  };

  return (
    <form className="flex max-w-md flex-col gap-4" onSubmit={handleSave}>
      <h3 className="text-title-2 font-semibold text-text">Routine report schedule</h3>
      <div className="grid grid-cols-2 gap-4">
        <Select
          label="Every"
          value={intervalHours}
          onChange={(e) => setIntervalHours(e.target.value)}
          options={[
            { value: '1', label: '1 hour' },
            { value: '2', label: '2 hours' },
            { value: '4', label: '4 hours' },
          ]}
        />
        <TimePicker label="Starting at" value={startTime} onChange={setStartTime} />
      </div>
      <Switch label="Nights only" checked={nightsOnly} onChange={setNightsOnly} />
      <Button type="submit" loading={saving} className="self-start">
        Save schedule
      </Button>
    </form>
  );
}
