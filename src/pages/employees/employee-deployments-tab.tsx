import { DataTable, type DataTableColumn } from '../../components/data-table';
import { StatusBadge } from '../../components/status-badge';
import { formatDate } from '../../lib/format';
import { deployments, type DeploymentRecord } from '../../lib/mock-data';

const typeLabel: Record<DeploymentRecord['type'], string> = { PERMANENT: 'Permanent', TEMPORARY: 'Temporary' };

const columns: DataTableColumn<DeploymentRecord>[] = [
  { key: 'site', header: 'Site', render: (row) => <span className="font-medium text-text">{row.site}</span> },
  { key: 'type', header: 'Type', render: (row) => typeLabel[row.type] },
  { key: 'from', header: 'From', mono: true, render: (row) => formatDate(row.from) },
  { key: 'to', header: 'To', mono: true, render: (row) => (row.to ? formatDate(row.to) : <span className="text-text-tertiary">Ongoing</span>) },
  { key: 'status', header: 'Status', render: (row) => <StatusBadge enumName="DeploymentStatus" value={row.status} /> },
];

export function EmployeeDeploymentsTab({ staffId }: { staffId: string }) {
  const rows = deployments.filter((d) => d.staffId === staffId);

  return (
    <DataTable
      columns={columns}
      rows={rows}
      getRowId={(r) => r.id}
      shownCount={rows.length}
      totalCount={rows.length}
      emptyTitle="No deployments yet"
      emptyDescription="Deployments for this employee will appear here."
    />
  );
}
