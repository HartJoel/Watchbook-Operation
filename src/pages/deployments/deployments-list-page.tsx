import { useMemo, useState } from 'react';
import { Button } from '../../components/button';
import { ConfirmDialog } from '../../components/confirm-dialog';
import { DataTable, type DataTableColumn } from '../../components/data-table';
import { PageHeader } from '../../components/page-header';
import { StatusBadge } from '../../components/status-badge';
import { useToast } from '../../components/toast';
import { formatDate } from '../../lib/format';
import { deployments as deploymentsSeed, staffFullName, staffMembers, type DeploymentRecord } from '../../lib/mock-data';
import { NewDeploymentPanel } from './new-deployment-panel';
import { TransferDeploymentPanel } from './transfer-deployment-panel';

const typeLabel: Record<DeploymentRecord['type'], string> = { PERMANENT: 'Permanent', TEMPORARY: 'Temporary' };

const guardName = (staffId: string) => {
  const staff = staffMembers.find((s) => s.id === staffId);
  return staff ? staffFullName(staff) : staffId;
};

// OFC-16 Deployments
export function DeploymentsListPage() {
  const toast = useToast();
  const [rows, setRows] = useState<DeploymentRecord[]>(deploymentsSeed);
  const [newOpen, setNewOpen] = useState(false);
  const [ending, setEnding] = useState<DeploymentRecord | null>(null);
  const [transferring, setTransferring] = useState<DeploymentRecord | null>(null);

  const bySite = useMemo(() => {
    const groups = new Map<string, DeploymentRecord[]>();
    for (const d of rows.filter((d) => d.status === 'ACTIVE')) {
      groups.set(d.site, [...(groups.get(d.site) ?? []), d]);
    }
    return Array.from(groups.entries());
  }, [rows]);

  const columns: DataTableColumn<DeploymentRecord>[] = [
    { key: 'guard', header: 'Guard', render: (row) => <span className="font-medium text-text">{guardName(row.staffId)}</span> },
    { key: 'type', header: 'Type', render: (row) => typeLabel[row.type] },
    { key: 'from', header: 'From', mono: true, render: (row) => formatDate(row.from) },
    { key: 'to', header: 'To', mono: true, render: (row) => (row.to ? formatDate(row.to) : <span className="text-text-tertiary">Ongoing</span>) },
    { key: 'status', header: 'Status', render: (row) => <StatusBadge enumName="DeploymentStatus" value={row.status} /> },
    {
      key: 'actions',
      header: '',
      align: 'right',
      render: (row) => (
        <div className="flex justify-end gap-1">
          <Button variant="ghost" size="sm" onClick={() => setTransferring(row)}>
            Transfer
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setEnding(row)}>
            End
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader breadcrumbs={[{ label: 'Planning' }, { label: 'Deployments' }]} title="Deployments" description="Who is deployed where, permanently or temporarily." actions={<Button onClick={() => setNewOpen(true)}>New deployment</Button>} />

      <div className="flex flex-col gap-6">
        {bySite.length === 0 ? (
          <p className="text-body-sm text-text-tertiary">No active deployments.</p>
        ) : (
          bySite.map(([site, siteDeployments]) => (
            <div key={site}>
              <h2 className="mb-2 text-title-2 font-semibold text-text">{site}</h2>
              <DataTable columns={columns} rows={siteDeployments} getRowId={(r) => r.id} shownCount={siteDeployments.length} totalCount={siteDeployments.length} />
            </div>
          ))
        )}
      </div>

      <NewDeploymentPanel
        open={newOpen}
        onClose={() => setNewOpen(false)}
        onCreate={(deployment) => {
          setRows((prev) => [...prev, { ...deployment, id: `dep-${Date.now()}`, status: 'ACTIVE' }]);
          toast.success(`Deployed ${guardName(deployment.staffId)} to ${deployment.site}`);
        }}
      />

      <TransferDeploymentPanel
        deployment={transferring}
        guardName={transferring ? guardName(transferring.staffId) : ''}
        onClose={() => setTransferring(null)}
        onTransfer={(newSite, effectiveDate) => {
          if (!transferring) return;
          setRows((prev) => [
            ...prev.map((d) => (d.id === transferring.id ? { ...d, status: 'TRANSFERRED' as const, to: effectiveDate } : d)),
            { id: `dep-${Date.now()}`, staffId: transferring.staffId, site: newSite, type: transferring.type, from: effectiveDate, to: null, status: 'ACTIVE' },
          ]);
          toast.success(`Transferred ${guardName(transferring.staffId)} to ${newSite}`);
          setTransferring(null);
        }}
      />

      <ConfirmDialog
        open={!!ending}
        onClose={() => setEnding(null)}
        onConfirm={() => {
          setRows((prev) => prev.map((d) => (d.id === ending?.id ? { ...d, status: 'ENDED' } : d)));
          toast.info(`Ended ${ending ? guardName(ending.staffId) : ''}'s deployment`);
          setEnding(null);
        }}
        title={`End ${ending ? guardName(ending.staffId) : ''}'s deployment?`}
        description={`They'll no longer be deployed to ${ending?.site}.`}
        confirmLabel="End deployment"
      />
    </div>
  );
}
