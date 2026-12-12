import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DataTable, type DataTableColumn, type SortState } from '../../components/data-table';
import { DatePicker } from '../../components/date-picker';
import { PageHeader } from '../../components/page-header';
import { SeverityBadge } from '../../components/severity-badge';
import { StatusBadge } from '../../components/status-badge';
import { formatDateTime } from '../../lib/format';
import { clients, incidents, sites, type IncidentRecord } from '../../lib/mock-data';
import { categoryMeta } from './incident-category';

// OFC-25 Incidents register
export function IncidentsPage() {
  const navigate = useNavigate();
  const [siteFilter, setSiteFilter] = useState('');
  const [clientFilter, setClientFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [severityFilter, setSeverityFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [savedFilter, setSavedFilter] = useState<string | undefined>();
  const [sort, setSort] = useState<SortState>({ key: 'time', direction: 'desc' });

  const rows = useMemo(() => {
    let list = incidents;
    if (siteFilter) list = list.filter((i) => i.site === siteFilter);
    if (clientFilter) list = list.filter((i) => i.client === clientFilter);
    if (categoryFilter) list = list.filter((i) => i.category === categoryFilter);
    if (severityFilter) list = list.filter((i) => i.severity === severityFilter);
    if (statusFilter) list = list.filter((i) => i.status === statusFilter);
    if (dateFilter) list = list.filter((i) => i.time.slice(0, 10) === dateFilter);
    if (savedFilter === 'open-critical') list = list.filter((i) => i.severity === 'CRITICAL' && i.status !== 'RESOLVED' && i.status !== 'CLOSED');
    if (savedFilter === 'unassigned') list = list.filter((i) => !i.owner);
    if (savedFilter === 'shared') list = list.filter((i) => i.visibleToClient);
    return [...list].sort((a, b) => (sort.direction === 'asc' ? 1 : -1) * (new Date(a.time).getTime() - new Date(b.time).getTime()));
  }, [siteFilter, clientFilter, categoryFilter, severityFilter, statusFilter, dateFilter, savedFilter, sort]);

  const columns: DataTableColumn<IncidentRecord>[] = [
    { key: 'code', header: 'Reference', mono: true, render: (row) => row.code },
    { key: 'severity', header: 'Severity', render: (row) => <SeverityBadge value={row.severity} /> },
    {
      key: 'category',
      header: 'Category',
      render: (row) => {
        const meta = categoryMeta[row.category];
        return (
          <span className="flex items-center gap-1.5">
            <meta.icon size={14} className="text-text-tertiary" aria-hidden="true" />
            {meta.label}
          </span>
        );
      },
    },
    { key: 'site', header: 'Site', render: (row) => row.site },
    { key: 'client', header: 'Client', render: (row) => row.client },
    { key: 'reportedBy', header: 'Reported by', render: (row) => row.reportedBy },
    { key: 'time', header: 'Time', mono: true, sortable: true, render: (row) => formatDateTime(row.time) },
    { key: 'status', header: 'Status', render: (row) => <StatusBadge enumName="IncidentStatus" value={row.status} /> },
    { key: 'owner', header: 'Owner', render: (row) => row.owner ?? <span className="text-text-tertiary">Unassigned</span> },
    {
      key: 'shared',
      header: '',
      render: (row) => (row.visibleToClient ? <span className="rounded-badge bg-tone-active-tint px-2 py-0.5 text-caption font-medium text-tone-active-fg">Shared with client</span> : null),
    },
  ];

  return (
    <div>
      <PageHeader breadcrumbs={[{ label: 'Operations' }, { label: 'Incidents' }]} title="Incidents" description="Every incident reported, from first report to close." />

      <DataTable
        columns={columns}
        rows={rows}
        getRowId={(r) => r.id}
        onRowClick={(r) => navigate(`/incidents/${r.id}`)}
        sort={sort}
        onSortChange={setSort}
        shownCount={rows.length}
        totalCount={rows.length}
        savedFilters={[
          { key: 'open-critical', label: 'Open critical' },
          { key: 'unassigned', label: 'Unassigned' },
          { key: 'shared', label: 'Shared with clients' },
        ]}
        activeSavedFilter={savedFilter}
        onSavedFilterChange={setSavedFilter}
        emptyTitle="No incidents match"
        emptyDescription="Try a different filter."
        filterBar={
          <>
            <select value={siteFilter} onChange={(e) => setSiteFilter(e.target.value)} className="h-9 rounded-card border border-border-strong bg-surface px-2.5 text-body-sm text-text">
              <option value="">All sites</option>
              {sites.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
            <select value={clientFilter} onChange={(e) => setClientFilter(e.target.value)} className="h-9 rounded-card border border-border-strong bg-surface px-2.5 text-body-sm text-text">
              <option value="">All clients</option>
              {clients.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
            <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="h-9 rounded-card border border-border-strong bg-surface px-2.5 text-body-sm text-text">
              <option value="">All categories</option>
              {Object.entries(categoryMeta).map(([value, meta]) => (
                <option key={value} value={value}>
                  {meta.label}
                </option>
              ))}
            </select>
            <select value={severityFilter} onChange={(e) => setSeverityFilter(e.target.value)} className="h-9 rounded-card border border-border-strong bg-surface px-2.5 text-body-sm text-text">
              <option value="">All severities</option>
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
              <option value="CRITICAL">Critical</option>
            </select>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="h-9 rounded-card border border-border-strong bg-surface px-2.5 text-body-sm text-text">
              <option value="">All statuses</option>
              <option value="SUBMITTED">Submitted</option>
              <option value="ACKNOWLEDGED">Acknowledged</option>
              <option value="UNDER_INVESTIGATION">Under investigation</option>
              <option value="RESOLVED">Resolved</option>
              <option value="CLOSED">Closed</option>
            </select>
            <DatePicker label="Date" value={dateFilter} onChange={setDateFilter} />
          </>
        }
      />
    </div>
  );
}
