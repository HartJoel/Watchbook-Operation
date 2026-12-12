import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/button';
import { DataTable, type DataTableColumn } from '../../components/data-table';
import { StatusBadge } from '../../components/status-badge';
import { sites, type SiteRecord } from '../../lib/mock-data';

export interface ClientSitesTabProps {
  clientName: string;
}

const columns: DataTableColumn<SiteRecord>[] = [
  { key: 'name', header: 'Site', render: (row) => <span className="font-medium text-text">{row.name}</span> },
  { key: 'address', header: 'Address', render: (row) => <span className="text-text-secondary">{row.address}</span> },
  { key: 'supervisors', header: 'Supervisor', render: (row) => (row.supervisors.length > 0 ? row.supervisors.join(', ') : <span className="text-text-tertiary">None assigned</span>) },
  { key: 'status', header: 'Status', render: (row) => <StatusBadge enumName="SiteStatus" value={row.status} /> },
];

export function ClientSitesTab({ clientName }: ClientSitesTabProps) {
  const navigate = useNavigate();
  const rows = sites.filter((s) => s.client === clientName);

  return (
    <div>
      <div className="mb-3 flex justify-end">
        <Button size="sm" onClick={() => navigate('/sites/new')}>
          Add site
        </Button>
      </div>
      <DataTable
        columns={columns}
        rows={rows}
        getRowId={(r) => r.id}
        onRowClick={(r) => navigate(`/sites/${r.id}`)}
        shownCount={rows.length}
        totalCount={rows.length}
        emptyTitle="No sites yet"
        emptyDescription="Add the first site for this client."
      />
    </div>
  );
}
