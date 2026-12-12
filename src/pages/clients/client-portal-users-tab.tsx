import { useState } from 'react';
import { Button } from '../../components/button';
import { ConfirmDialog } from '../../components/confirm-dialog';
import { DataTable, type DataTableColumn } from '../../components/data-table';
import { StatusBadge } from '../../components/status-badge';
import { useToast } from '../../components/toast';
import { formatDateTime } from '../../lib/format';
import { clientPortalUsers, sites, type PortalUserRecord } from '../../lib/mock-data';
import { InvitePortalUserPanel } from './invite-portal-user-panel';

export interface ClientPortalUsersTabProps {
  clientId: string;
}

export function ClientPortalUsersTab({ clientId }: ClientPortalUsersTabProps) {
  const toast = useToast();
  const [users, setUsers] = useState<PortalUserRecord[]>(() => clientPortalUsers.filter((u) => u.clientId === clientId));
  const [inviteOpen, setInviteOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<PortalUserRecord | undefined>();
  const [revoking, setRevoking] = useState<PortalUserRecord | null>(null);

  const siteOptions = sites.map((s) => ({ id: s.id, name: s.name }));

  const siteNames = (siteIds: string[]) => siteIds.map((id) => sites.find((s) => s.id === id)?.name ?? id).join(', ');

  const columns: DataTableColumn<PortalUserRecord>[] = [
    { key: 'name', header: 'Name', render: (row) => <span className="font-medium text-text">{row.name}</span> },
    { key: 'email', header: 'Email', render: (row) => row.email },
    { key: 'sites', header: 'Sites visible', render: (row) => siteNames(row.siteIds) },
    { key: 'lastSignIn', header: 'Last sign-in', mono: true, render: (row) => (row.lastSignIn ? formatDateTime(row.lastSignIn) : <span className="text-text-tertiary">Never</span>) },
    { key: 'status', header: 'Status', render: (row) => <StatusBadge enumName="PortalUserStatus" value={row.status} /> },
    {
      key: 'actions',
      header: '',
      align: 'right',
      render: (row) => (
        <div className="flex justify-end gap-1">
          <Button variant="ghost" size="sm" onClick={() => setEditingUser(row)}>
            Change sites
          </Button>
          {row.status === 'ACTIVE' && (
            <Button variant="ghost" size="sm" onClick={() => setRevoking(row)}>
              Revoke access
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="mb-3 flex justify-end">
        <Button size="sm" onClick={() => setInviteOpen(true)}>
          Invite portal user
        </Button>
      </div>

      <DataTable columns={columns} rows={users} getRowId={(r) => r.id} shownCount={users.length} totalCount={users.length} emptyTitle="No portal users yet" emptyDescription="Invite someone from this client to see their reports and activity." />

      <InvitePortalUserPanel
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        sites={siteOptions}
        onSubmit={(name, email, siteIds) => {
          setUsers((prev) => [...prev, { id: `pu-${Date.now()}`, clientId, name, email, siteIds, lastSignIn: null, status: 'ACTIVE' }]);
          toast.success(`Invited ${name}`);
        }}
      />

      <InvitePortalUserPanel
        open={!!editingUser}
        onClose={() => setEditingUser(undefined)}
        sites={siteOptions}
        editingUser={editingUser}
        onSubmit={(_name, _email, siteIds) => {
          setUsers((prev) => prev.map((u) => (u.id === editingUser?.id ? { ...u, siteIds } : u)));
          toast.success('Sites updated');
        }}
      />

      <ConfirmDialog
        open={!!revoking}
        onClose={() => setRevoking(null)}
        onConfirm={() => {
          setUsers((prev) => prev.map((u) => (u.id === revoking?.id ? { ...u, status: 'REVOKED' } : u)));
          toast.info(`Revoked ${revoking?.name}'s access`);
          setRevoking(null);
        }}
        title={`Revoke ${revoking?.name}'s access?`}
        description="They'll no longer be able to sign in to the client portal."
        confirmLabel="Revoke access"
      />
    </div>
  );
}
