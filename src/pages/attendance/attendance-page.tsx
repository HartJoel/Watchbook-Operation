import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DataTable, type DataTableColumn } from '../../components/data-table';
import { DateRangePicker, type DateRange } from '../../components/date-range-picker';
import { GeofenceResultTag } from '../../components/geofence-result-tag';
import { PageHeader } from '../../components/page-header';
import { StatusBadge } from '../../components/status-badge';
import { useToast } from '../../components/toast';
import { fromIsoDate } from '../../lib/calendar';
import { formatDate, formatTime } from '../../lib/format';
import { sites, staffFullName, staffMembers, attendanceRecords as attendanceSeed, type AttendanceRecord } from '../../lib/mock-data';
import { AttendanceDetailPanel } from './attendance-detail-panel';

// OFC-19 Attendance register
export function AttendancePage() {
  const toast = useToast();
  const [searchParams, setSearchParams] = useSearchParams();
  const [rows, setRows] = useState<AttendanceRecord[]>(attendanceSeed);
  const [range, setRange] = useState<DateRange>({});
  const [siteFilter, setSiteFilter] = useState('');
  const [guardFilter, setGuardFilter] = useState('');
  const [arrivalFilter, setArrivalFilter] = useState('');

  const openId = searchParams.get('open');
  const openRecord = rows.find((r) => r.id === openId) ?? null;

  const filtered = useMemo(() => {
    let list = rows;
    if (siteFilter) list = list.filter((r) => r.site === siteFilter);
    if (guardFilter) list = list.filter((r) => r.staffId === guardFilter);
    if (arrivalFilter) list = list.filter((r) => r.arrivalStatus === arrivalFilter);
    if (range.start) list = list.filter((r) => new Date(r.checkIn) >= fromIsoDate(range.start!));
    if (range.end) list = list.filter((r) => new Date(r.checkIn) <= new Date(fromIsoDate(range.end!).getTime() + 86_400_000));
    return [...list].sort((a, b) => new Date(b.checkIn).getTime() - new Date(a.checkIn).getTime());
  }, [rows, siteFilter, guardFilter, arrivalFilter, range]);

  const guardName = (staffId: string) => {
    const staff = staffMembers.find((s) => s.id === staffId);
    return staff ? staffFullName(staff) : staffId;
  };

  const columns: DataTableColumn<AttendanceRecord>[] = [
    { key: 'date', header: 'Date', mono: true, render: (row) => formatDate(row.checkIn) },
    { key: 'guard', header: 'Guard', render: (row) => <span className="font-medium text-text">{guardName(row.staffId)}</span> },
    { key: 'site', header: 'Site', render: (row) => row.site },
    { key: 'shift', header: 'Shift', render: (row) => row.shift },
    { key: 'in', header: 'In', mono: true, render: (row) => formatTime(row.checkIn) },
    { key: 'out', header: 'Out', mono: true, render: (row) => (row.checkOut ? formatTime(row.checkOut) : <span className="text-text-tertiary">--</span>) },
    { key: 'arrival', header: 'Arrival', render: (row) => <StatusBadge enumName="ArrivalStatus" value={row.arrivalStatus} /> },
    { key: 'geofence', header: 'Location', render: (row) => <GeofenceResultTag value={row.geofenceResult} /> },
    {
      key: 'corrected',
      header: '',
      render: (row) => (row.corrected ? <span className="rounded-badge bg-tone-pending-sync-tint px-2 py-0.5 text-caption font-medium text-tone-pending-sync-fg">Corrected</span> : null),
    },
  ];

  return (
    <div>
      <PageHeader breadcrumbs={[{ label: 'Operations' }, { label: 'Attendance' }]} title="Attendance register" description="Every check-in and check-out, with proof." />

      <DataTable
        columns={columns}
        rows={filtered}
        getRowId={(r) => r.id}
        onRowClick={(r) => setSearchParams({ open: r.id })}
        selectedRowId={openId}
        shownCount={filtered.length}
        totalCount={filtered.length}
        emptyTitle="No attendance matches"
        emptyDescription="Try a different date range or filter."
        filterBar={
          <>
            <DateRangePicker label="Date range" value={range} onChange={setRange} />
            <select value={siteFilter} onChange={(e) => setSiteFilter(e.target.value)} className="h-9 rounded-card border border-border-strong bg-surface px-2.5 text-body-sm text-text">
              <option value="">All sites</option>
              {sites.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
            <select value={guardFilter} onChange={(e) => setGuardFilter(e.target.value)} className="h-9 rounded-card border border-border-strong bg-surface px-2.5 text-body-sm text-text">
              <option value="">All guards</option>
              {staffMembers
                .filter((s) => s.jobRole === 'GUARD')
                .map((s) => (
                  <option key={s.id} value={s.id}>
                    {staffFullName(s)}
                  </option>
                ))}
            </select>
            <select value={arrivalFilter} onChange={(e) => setArrivalFilter(e.target.value)} className="h-9 rounded-card border border-border-strong bg-surface px-2.5 text-body-sm text-text">
              <option value="">All arrivals</option>
              <option value="ON_TIME">On time</option>
              <option value="LATE">Late</option>
              <option value="EARLY">Early</option>
            </select>
          </>
        }
      />

      <AttendanceDetailPanel
        record={openRecord}
        onClose={() => setSearchParams({})}
        onCorrect={(id, reason, newTime, note) => {
          setRows((prev) =>
            prev.map((r) =>
              r.id === id
                ? { ...r, corrected: true, corrections: [...r.corrections, { id: `${id}-c-${Date.now()}`, time: new Date().toISOString(), person: 'Funmi Bakare', change: `Corrected check-in time to ${newTime}. Reason: ${reason}. ${note}` }] }
                : r,
            ),
          );
          toast.success('Attendance record corrected');
        }}
      />
    </div>
  );
}
