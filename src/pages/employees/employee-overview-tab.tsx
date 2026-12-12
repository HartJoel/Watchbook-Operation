import { KpiTile } from '../../components/kpi-tile';
import { formatDayLong } from '../../lib/format';
import type { EmploymentType, JobRole, StaffRecord } from '../../lib/mock-data';

const jobRoleLabel: Record<JobRole, string> = { GUARD: 'Guard', SUPERVISOR: 'Supervisor', OFFICE: 'Office' };
const employmentTypeLabel: Record<EmploymentType, string> = { FULL_TIME: 'Full-time', CONTRACT: 'Contract', CASUAL: 'Casual' };

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-caption text-text-tertiary">{label}</p>
      <p className="text-body-sm text-text">{value}</p>
    </div>
  );
}

export function EmployeeOverviewTab({ staff }: { staff: StaffRecord }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <KpiTile label="Days worked this month" value={String(staff.monthlyStats.daysWorked)} />
        <KpiTile label="Late count" value={String(staff.monthlyStats.lateCount)} tone={staff.monthlyStats.lateCount > 0 ? 'warn' : 'neutral'} />
        <KpiTile label="Incidents" value={String(staff.monthlyStats.incidentCount)} tone={staff.monthlyStats.incidentCount > 0 ? 'critical' : 'neutral'} />
      </div>

      <div className="rounded-card border border-border bg-surface p-5">
        <h3 className="mb-4 text-title-2 font-semibold text-text">Details</h3>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          <Field label="Job role" value={jobRoleLabel[staff.jobRole]} />
          <Field label="Type" value={employmentTypeLabel[staff.employmentType]} />
          <Field label="Current site" value={staff.site} />
          <Field label="Start date" value={formatDayLong(staff.startDate)} />
          <Field label="Phone" value={staff.phone} />
          <Field label="Email" value={staff.email || '--'} />
          {staff.licenceNumber && <Field label="Guard licence" value={staff.licenceNumber} />}
          {staff.licenceExpiry && <Field label="Licence expiry" value={formatDayLong(staff.licenceExpiry)} />}
          <Field label="Address" value={staff.address} />
        </div>
      </div>
    </div>
  );
}
