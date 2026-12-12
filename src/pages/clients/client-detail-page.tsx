import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Button } from '../../components/button';
import { PageHeader } from '../../components/page-header';
import { StatusBadge } from '../../components/status-badge';
import { Tabs } from '../../components/tabs';
import { clients } from '../../lib/mock-data';
import { SysErrorPage } from '../sys/sys-error-page';
import { ClientFormPanel } from './client-form-panel';
import { ClientPortalUsersTab } from './client-portal-users-tab';
import { ClientReportsTab } from './client-reports-tab';
import { ClientSitesTab } from './client-sites-tab';

// OFC-10 Client detail
export function ClientDetailPage() {
  const { id } = useParams();
  const [tab, setTab] = useState('sites');
  const [editOpen, setEditOpen] = useState(false);
  const client = clients.find((c) => c.id === id);

  if (!client) return <SysErrorPage variant="not-found" />;

  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: 'Clients and sites' }, { label: 'Clients', to: '/clients' }, { label: client.name }]}
        title={client.name}
        description={client.contactName}
        actions={
          <>
            <StatusBadge enumName="ClientStatus" value={client.status} />
            <Button variant="secondary" onClick={() => setEditOpen(true)}>
              Edit client
            </Button>
          </>
        }
      />

      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { value: 'sites', label: 'Sites', content: <ClientSitesTab clientName={client.name} /> },
          { value: 'portal-users', label: 'Portal users', content: <ClientPortalUsersTab clientId={client.id} /> },
          { value: 'reports', label: 'Published reports', content: <ClientReportsTab clientId={client.id} /> },
        ]}
      />

      <ClientFormPanel open={editOpen} onClose={() => setEditOpen(false)} client={client} />
    </div>
  );
}
