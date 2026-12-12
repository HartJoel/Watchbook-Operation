import { useMemo, useState } from 'react';
import { DataTable, type DataTableColumn } from '../../components/data-table';
import { PageHeader } from '../../components/page-header';
import { StatusBadge } from '../../components/status-badge';
import { useToast } from '../../components/toast';
import { formatDateTime } from '../../lib/format';
import { handovers as handoversSeed, sites, staffFullName, staffMembers, type HandoverRecord } from '../../lib/mock-data';
import { HandoverDetailPanel } from './handover-detail-panel';

const guardName = (staffId: string) => {
  const staff = staffMembers.find((s) => s.id === staffId);
  return staff ? staffFullName(staff) : staffId;
};

// OFC-24 Handovers
export function HandoversPage() {
  const toast = useToast();
  const [rows, setRows] = useState<HandoverRecord[]>(handoversSeed);
  const [savedFilter, setSavedFilter] = useState<string | undefined>();
  const [openHandover, setOpenHandover] = useState<HandoverRecord | null>(null);

  const filtered = useMemo(() => {
    if (savedFilter === 'needs-review') return rows.filter((h) => h.status === 'DISPUTED' || h.status === 'ESCALATED');
    if (savedFilter === 'breached') return rows.filter((h) => h.securityStatus === 'BREACHED');
    return rows;
  }, [rows, savedFilter]);

  const columns: DataTableColumn<HandoverRecord>[] = [
    { key: 'date', header: 'Date and time', mono: true, render: (row) => formatDateTime(row.date) },
    { key: 'site', header: 'Site', render: (row) => sites.find((s) => s.id === row.siteId)?.name ?? row.siteId },
    {
      key: 'guards',
      header: 'Outgoing → incoming',
      render: (row) => (
        <span className="text-text">
          {guardName(row.outgoingStaffId)} <span className="text-text-tertiary">&rarr;</span> {guardName(row.incomingStaffId)}
        </span>
      ),
    },
    { key: 'status', header: 'Status', render: (row) => <StatusBadge enumName="HandoverStatus" value={row.status} /> },
    { key: 'security', header: 'Security', render: (row) => <StatusBadge enumName="SecurityStatus" value={row.securityStatus} /> },
    { key: 'reviewed', header: 'Reviewed', render: (row) => (row.reviewed ? 'Yes' : <span className="text-tone-warn-fg">No</span>) },
  ];

  return (
    <div>
      <PageHeader breadcrumbs={[{ label: 'Operations' }, { label: 'Handovers' }]} title="Handovers" description="Every shift change, and what was passed on." />

      <DataTable
        columns={columns}
        rows={filtered}
        getRowId={(r) => r.id}
        onRowClick={setOpenHandover}
        savedFilters={[
          { key: 'needs-review', label: 'Needs review' },
          { key: 'breached', label: 'Breached' },
        ]}
        activeSavedFilter={savedFilter}
        onSavedFilterChange={setSavedFilter}
        shownCount={filtered.length}
        totalCount={filtered.length}
        emptyTitle="No handovers match"
      />

      <HandoverDetailPanel
        handover={openHandover}
        onClose={() => setOpenHandover(null)}
        onReview={(id, outcome, note) => {
          setRows((prev) =>
            prev.map((h) =>
              h.id === id
                ? { ...h, reviewed: true, status: outcome as HandoverRecord['status'], reviewHistory: [...h.reviewHistory, { id: `${id}-r-${Date.now()}`, time: new Date().toISOString(), person: 'Funmi Bakare', change: note }] }
                : h,
            ),
          );
          toast.success('Review saved');
          setOpenHandover(null);
        }}
      />
    </div>
  );
}
