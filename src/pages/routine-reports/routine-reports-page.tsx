import { Camera } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DataTable, type DataTableColumn } from '../../components/data-table';
import { DatePicker } from '../../components/date-picker';
import { PageHeader } from '../../components/page-header';
import { formatDateTime } from '../../lib/format';
import { routineReportSlots, sites, staffFullName, staffMembers, type RoutineReportSlot } from '../../lib/mock-data';

// OFC-27 Routine reports
export function RoutineReportsPage() {
  const [siteFilter, setSiteFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');

  const guardName = (staffId: string | null) => {
    if (!staffId) return '--';
    const staff = staffMembers.find((s) => s.id === staffId);
    return staff ? staffFullName(staff) : staffId;
  };

  const rows = useMemo(() => {
    let list = routineReportSlots;
    if (siteFilter) list = list.filter((s) => s.site === siteFilter);
    if (dateFilter) list = list.filter((s) => s.expectedTime.slice(0, 10) === dateFilter);
    return [...list].sort((a, b) => new Date(b.expectedTime).getTime() - new Date(a.expectedTime).getTime());
  }, [siteFilter, dateFilter]);

  const columns: DataTableColumn<RoutineReportSlot>[] = [
    { key: 'site', header: 'Site', render: (row) => row.site },
    { key: 'guard', header: 'Guard', render: (row) => guardName(row.staffId) },
    { key: 'time', header: 'Time', mono: true, render: (row) => formatDateTime(row.report?.submittedAt ?? row.expectedTime) },
    {
      key: 'category',
      header: 'Category',
      render: (row) =>
        row.report ? (
          <span className="rounded-badge bg-tone-neutral-tint px-2 py-0.5 text-caption font-medium text-tone-neutral-fg">{row.report.category}</span>
        ) : (
          <span className="rounded-badge bg-tone-critical-tint px-2 py-0.5 text-caption font-medium text-tone-critical-fg">No report</span>
        ),
    },
    { key: 'note', header: 'Note', render: (row) => (row.report ? <span className="text-text-secondary">{row.report.note}</span> : <span className="text-tone-critical-fg">No report</span>) },
    { key: 'photo', header: '', render: (row) => (row.report?.hasPhoto ? <Camera size={14} className="text-text-tertiary" aria-hidden="true" /> : null) },
  ];

  return (
    <div>
      <PageHeader breadcrumbs={[{ label: 'Operations' }, { label: 'Routine reports' }]} title="Routine reports" description="Scheduled check-ins from every site." />

      <DataTable
        columns={columns}
        rows={rows}
        getRowId={(r) => r.id}
        shownCount={rows.length}
        totalCount={rows.length}
        emptyTitle="No routine reports match"
        emptyDescription="Try a different site or date."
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
            <DatePicker label="Date" value={dateFilter} onChange={setDateFilter} />
          </>
        }
      />
    </div>
  );
}
