import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/button';
import { DataTable, type DataTableColumn, type SortState } from '../../components/data-table';
import { PageHeader } from '../../components/page-header';
import { StatusBadge } from '../../components/status-badge';
import { sites, type SiteRecord } from '../../lib/mock-data';

const columns: DataTableColumn<SiteRecord>[] = [
  { key: 'name', header: 'Site', sortable: true, render: (row) => <span className="font-medium text-text">{row.name}</span> },
  { key: 'client', header: 'Client', render: (row) => row.client },
  { key: 'address', header: 'Address', render: (row) => <span className="text-text-secondary">{row.address}</span> },
  { key: 'supervisors', header: 'Supervisors', render: (row) => (row.supervisors.length > 0 ? row.supervisors.join(', ') : <span className="text-text-tertiary">None assigned</span>) },
  { key: 'guardsPerShift', header: 'Guards per shift', mono: true, render: (row) => `${row.guardsPerShift.day} day / ${row.guardsPerShift.night} night` },
  { key: 'status', header: 'Status', render: (row) => <StatusBadge enumName="SiteStatus" value={row.status} /> },
];

// OFC-11 Sites
export function SitesListPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [savedFilter, setSavedFilter] = useState<string | undefined>();
  const [sort, setSort] = useState<SortState>({ key: 'name', direction: 'asc' });

  const rows = useMemo(() => {
    let list = sites.filter(
      (s) => s.name.toLowerCase().includes(search.toLowerCase()) || s.client.toLowerCase().includes(search.toLowerCase()) || s.address.toLowerCase().includes(search.toLowerCase()),
    );
    if (savedFilter === 'active') list = list.filter((s) => s.status === 'ACTIVE');
    if (savedFilter === 'inactive') list = list.filter((s) => s.status === 'INACTIVE');
    list = [...list].sort((a, b) => sort.direction === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name));
    return list;
  }, [search, savedFilter, sort]);

  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: 'Clients and sites' }, { label: 'Sites' }]}
        title="Sites"
        description="Every site under guard, and who supervises it."
        actions={<Button onClick={() => navigate('/sites/new')}>Add site</Button>}
      />

      <DataTable
        columns={columns}
        rows={rows}
        getRowId={(r) => r.id}
        onRowClick={(r) => navigate(`/sites/${r.id}`)}
        sort={sort}
        onSortChange={setSort}
        shownCount={rows.length}
        totalCount={rows.length}
        savedFilters={[
          { key: 'active', label: 'Active' },
          { key: 'inactive', label: 'Inactive' },
        ]}
        activeSavedFilter={savedFilter}
        onSavedFilterChange={setSavedFilter}
        emptyTitle="No sites match"
        emptyDescription="Try a different search or clear the saved filter."
        filterBar={
          <div className="flex h-9 items-center gap-2 rounded-card border border-border-strong bg-surface px-2.5">
            <Search size={14} className="text-text-tertiary" aria-hidden="true" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Site, client or address"
              className="w-48 bg-transparent text-body-sm text-text placeholder:text-text-tertiary outline-none"
            />
          </div>
        }
      />
    </div>
  );
}
