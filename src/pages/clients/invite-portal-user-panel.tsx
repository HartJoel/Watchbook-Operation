import { useEffect, useState } from 'react';
import { Button } from '../../components/button';
import { Checkbox } from '../../components/checkbox';
import { DetailPanel } from '../../components/detail-panel';
import { TextField } from '../../components/text-field';
import type { PortalUserRecord } from '../../lib/mock-data';

export interface InvitePortalUserPanelProps {
  open: boolean;
  onClose: () => void;
  sites: { id: string; name: string }[];
  /** When set, the panel edits which sites this user can see instead of inviting someone new. */
  editingUser?: PortalUserRecord;
  onSubmit: (name: string, email: string, siteIds: string[]) => void;
}

export function InvitePortalUserPanel({ open, onClose, sites, editingUser, onSubmit }: InvitePortalUserPanelProps) {
  const isEdit = !!editingUser;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [siteIds, setSiteIds] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    setName(editingUser?.name ?? '');
    setEmail(editingUser?.email ?? '');
    setSiteIds(editingUser?.siteIds ?? []);
  }, [open, editingUser]);

  const toggleSite = (id: string) => {
    setSiteIds((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]));
  };

  const handleSubmit = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      onSubmit(name, email, siteIds);
      onClose();
    }, 400);
  };

  return (
    <DetailPanel
      open={open}
      onClose={onClose}
      title={isEdit ? `Change sites for ${editingUser?.name}` : 'Invite portal user'}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button disabled={!name || !email || siteIds.length === 0} loading={saving} onClick={handleSubmit}>
            {isEdit ? 'Save sites' : 'Send invite'}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <TextField label="Name" value={name} onChange={(e) => setName(e.target.value)} disabled={isEdit} />
        <TextField label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} disabled={isEdit} />
        <div>
          <p className="mb-2 text-label font-medium text-text">Sites visible</p>
          <div className="flex flex-col gap-2">
            {sites.map((site) => (
              <Checkbox key={site.id} label={site.name} checked={siteIds.includes(site.id)} onChange={() => toggleSite(site.id)} />
            ))}
          </div>
        </div>
      </div>
    </DetailPanel>
  );
}
