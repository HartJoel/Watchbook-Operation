import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Button } from '../../components/button';
import { DataTable, type DataTableColumn } from '../../components/data-table';
import { PageHeader } from '../../components/page-header';
import { SeverityBadge } from '../../components/severity-badge';
import { StatusBadge } from '../../components/status-badge';
import { useToast } from '../../components/toast';
import { useDemo } from '../../app/theme/demo-context';
import { formatDateTime } from '../../lib/format';
import { alerts as alertsSeed, type AlertRecord } from '../../lib/mock-data';
import { AlertDetailPanel } from './alert-detail-panel';

function ageMinutes(time: string): number {
  return Math.round((Date.now() - new Date(time).getTime()) / 60_000);
}

function formatAge(minutes: number): string {
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} h ago`;
  return `${Math.floor(hours / 24)} d ago`;
}

// OFC-03 Alerts centre
export function AlertsPage() {
  const toast = useToast();
  const { user } = useDemo();
  const [searchParams, setSearchParams] = useSearchParams();
  const [rows, setRows] = useState<AlertRecord[]>(alertsSeed);
  const [savedFilter, setSavedFilter] = useState<string | undefined>('open');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const openId = searchParams.get('open');
  const openAlert = rows.find((a) => a.id === openId) ?? null;

  const filtered = useMemo(() => {
    if (savedFilter === 'open') return rows.filter((a) => a.status === 'OPEN' || a.status === 'ACKNOWLEDGED');
    if (savedFilter === 'mine') return rows.filter((a) => a.owner === user.name);
    if (savedFilter === 'today') return rows.filter((a) => ageMinutes(a.time) < 24 * 60);
    return rows;
  }, [rows, savedFilter, user.name]);

  const columns: DataTableColumn<AlertRecord>[] = [
    { key: 'severity', header: 'Severity', render: (row) => <SeverityBadge value={row.severity} /> },
    { key: 'type', header: 'Type', render: (row) => row.type },
    { key: 'site', header: 'Site', render: (row) => row.site },
    { key: 'person', header: 'Person', render: (row) => row.person ?? <span className="text-text-tertiary">--</span> },
    { key: 'raised', header: 'Raised', mono: true, render: (row) => `${formatDateTime(row.time)} (${formatAge(ageMinutes(row.time))})` },
    { key: 'status', header: 'Status', render: (row) => <StatusBadge enumName="AlertStatus" value={row.status} /> },
  ];

  const openAlertIds = rows.filter((a) => a.status === 'OPEN').map((a) => a.id);

  return (
    <div>
      <PageHeader breadcrumbs={[{ label: 'Operations' }, { label: 'Alerts' }]} title="Alerts" description="Everything that needs a look, newest first." />

      <DataTable
        columns={columns}
        rows={filtered}
        getRowId={(r) => r.id}
        onRowClick={(r) => setSearchParams({ open: r.id })}
        selectedRowId={openId}
        selectable
        selectedIds={selectedIds}
        onSelectionChange={setSelectedIds}
        bulkActions={
          <Button
            size="sm"
            onClick={() => {
              setRows((prev) => prev.map((a) => (selectedIds.has(a.id) && a.status === 'OPEN' ? { ...a, status: 'ACKNOWLEDGED' } : a)));
              toast.success(`Acknowledged ${selectedIds.size} alert${selectedIds.size === 1 ? '' : 's'}`);
              setSelectedIds(new Set());
            }}
            disabled={![...selectedIds].some((id) => openAlertIds.includes(id))}
          >
            Acknowledge
          </Button>
        }
        savedFilters={[
          { key: 'open', label: 'Open' },
          { key: 'mine', label: 'Mine' },
          { key: 'today', label: 'Today' },
        ]}
        activeSavedFilter={savedFilter}
        onSavedFilterChange={setSavedFilter}
        shownCount={filtered.length}
        totalCount={filtered.length}
        emptyTitle="No alerts here"
        emptyDescription="Nothing matches this filter right now."
      />

      <AlertDetailPanel
        alert={openAlert}
        onClose={() => setSearchParams({})}
        onAcknowledge={(id) => {
          setRows((prev) => prev.map((a) => (a.id === id ? { ...a, status: 'ACKNOWLEDGED' } : a)));
          toast.success('Alert acknowledged');
        }}
        onResolve={(id, reason, note) => {
          setRows((prev) =>
            prev.map((a) =>
              a.id === id
                ? { ...a, status: 'RESOLVED', history: [...a.history, { id: `${id}-r-${Date.now()}`, time: new Date().toISOString(), person: user.name, change: `Resolved: ${reason.replace(/_/g, ' ').toLowerCase()}. ${note}` }] }
                : a,
            ),
          );
          toast.success('Alert resolved');
          setSearchParams({});
        }}
      />
    </div>
  );
}
