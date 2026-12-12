import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/button';
import { DataTable, type DataTableColumn, type SortState } from '../../components/data-table';
import { PageHeader } from '../../components/page-header';
import { StatusBadge } from '../../components/status-badge';
import { clientPortalUsers, clients, sites, type ClientRecord } from '../../lib/mock-data';
import { ClientFormPanel } from './client-form-panel';

const columns: DataTableColumn<ClientRecord>[] = [
  { key: 'name', header: 'Client', sortable: true, render: (row) => <span className="font-medium text-text">{row.name}</span> },
  { key: 'contactName', header: 'Contact', render: (row) => row.contactName },
  { key: 'sites', header: 'Sites', align: 'right', mono: true, render: (row) => sites.filter((s) => s.client === row.name).length },
  { key: 'portalUsers', header: 'Portal users', align: 'right', mono: true, render: (row) => clientPortalUsers.filter((u) => u.clientId === row.id).length },
  { key: 'status', header: 'Status', render: (row) => <StatusBadge enumName="ClientStatus" value={row.status} /> },
];

// OFC-08 Clients
export function ClientsListPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [savedFilter, setSavedFilter] = useState<string | undefined>();
  const [sort, setSort] = useState<SortState>({ key: 'name', direction: 'asc' });
  const [addOpen, setAddOpen] = useState(false);

  const rows = useMemo(() => {
    let list = clients.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.contactName.toLowerCase().includes(search.toLowerCase()));
    if (savedFilter === 'active') list = list.filter((c) => c.status === 'ACTIVE');
    if (savedFilter === 'inactive') list = list.filter((c) => c.status === 'INACTIVE');
    list = [...list].sort((a, b) => (sort.direction === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)));
    return list;
  }, [search, savedFilter, sort]);

  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: 'Clients and sites' }, { label: 'Clients' }]}
        title="Clients"
        description="Everyone Ikenga Guard Services provides security for."
        actions={<Button onClick={() => setAddOpen(true)}>Add client</Button>}
      />

      <DataTable
        columns={columns}
        rows={rows}
        getRowId={(r) => r.id}
        onRowClick={(r) => navigate(`/clients/${r.id}`)}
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
        emptyTitle="No clients match"
        emptyDescription="Try a different search or clear the saved filter."
        filterBar={
          <div className="flex h-9 items-center gap-2 rounded-card border border-border-strong bg-surface px-2.5">
            <Search size={14} className="text-text-tertiary" aria-hidden="true" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Client or contact"
              className="w-48 bg-transparent text-body-sm text-text placeholder:text-text-tertiary outline-none"
            />
          </div>
        }
      />

      <ClientFormPanel open={addOpen} onClose={() => setAddOpen(false)} />
    </div>
  );
}
