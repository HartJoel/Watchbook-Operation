import { useState } from 'react';
import { DataTable, type DataTableColumn } from '../../components/data-table';
import { StatusBadge } from '../../components/status-badge';
import { formatDate, formatTime } from '../../lib/format';
import { patrolRoutes, patrolRuns, sites, staffFullName, staffMembers, type PatrolRunRecord } from '../../lib/mock-data';
import { RunDetailPanel } from './run-detail-panel';

const columns: DataTableColumn<PatrolRunRecord>[] = [
  { key: 'date', header: 'Date', mono: true, render: (row) => formatDate(row.date) },
  { key: 'site', header: 'Site', render: (row) => sites.find((s) => s.id === row.siteId)?.name ?? row.siteId },
  {
    key: 'route',
    header: 'Route',
    render: (row) => {
      const route = patrolRoutes.find((r) => r.id === row.routeId);
      return route ? `${route.name} (v${route.version})` : row.routeId;
    },
  },
  {
    key: 'guard',
    header: 'Guard',
    render: (row) => {
      const staff = staffMembers.find((s) => s.id === row.staffId);
      return staff ? staffFullName(staff) : row.staffId;
    },
  },
  { key: 'window', header: 'Window', mono: true, render: (row) => `${formatTime(row.windowStart)}–${formatTime(row.windowEnd)}` },
  {
    key: 'progress',
    header: 'Progress',
    render: (row) => {
      const done = row.scans.filter((s) => s.scannedAt).length;
      const total = row.scans.length;
      return (
        <div className="flex items-center gap-2">
          <span className="font-mono text-body-sm text-text">
            {done} of {total}
          </span>
          <div className="h-1.5 w-16 overflow-hidden rounded-full bg-surface-sunken">
            <div className="h-full bg-tone-active-fg" style={{ width: `${total > 0 ? (done / total) * 100 : 0}%` }} />
          </div>
        </div>
      );
    },
  },
  { key: 'status', header: 'Status', render: (row) => <StatusBadge enumName="PatrolRunStatus" value={row.status} /> },
];

export function PatrolRunsTab() {
  const [openRun, setOpenRun] = useState<PatrolRunRecord | null>(null);

  return (
    <div>
      <DataTable
        columns={columns}
        rows={patrolRuns}
        getRowId={(r) => r.id}
        onRowClick={setOpenRun}
        shownCount={patrolRuns.length}
        totalCount={patrolRuns.length}
        emptyTitle="No patrol runs yet"
      />
      <RunDetailPanel run={openRun} onClose={() => setOpenRun(null)} />
    </div>
  );
}
