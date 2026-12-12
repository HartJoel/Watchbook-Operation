import { useState } from 'react';
import { DataTable, type DataTableColumn } from '../../components/data-table';
import { StatusBadge } from '../../components/status-badge';
import { formatDate, formatTime } from '../../lib/format';
import { shifts, type ShiftRecord } from '../../lib/mock-data';
import { ShiftDetailPanel } from './shift-detail-panel';

export interface SiteShiftsTabProps {
  siteId: string;
  siteName: string;
}

export function SiteShiftsTab({ siteId, siteName }: SiteShiftsTabProps) {
  const rows = shifts.filter((s) => s.siteId === siteId);
  const [openShift, setOpenShift] = useState<ShiftRecord | null>(null);

  const columns: DataTableColumn<ShiftRecord>[] = [
    { key: 'date', header: 'Date', mono: true, render: (row) => formatDate(row.date) },
    { key: 'time', header: 'Time', mono: true, render: (row) => `${formatTime(`${row.date}T${row.startTime}:00`)} - ${formatTime(`${row.date}T${row.endTime}:00`)}` },
    { key: 'guards', header: 'Guards', align: 'right', mono: true, render: (row) => row.assignedGuards.length },
    { key: 'status', header: 'Status', render: (row) => <StatusBadge enumName="ShiftStatus" value={row.status} /> },
    { key: 'handover', header: 'Handover', render: (row) => <StatusBadge enumName="HandoverStatus" value={row.handoverStatus} /> },
  ];

  return (
    <div>
      <DataTable
        columns={columns}
        rows={rows}
        getRowId={(r) => r.id}
        onRowClick={setOpenShift}
        shownCount={rows.length}
        totalCount={rows.length}
        emptyTitle="No shifts yet"
        emptyDescription="Shifts for this site will appear here once the roster is built."
      />
      <ShiftDetailPanel shift={openShift} siteName={siteName} onClose={() => setOpenShift(null)} />
    </div>
  );
}
