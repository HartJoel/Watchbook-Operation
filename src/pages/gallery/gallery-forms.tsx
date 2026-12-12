import { useState } from 'react';
import { Button } from '../../components/button';
import { Checkbox } from '../../components/checkbox';
import { Combobox } from '../../components/combobox';
import { ConfirmDialog } from '../../components/confirm-dialog';
import { DatePicker } from '../../components/date-picker';
import { DateRangePicker, type DateRange } from '../../components/date-range-picker';
import { Radio } from '../../components/radio';
import { Select } from '../../components/select';
import { Switch } from '../../components/switch';
import { TextField } from '../../components/text-field';
import { TimePicker } from '../../components/time-picker';
import { employees } from '../../lib/mock-data';
import { useUnsavedChangesGuard } from '../../lib/use-unsaved-changes-guard';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-title-2 font-semibold text-text">{title}</h2>
      <div className="grid grid-cols-1 gap-4 rounded-card border border-border bg-surface p-4 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
    </section>
  );
}

export function GalleryForms() {
  const [name, setName] = useState('');
  const [dirty, setDirty] = useState(false);
  const [role, setRole] = useState('guard');
  const [notifyClient, setNotifyClient] = useState(false);
  const [plan, setPlan] = useState<'growth' | 'starter'>('growth');
  const [guard, setGuard] = useState('');
  const [date, setDate] = useState<string>();
  const [range, setRange] = useState<DateRange>({});
  const [time, setTime] = useState('18:00');

  const guardOptions = employees.filter((e) => e.role === 'Guard').map((e) => ({ value: e.id, label: e.name, sublabel: `${e.staffNumber} · ${e.site}` }));

  const { isOpen, attempt, confirm, cancel } = useUnsavedChangesGuard(dirty);

  return (
    <div className="space-y-6">
      <Section title="Text, select and combobox">
        <TextField label="First name" placeholder="Chinedu" value={name} onChange={(e) => { setName(e.target.value); setDirty(true); }} />
        <TextField label="Staff number" mono placeholder="WB-0142" hint="Assigned automatically." />
        <TextField label="Email" error="Enter a valid email address." defaultValue="not-an-email" />
        <Select
          label="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          options={[
            { value: 'guard', label: 'Guard' },
            { value: 'supervisor', label: 'Supervisor' },
            { value: 'office', label: 'Office' },
          ]}
        />
        <Combobox label="Guard" placeholder="Search guards..." options={guardOptions} value={guard} onChange={setGuard} />
        <TextField label="Disabled field" value="Can't edit this" disabled />
      </Section>

      <Section title="Dates and time">
        <DatePicker label="Shift date" value={date} onChange={setDate} />
        <DateRangePicker label="Report range" value={range} onChange={setRange} />
        <TimePicker label="Shift start" value={time} onChange={setTime} />
      </Section>

      <Section title="Choices">
        <div className="flex flex-col gap-2">
          <Checkbox label="Visible to client" />
          <Checkbox label="Send a copy to the office" defaultChecked />
          <Checkbox label="Disabled option" disabled />
        </div>
        <div className="flex flex-col gap-2">
          <Radio name="plan" label="Growth plan" checked={plan === 'growth'} onChange={() => setPlan('growth')} />
          <Radio name="plan" label="Starter plan" checked={plan === 'starter'} onChange={() => setPlan('starter')} />
        </div>
        <Switch checked={notifyClient} onChange={setNotifyClient} label="Notify the client" />
      </Section>

      <Section title="Unsaved-changes guard">
        <div className="col-span-full flex items-center gap-3">
          <Button variant="secondary" onClick={() => attempt(() => { setDirty(false); setName(''); })}>
            Leave this form
          </Button>
          <p className="text-body-sm text-text-secondary">{dirty ? 'The name field above is dirty -- try leaving.' : 'Type in the first name field, then try leaving.'}</p>
        </div>
      </Section>

      <ConfirmDialog
        open={isOpen}
        onClose={cancel}
        onConfirm={() => confirm()}
        title="Discard unsaved changes?"
        description="You have unsaved changes. If you leave now, they'll be lost."
        confirmLabel="Discard changes"
      />
    </div>
  );
}
