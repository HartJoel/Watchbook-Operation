import { useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Avatar } from '../../components/avatar';
import { Button } from '../../components/button';
import { ConfirmDialog } from '../../components/confirm-dialog';
import { PageHeader } from '../../components/page-header';
import { StatusBadge } from '../../components/status-badge';
import { Tabs } from '../../components/tabs';
import { Timeline } from '../../components/timeline';
import { useToast } from '../../components/toast';
import { staffFullName, staffMembers, type JobRole } from '../../lib/mock-data';
import { SysErrorPage } from '../sys/sys-error-page';
import { EmployeeAppAccountTab } from './employee-app-account-tab';
import { EmployeeAttendanceTab } from './employee-attendance-tab';
import { EmployeeDeploymentsTab } from './employee-deployments-tab';
import { EmployeeFormPanel } from './employee-form-panel';
import { EmployeeOverviewTab } from './employee-overview-tab';

const jobRoleLabel: Record<JobRole, string> = { GUARD: 'Guard', SUPERVISOR: 'Supervisor', OFFICE: 'Office' };

// OFC-06 Employee profile
export function EmployeeProfilePage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const toast = useToast();
  const [tab, setTab] = useState(searchParams.get('tab') ?? 'overview');
  const [editOpen, setEditOpen] = useState(false);
  const [statusAction, setStatusAction] = useState<'deactivate' | 'reactivate' | null>(null);
  const [employmentStatus, setEmploymentStatus] = useState<'ACTIVE' | 'INACTIVE' | null>(null);

  const staff = staffMembers.find((s) => s.id === id);
  if (!staff) return <SysErrorPage variant="not-found" />;

  const status = employmentStatus ?? staff.employmentStatus;

  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: 'Employees', to: '/employees' }, { label: staffFullName(staff) }]}
        title={staffFullName(staff)}
        actions={
          <>
            <Button variant="secondary" onClick={() => setEditOpen(true)}>
              Edit
            </Button>
            <Button variant={status === 'ACTIVE' ? 'danger' : 'secondary'} onClick={() => setStatusAction(status === 'ACTIVE' ? 'deactivate' : 'reactivate')}>
              {status === 'ACTIVE' ? 'Deactivate' : 'Reactivate'}
            </Button>
          </>
        }
      />

      <div className="mb-6 -mt-3 flex items-center gap-3">
        <Avatar name={staffFullName(staff)} size={40} />
        <div className="flex flex-wrap items-center gap-2 text-body-sm text-text-secondary">
          <span className="font-mono">{staff.staffNumber}</span>
          <span>&middot;</span>
          <span>{jobRoleLabel[staff.jobRole]}</span>
          <span>&middot;</span>
          <StatusBadge enumName="EmploymentStatus" value={status} />
          <span>&middot;</span>
          <span>{staff.site}</span>
        </div>
      </div>

      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { value: 'overview', label: 'Overview', content: <EmployeeOverviewTab staff={staff} /> },
          { value: 'deployments', label: 'Deployments', content: <EmployeeDeploymentsTab staffId={staff.id} /> },
          { value: 'attendance', label: 'Attendance', content: <EmployeeAttendanceTab staffId={staff.id} /> },
          { value: 'app-account', label: 'App account', content: <EmployeeAppAccountTab staff={staff} /> },
          {
            value: 'history',
            label: 'History',
            content: <Timeline entries={staff.history.map((h) => ({ id: h.id, time: h.time, person: 'System', change: h.event }))} />,
          },
        ]}
      />

      <EmployeeFormPanel
        open={editOpen}
        onClose={() => setEditOpen(false)}
        staff={staff}
        onSaved={(createLogin) => {
          if (createLogin) setTab('app-account');
        }}
      />

      <ConfirmDialog
        open={!!statusAction}
        onClose={() => setStatusAction(null)}
        onConfirm={() => {
          setEmploymentStatus(statusAction === 'deactivate' ? 'INACTIVE' : 'ACTIVE');
          toast.success(statusAction === 'deactivate' ? `${staffFullName(staff)} deactivated` : `${staffFullName(staff)} reactivated`);
          setStatusAction(null);
        }}
        title={statusAction === 'deactivate' ? `Deactivate ${staffFullName(staff)}?` : `Reactivate ${staffFullName(staff)}?`}
        description={statusAction === 'deactivate' ? "They'll lose app access and be removed from the roster." : 'They can be scheduled and sign in again.'}
        confirmLabel={statusAction === 'deactivate' ? 'Deactivate' : 'Reactivate'}
        requireReason={statusAction === 'deactivate'}
        tone={statusAction === 'deactivate' ? 'danger' : 'primary'}
      />
    </div>
  );
}
