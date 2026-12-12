import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/button';
import { DataTable, type DataTableColumn } from '../../components/data-table';
import { StatusBadge } from '../../components/status-badge';
import { formatDate } from '../../lib/format';
import { deployments, staffFullName, staffMembers, type DeploymentRecord } from '../../lib/mock-data';

const typeLabel: Record<DeploymentRecord['type'], string> = { PERMANENT: 'Permanent', TEMPORARY: 'Temporary' };

const guardName = (staffId: string) => {
  const staff = staffMembers.find((s) => s.id === staffId);
  return staff ? staffFullName(staff) : staffId;
};

export function SiteDeploymentsTab({ siteName }: { siteName: string }) {
  const navigate = useNavigate();
  const rows = deployments.filter((d) => d.site === siteName && d.status === 'ACTIVE');

  const columns: DataTableColumn<DeploymentRecord>[] = [
    { key: 'guard', header: 'Guard', render: (row) => <span className="font-medium text-text">{guardName(row.staffId)}</span> },
    { key: 'type', header: 'Type', render: (row) => typeLabel[row.type] },
    { key: 'from', header: 'From', mono: true, render: (row) => formatDate(row.from) },
    { key: 'to', header: 'To', mono: true, render: (row) => (row.to ? formatDate(row.to) : <span className="text-text-tertiary">Ongoing</span>) },
    { key: 'status', header: 'Status', render: (row) => <StatusBadge enumName="DeploymentStatus" value={row.status} /> },
  ];

  return (
    <div>
      <div className="mb-3 flex justify-end">
        <Button size="sm" variant="secondary" onClick={() => navigate('/deployments')}>
          Manage all deployments
        </Button>
      </div>
      <DataTable columns={columns} rows={rows} getRowId={(r) => r.id} shownCount={rows.length} totalCount={rows.length} emptyTitle="No one deployed here yet" />
    </div>
  );
}
