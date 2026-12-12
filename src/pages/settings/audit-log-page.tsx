import { useMemo, useState } from 'react';
import { DataTable, type DataTableColumn } from '../../components/data-table';
import { DatePicker } from '../../components/date-picker';
import { PageHeader } from '../../components/page-header';
import { formatDateTime } from '../../lib/format';
import { auditLog, type AuditLogEntry } from '../../lib/mock-data';
import { AuditDetailPanel } from './audit-detail-panel';

// OFC-30 Audit log
export function AuditLogPage() {
  const [personFilter, setPersonFilter] = useState('');
  const [recordTypeFilter, setRecordTypeFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [openEntry, setOpenEntry] = useState<AuditLogEntry | null>(null);

  const people = Array.from(new Set(auditLog.map((e) => e.person)));
  const recordTypes = Array.from(new Set(auditLog.map((e) => e.recordType)));

  const rows = useMemo(() => {
    let list = auditLog;
    if (personFilter) list = list.filter((e) => e.person === personFilter);
    if (recordTypeFilter) list = list.filter((e) => e.recordType === recordTypeFilter);
    if (dateFilter) list = list.filter((e) => e.time.slice(0, 10) === dateFilter);
    return [...list].sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());
  }, [personFilter, recordTypeFilter, dateFilter]);

  const columns: DataTableColumn<AuditLogEntry>[] = [
    { key: 'time', header: 'Time', mono: true, render: (row) => formatDateTime(row.time) },
    { key: 'person', header: 'Person', render: (row) => row.person },
    { key: 'action', header: 'Action', render: (row) => row.action },
    { key: 'recordType', header: 'Record type', render: (row) => row.recordType },
    { key: 'record', header: 'Record', render: (row) => <span className="text-text-secondary">{row.recordLabel}</span> },
  ];

  return (
    <div>
      <PageHeader breadcrumbs={[{ label: 'Settings' }, { label: 'Audit log' }]} title="Audit log" description="Every change made in the office app. Read-only." />

      <DataTable
        columns={columns}
        rows={rows}
        getRowId={(r) => r.id}
        onRowClick={setOpenEntry}
        shownCount={rows.length}
        totalCount={rows.length}
        emptyTitle="No audit entries match"
        filterBar={
          <>
            <select value={personFilter} onChange={(e) => setPersonFilter(e.target.value)} className="h-9 rounded-card border border-border-strong bg-surface px-2.5 text-body-sm text-text">
              <option value="">All people</option>
              {people.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
            <select value={recordTypeFilter} onChange={(e) => setRecordTypeFilter(e.target.value)} className="h-9 rounded-card border border-border-strong bg-surface px-2.5 text-body-sm text-text">
              <option value="">All record types</option>
              {recordTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <DatePicker label="Date" value={dateFilter} onChange={setDateFilter} />
          </>
        }
      />

      <AuditDetailPanel entry={openEntry} onClose={() => setOpenEntry(null)} />
    </div>
  );
}
