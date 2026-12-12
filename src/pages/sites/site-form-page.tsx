import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '../../components/button';
import { Combobox } from '../../components/combobox';
import { ConfirmDialog } from '../../components/confirm-dialog';
import { PageHeader } from '../../components/page-header';
import { PinRadiusMap } from '../../components/pin-radius-map';
import { TextareaField } from '../../components/textarea-field';
import { TextField } from '../../components/text-field';
import { useToast } from '../../components/toast';
import { clients, sites } from '../../lib/mock-data';

// OFC-12 Add or edit site
export function SiteFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const existing = useMemo(() => sites.find((s) => s.id === id), [id]);
  const isEdit = !!existing;

  const [name, setName] = useState(existing?.name ?? '');
  const [client, setClient] = useState(existing?.client ?? '');
  const [address, setAddress] = useState(existing?.address ?? '');
  const [radius, setRadius] = useState(existing?.radiusMeters ?? 100);
  const [postInstructions, setPostInstructions] = useState(existing?.postInstructions ?? '');
  const [saving, setSaving] = useState(false);
  const [deactivateOpen, setDeactivateOpen] = useState(false);
  const [status, setStatus] = useState(existing?.status ?? 'ACTIVE');

  const clientOptions = clients.map((c) => ({ value: c.name, label: c.name }));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast.success(isEdit ? 'Site updated' : 'Site added');
      navigate(isEdit ? `/sites/${id}` : '/sites');
    }, 400);
  };

  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: 'Sites', to: '/sites' }, { label: isEdit ? existing!.name : 'Add site' }]}
        title={isEdit ? `Edit ${existing!.name}` : 'Add site'}
        actions={
          isEdit && (
            <Button variant={status === 'ACTIVE' ? 'danger' : 'secondary'} onClick={() => setDeactivateOpen(true)}>
              {status === 'ACTIVE' ? 'Deactivate' : 'Reactivate'}
            </Button>
          )
        }
      />

      <form className="flex max-w-2xl flex-col gap-5" onSubmit={handleSave}>
        <TextField label="Name" required value={name} onChange={(e) => setName(e.target.value)} />
        <Combobox label="Client" placeholder="Search clients..." options={clientOptions} value={client} onChange={setClient} />
        <TextField label="Address" required value={address} onChange={(e) => setAddress(e.target.value)} />

        <div>
          <p className="mb-1.5 text-label font-medium text-text">Site area</p>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <PinRadiusMap radiusMeters={radius} onRadiusChange={setRadius} className="w-full max-w-xs" />
            <div className="w-32">
              <TextField label="Radius (m)" type="number" mono value={radius} onChange={(e) => setRadius(Number(e.target.value))} />
            </div>
          </div>
          <p className="mt-1.5 text-body-sm text-text-tertiary">Guards must be inside this circle to check in.</p>
        </div>

        <TextareaField
          label="Post instructions"
          hint="Shown to guards on duty at this site. They can read it but not edit it."
          value={postInstructions}
          onChange={(e) => setPostInstructions(e.target.value)}
        />

        <div className="flex gap-2">
          <Button type="submit" loading={saving}>
            Save site
          </Button>
          <Button type="button" variant="secondary" onClick={() => navigate(isEdit ? `/sites/${id}` : '/sites')}>
            Cancel
          </Button>
        </div>
      </form>

      <ConfirmDialog
        open={deactivateOpen}
        onClose={() => setDeactivateOpen(false)}
        onConfirm={() => {
          setStatus((s) => (s === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE'));
          setDeactivateOpen(false);
          toast.success(status === 'ACTIVE' ? 'Site deactivated' : 'Site reactivated');
        }}
        title={status === 'ACTIVE' ? `Deactivate ${existing?.name}?` : `Reactivate ${existing?.name}?`}
        description={status === 'ACTIVE' ? 'Guards will no longer be able to check in at this site.' : 'Guards will be able to check in at this site again.'}
        confirmLabel={status === 'ACTIVE' ? 'Deactivate' : 'Reactivate'}
        requireReason={status === 'ACTIVE'}
        tone={status === 'ACTIVE' ? 'danger' : 'primary'}
      />
    </div>
  );
}
