import { DataTable, type DataTableColumn } from '../../components/data-table';
import { GeofenceResultTag } from '../../components/geofence-result-tag';
import { StatusBadge } from '../../components/status-badge';
import { formatDateTime, formatTime } from '../../lib/format';
import { attendanceRecords, type AttendanceRecord } from '../../lib/mock-data';

const columns: DataTableColumn<AttendanceRecord>[] = [
  { key: 'date', header: 'Date', mono: true, render: (row) => formatDateTime(row.checkIn) },
  { key: 'checkIn', header: 'Check in', mono: true, render: (row) => formatTime(row.checkIn) },
  { key: 'checkOut', header: 'Check out', mono: true, render: (row) => (row.checkOut ? formatTime(row.checkOut) : <span className="text-text-tertiary">--</span>) },
  { key: 'arrival', header: 'Arrival', render: (row) => <StatusBadge enumName="ArrivalStatus" value={row.arrivalStatus} /> },
  { key: 'geofence', header: 'Location', render: (row) => <GeofenceResultTag value={row.geofenceResult} /> },
];

export function EmployeeAttendanceTab({ staffId }: { staffId: string }) {
  const rows = attendanceRecords.filter((a) => a.staffId === staffId);

  return (
    <DataTable
      columns={columns}
      rows={rows}
      getRowId={(r) => r.id}
      shownCount={rows.length}
      totalCount={rows.length}
      emptyTitle="No attendance recorded yet"
      emptyDescription="Check-ins and check-outs for this employee will appear here."
    />
  );
}
