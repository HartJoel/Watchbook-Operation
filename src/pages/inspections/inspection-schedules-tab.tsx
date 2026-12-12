import { useState } from 'react';
import { Button } from '../../components/button';
import { DataTable, type DataTableColumn } from '../../components/data-table';
import { StatusBadge } from '../../components/status-badge';
import { useToast } from '../../components/toast';
import { formatDate } from '../../lib/format';
import { inspectionSchedules as scheduleSeed, inspectionTemplates, sites, staffFullName, staffMembers, type InspectionScheduleRecord } from '../../lib/mock-data';
import { NewSchedulePanel } from './new-schedule-panel';

const frequencyLabel: Record<InspectionScheduleRecord['frequency'], string> = { WEEKLY: 'Weekly', MONTHLY: 'Monthly', CUSTOM: 'Custom' };

export function InspectionSchedulesTab() {
  const toast = useToast();
  const [schedules, setSchedules] = useState<InspectionScheduleRecord[]>(scheduleSeed);
  const [newOpen, setNewOpen] = useState(false);

  const columns: DataTableColumn<InspectionScheduleRecord>[] = [
    { key: 'template', header: 'Template', render: (row) => inspectionTemplates.find((t) => t.id === row.templateId)?.name ?? row.templateId },
    { key: 'site', header: 'Site', render: (row) => sites.find((s) => s.id === row.siteId)?.name ?? row.siteId },
    {
      key: 'inspector',
      header: 'Inspector',
      render: (row) => {
        const staff = staffMembers.find((s) => s.id === row.inspectorStaffId);
        return staff ? staffFullName(staff) : row.inspectorStaffId;
      },
    },
    { key: 'frequency', header: 'Frequency', render: (row) => frequencyLabel[row.frequency] },
    { key: 'nextDue', header: 'Next due', mono: true, render: (row) => formatDate(row.nextDue) },
    { key: 'status', header: 'Status', render: (row) => <StatusBadge enumName="ScheduledInspectionStatus" value={row.status} /> },
  ];

  return (
    <div>
      <div className="mb-3 flex justify-end">
        <Button size="sm" onClick={() => setNewOpen(true)}>
          New schedule
        </Button>
      </div>
      <DataTable columns={columns} rows={schedules} getRowId={(r) => r.id} shownCount={schedules.length} totalCount={schedules.length} emptyTitle="No schedules yet" />

      <NewSchedulePanel
        open={newOpen}
        onClose={() => setNewOpen(false)}
        onCreate={(schedule) => {
          setSchedules((prev) => [...prev, { ...schedule, id: `sched-${Date.now()}`, status: 'SCHEDULED', nextDue: schedule.startDate }]);
          toast.success('Schedule created');
        }}
      />
    </div>
  );
}
