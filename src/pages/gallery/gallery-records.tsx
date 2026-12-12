import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button } from '../../components/button';
import { DataTable, type DataTableColumn, type SortState } from '../../components/data-table';
import { DetailPanel } from '../../components/detail-panel';
import { EvidencePanel } from '../../components/evidence-panel';
import { SiteCard } from '../../components/site-card';
import { StatusBadge } from '../../components/status-badge';
import { Tabs } from '../../components/tabs';
import { Timeline } from '../../components/timeline';
import { useToast } from '../../components/toast';
import { formatDateTime } from '../../lib/format';
import { demoEvidence, demoTimeline, employees, sites, type EmployeeRecord } from '../../lib/mock-data';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-title-2 font-semibold text-text">{title}</h2>
      {children}
    </section>
  );
}

const columns: DataTableColumn<EmployeeRecord>[] = [
  { key: 'name', header: 'Name', sortable: true, render: (row) => <span className="font-medium text-text">{row.name}</span> },
  { key: 'staffNumber', header: 'Staff no.', mono: true, render: (row) => row.staffNumber },
  { key: 'site', header: 'Site', render: (row) => row.site },
  { key: 'shift', header: 'Shift', render: (row) => row.shift },
  { key: 'status', header: 'Status', render: (row) => <StatusBadge enumName="ShiftAssignmentStatus" value={row.status} /> },
  { key: 'lastSeen', header: 'Last seen', mono: true, sortable: true, align: 'right', render: (row) => formatDateTime(row.lastSeen) },
];

export function GalleryRecords() {
  const toast = useToast();
  const [search, setSearch] = useState('');
  const [savedFilter, setSavedFilter] = useState<string | undefined>();
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [sort, setSort] = useState<SortState>({ key: 'name', direction: 'asc' });
  const [openEmployeeId, setOpenEmployeeId] = useState<string | null>(null);
  const [panelTab, setPanelTab] = useState('evidence');

  const rows = useMemo(() => {
    let list = employees.filter((e) => e.name.toLowerCase().includes(search.toLowerCase()) || e.staffNumber.toLowerCase().includes(search.toLowerCase()));
    if (savedFilter === 'on-duty') list = list.filter((e) => e.status === 'CHECKED_IN');
    if (savedFilter === 'no-shows') list = list.filter((e) => e.status === 'NO_SHOW');
    list = [...list].sort((a, b) => {
      const dir = sort.direction === 'asc' ? 1 : -1;
      if (sort.key === 'lastSeen') return dir * (new Date(a.lastSeen).getTime() - new Date(b.lastSeen).getTime());
      return dir * a.name.localeCompare(b.name);
    });
    return list;
  }, [search, savedFilter, sort]);

  const openEmployee = employees.find((e) => e.id === openEmployeeId);

  return (
    <div className="space-y-8">
      <Section title="DataTable">
        <DataTable
          columns={columns}
          rows={rows}
          getRowId={(r) => r.id}
          onRowClick={(r) => setOpenEmployeeId(r.id)}
          selectedRowId={openEmployeeId}
          selectable
          selectedIds={selectedIds}
          onSelectionChange={setSelectedIds}
          bulkActions={
            <Button size="sm" variant="secondary" onClick={() => toast.info(`Messaged ${selectedIds.size} people (demo)`)}>
              Message selected
            </Button>
          }
          sort={sort}
          onSortChange={setSort}
          shownCount={rows.length}
          totalCount={312}
          hasMore
          onLoadMore={() => toast.info('This gallery keeps the same sample rows.')}
          emptyTitle="No employees match"
          emptyDescription="Try a different search or clear the saved filter."
          savedFilters={[
            { key: 'on-duty', label: 'On duty' },
            { key: 'no-shows', label: 'No shows' },
          ]}
          activeSavedFilter={savedFilter}
          onSavedFilterChange={setSavedFilter}
          filterBar={
            <div className="flex h-9 items-center gap-2 rounded-card border border-border-strong bg-surface px-2.5">
              <Search size={14} className="text-text-tertiary" aria-hidden="true" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Name or staff no."
                className="w-44 bg-transparent text-body-sm text-text placeholder:text-text-tertiary outline-none"
              />
            </div>
          }
        />
      </Section>

      <Section title="Site cards">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sites.map((site) => (
            <SiteCard key={site.id} {...site} onClick={() => toast.info(`Opened ${site.name} (demo)`)} />
          ))}
        </div>
      </Section>

      <DetailPanel
        open={!!openEmployee}
        onClose={() => setOpenEmployeeId(null)}
        title={openEmployee?.name ?? ''}
        meta={openEmployee && <StatusBadge enumName="ShiftAssignmentStatus" value={openEmployee.status} />}
        footer={
          <Button variant="secondary" onClick={() => setOpenEmployeeId(null)}>
            Close
          </Button>
        }
      >
        <Tabs
          value={panelTab}
          onChange={setPanelTab}
          items={[
            { value: 'evidence', label: 'Evidence', content: <EvidencePanel {...demoEvidence} /> },
            { value: 'history', label: 'History', content: <Timeline entries={demoTimeline} /> },
          ]}
        />
      </DetailPanel>
    </div>
  );
}
