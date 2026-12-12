import { useState } from 'react';
import { DataTable, type DataTableColumn } from '../../components/data-table';
import { SeverityBadge } from '../../components/severity-badge';
import { StatusBadge } from '../../components/status-badge';
import { useToast } from '../../components/toast';
import { formatDateTime } from '../../lib/format';
import { inspectionRecords as inspectionsSeed, inspectionTemplates, sites, staffFullName, staffMembers, type InspectionRecord } from '../../lib/mock-data';
import { InspectionDetailPanel } from './inspection-detail-panel';

const severityRank = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, LOW: 3 };

function highestSeverity(inspection: InspectionRecord) {
  if (inspection.findings.length === 0) return null;
  return [...inspection.findings].sort((a, b) => severityRank[a.severity] - severityRank[b.severity])[0].severity;
}

export function InspectionRegisterTab() {
  const toast = useToast();
  const [inspections, setInspections] = useState<InspectionRecord[]>(inspectionsSeed);
  const [openInspection, setOpenInspection] = useState<InspectionRecord | null>(null);

  const columns: DataTableColumn<InspectionRecord>[] = [
    { key: 'date', header: 'Date', mono: true, render: (row) => formatDateTime(row.date) },
    { key: 'site', header: 'Site', render: (row) => sites.find((s) => s.id === row.siteId)?.name ?? row.siteId },
    {
      key: 'inspector',
      header: 'Inspector',
      render: (row) => {
        const staff = staffMembers.find((s) => s.id === row.inspectorStaffId);
        return staff ? staffFullName(staff) : row.inspectorStaffId;
      },
    },
    { key: 'template', header: 'Template', render: (row) => inspectionTemplates.find((t) => t.id === row.templateId)?.name ?? row.templateId },
    { key: 'score', header: 'Score', mono: true, align: 'right', render: (row) => `${row.score}%` },
    {
      key: 'findings',
      header: 'Findings',
      render: (row) => {
        const top = highestSeverity(row);
        return (
          <span className="flex items-center gap-1.5">
            <span className="font-mono text-text-secondary">{row.findings.length}</span>
            {top && <SeverityBadge value={top} />}
          </span>
        );
      },
    },
    { key: 'status', header: 'Status', render: (row) => <StatusBadge enumName="InspectionStatus" value={row.status} /> },
  ];

  return (
    <div>
      <DataTable
        columns={columns}
        rows={inspections}
        getRowId={(r) => r.id}
        onRowClick={setOpenInspection}
        shownCount={inspections.length}
        totalCount={inspections.length}
        emptyTitle="No inspections yet"
      />

      <InspectionDetailPanel
        inspection={openInspection}
        onClose={() => setOpenInspection(null)}
        onReview={(id, review) => {
          setInspections((prev) => prev.map((i) => (i.id === id ? { ...i, status: 'REVIEWED', review } : i)));
          toast.success('Review saved');
          setOpenInspection(null);
        }}
      />
    </div>
  );
}
