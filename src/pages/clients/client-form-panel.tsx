import { useEffect, useState } from 'react';
import { Button } from '../../components/button';
import { ConfirmDialog } from '../../components/confirm-dialog';
import { DetailPanel } from '../../components/detail-panel';
import { Select } from '../../components/select';
import { TextareaField } from '../../components/textarea-field';
import { TextField } from '../../components/text-field';
import { useToast } from '../../components/toast';
import type { ClientRecord, ClientType } from '../../lib/mock-data';

const typeOptions: { value: ClientType; label: string }[] = [
  { value: 'CORPORATE', label: 'Corporate' },
  { value: 'RESIDENTIAL_ESTATE', label: 'Residential estate' },
  { value: 'PRIVATE_INDIVIDUAL', label: 'Private individual' },
];

const emptyForm = { name: '', type: 'CORPORATE' as ClientType, address: '', contactName: '', phone: '', email: '', notes: '' };

export interface ClientFormPanelProps {
  open: boolean;
  onClose: () => void;
  client?: ClientRecord;
}

// OFC-09 Add or edit client
export function ClientFormPanel({ open, onClose, client }: ClientFormPanelProps) {
  const toast = useToast();
  const isEdit = !!client;
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [deactivateOpen, setDeactivateOpen] = useState(false);

  useEffect(() => {
    if (open) setForm(client ? { ...client } : emptyForm);
  }, [open, client]);

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast.success(isEdit ? 'Client updated' : 'Client added');
      onClose();
    }, 400);
  };

  return (
    <DetailPanel
      open={open}
      onClose={onClose}
      title={isEdit ? `Edit ${client?.name}` : 'Add client'}
      footer={
        <>
          {isEdit && (
            <Button variant="danger" onClick={() => setDeactivateOpen(true)} className="mr-auto">
              Deactivate client
            </Button>
          )}
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button loading={saving} onClick={handleSave}>
            Save client
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <TextField label="Name" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
        <Select label="Type" value={form.type} onChange={(e) => setForm((f) => ({ ...f, type: e.target.value as ClientType }))} options={typeOptions} />
        <TextField label="Address" required value={form.address} onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))} />
        <TextField label="Contact name" required value={form.contactName} onChange={(e) => setForm((f) => ({ ...f, contactName: e.target.value }))} />
        <TextField label="Phone" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
        <TextField label="Email" type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
        <TextareaField label="Notes" value={form.notes} onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))} />
      </div>

      <ConfirmDialog
        open={deactivateOpen}
        onClose={() => setDeactivateOpen(false)}
        onConfirm={() => {
          setDeactivateOpen(false);
          toast.success(`${client?.name} deactivated`);
          onClose();
        }}
        title={`Deactivate ${client?.name}?`}
        description="Their portal users will lose access and their sites will need to move to another client."
        confirmLabel="Deactivate"
        requireReason
      />
    </DetailPanel>
  );
}
