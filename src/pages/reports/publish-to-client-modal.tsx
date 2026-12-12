import { useState } from 'react';
import { Button } from '../../components/button';
import { Checkbox } from '../../components/checkbox';
import { InlineAlert } from '../../components/inline-alert';
import { Modal } from '../../components/modal';
import { Select } from '../../components/select';
import { clients, sites } from '../../lib/mock-data';

export interface PublishToClientModalProps {
  open: boolean;
  onClose: () => void;
  onPublish: (clientId: string, siteIds: string[]) => void;
}

export function PublishToClientModal({ open, onClose, onPublish }: PublishToClientModalProps) {
  const [clientId, setClientId] = useState(clients[0]?.id ?? '');
  const [siteIds, setSiteIds] = useState<string[]>([]);

  const clientSites = sites.filter((s) => s.client === clients.find((c) => c.id === clientId)?.name);

  const toggleSite = (id: string) => setSiteIds((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]));

  const handlePublish = () => {
    onPublish(clientId, siteIds);
    setSiteIds([]);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Publish to client"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button disabled={siteIds.length === 0} onClick={handlePublish}>
            Publish
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <Select
          label="Client"
          value={clientId}
          onChange={(e) => {
            setClientId(e.target.value);
            setSiteIds([]);
          }}
          options={clients.map((c) => ({ value: c.id, label: c.name }))}
        />
        <div>
          <p className="mb-2 text-label font-medium text-text">Sites included</p>
          <div className="flex flex-col gap-2">
            {clientSites.length === 0 ? (
              <p className="text-body-sm text-text-tertiary">This client has no sites.</p>
            ) : (
              clientSites.map((s) => <Checkbox key={s.id} label={s.name} checked={siteIds.includes(s.id)} onChange={() => toggleSite(s.id)} />)
            )}
          </div>
        </div>
        <InlineAlert tone="info" title="The client will be notified." />
      </div>
    </Modal>
  );
}
