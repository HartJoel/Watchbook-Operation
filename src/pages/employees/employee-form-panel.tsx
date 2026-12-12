import { useEffect, useState } from 'react';
import { Button } from '../../components/button';
import { Checkbox } from '../../components/checkbox';
import { DatePicker } from '../../components/date-picker';
import { DetailPanel } from '../../components/detail-panel';
import { Select } from '../../components/select';
import { TextField } from '../../components/text-field';
import { useToast } from '../../components/toast';
import type { EmploymentType, JobRole, StaffRecord } from '../../lib/mock-data';

const jobRoleOptions = [
  { value: 'GUARD', label: 'Guard' },
  { value: 'SUPERVISOR', label: 'Supervisor' },
  { value: 'OFFICE', label: 'Office' },
];

const employmentTypeOptions = [
  { value: 'FULL_TIME', label: 'Full-time' },
  { value: 'CONTRACT', label: 'Contract' },
  { value: 'CASUAL', label: 'Casual' },
];

const emptyForm = {
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  address: '',
  staffNumber: '',
  jobRole: 'GUARD' as JobRole,
  employmentType: 'FULL_TIME' as EmploymentType,
  startDate: '',
  licenceNumber: '',
  licenceExpiry: '',
};

export interface EmployeeFormPanelProps {
  open: boolean;
  onClose: () => void;
  staff?: StaffRecord;
  /** Called after a successful save. `createLogin` reflects the checkbox, so the caller can route to the App account tab. */
  onSaved?: (createLogin: boolean) => void;
}

// OFC-05 Add or edit employee
export function EmployeeFormPanel({ open, onClose, staff, onSaved }: EmployeeFormPanelProps) {
  const toast = useToast();
  const isEdit = !!staff;
  const [form, setForm] = useState(emptyForm);
  const [createLogin, setCreateLogin] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    setForm(
      staff
        ? {
            firstName: staff.firstName,
            lastName: staff.lastName,
            phone: staff.phone,
            email: staff.email,
            address: staff.address,
            staffNumber: staff.staffNumber,
            jobRole: staff.jobRole,
            employmentType: staff.employmentType,
            startDate: staff.startDate,
            licenceNumber: staff.licenceNumber ?? '',
            licenceExpiry: staff.licenceExpiry ?? '',
          }
        : emptyForm,
    );
    setCreateLogin(false);
  }, [open, staff]);

  const emailOptional = form.jobRole !== 'OFFICE';

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast.success(isEdit ? 'Employee updated' : 'Employee added');
      onSaved?.(createLogin);
      onClose();
    }, 400);
  };

  return (
    <DetailPanel
      open={open}
      onClose={onClose}
      title={isEdit ? `Edit ${staff?.firstName} ${staff?.lastName}` : 'Add employee'}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button disabled={!form.firstName || !form.lastName} loading={saving} onClick={handleSave}>
            Save employee
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-6">
        <section className="flex flex-col gap-4">
          <h3 className="text-title-2 font-semibold text-text">Personal</h3>
          <div className="grid grid-cols-2 gap-4">
            <TextField label="First name" value={form.firstName} onChange={(e) => setForm((f) => ({ ...f, firstName: e.target.value }))} />
            <TextField label="Last name" value={form.lastName} onChange={(e) => setForm((f) => ({ ...f, lastName: e.target.value }))} />
          </div>
          <TextField label="Phone" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
          <TextField label={emailOptional ? 'Email (optional)' : 'Email'} type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
          <TextField label="Address" value={form.address} onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))} />
        </section>

        <section className="flex flex-col gap-4 border-t border-border pt-5">
          <h3 className="text-title-2 font-semibold text-text">Employment</h3>
          <TextField label="Staff no." mono value={form.staffNumber} onChange={(e) => setForm((f) => ({ ...f, staffNumber: e.target.value }))} />
          <div className="grid grid-cols-2 gap-4">
            <Select label="Job role" value={form.jobRole} onChange={(e) => setForm((f) => ({ ...f, jobRole: e.target.value as JobRole }))} options={jobRoleOptions} />
            <Select label="Type" value={form.employmentType} onChange={(e) => setForm((f) => ({ ...f, employmentType: e.target.value as EmploymentType }))} options={employmentTypeOptions} />
          </div>
          <DatePicker label="Start date" value={form.startDate} onChange={(value) => setForm((f) => ({ ...f, startDate: value }))} />
          {form.jobRole !== 'OFFICE' && (
            <div className="grid grid-cols-2 gap-4">
              <TextField label="Guard licence number" value={form.licenceNumber} onChange={(e) => setForm((f) => ({ ...f, licenceNumber: e.target.value }))} />
              <DatePicker label="Licence expiry" value={form.licenceExpiry} onChange={(value) => setForm((f) => ({ ...f, licenceExpiry: value }))} />
            </div>
          )}
        </section>

        {!isEdit && (
          <Checkbox
            label="Create app login after saving"
            checked={createLogin}
            onChange={(e) => setCreateLogin(e.target.checked)}
          />
        )}
      </div>
    </DetailPanel>
  );
}
