import { useState } from 'react';
import { Button } from '../../components/button';
import { ConfirmDialog } from '../../components/confirm-dialog';
import { KpiTile } from '../../components/kpi-tile';
import { PinRadiusMap } from '../../components/pin-radius-map';
import { useToast } from '../../components/toast';
import type { SiteRecord } from '../../lib/mock-data';
import { AssignSupervisorPanel } from './assign-supervisor-panel';

export interface SiteOverviewTabProps {
  site: SiteRecord;
}

export function SiteOverviewTab({ site }: SiteOverviewTabProps) {
  const toast = useToast();
  const [supervisors, setSupervisors] = useState(site.supervisors);
  const [assignOpen, setAssignOpen] = useState(false);
  const [endingAssignment, setEndingAssignment] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <KpiTile label="On duty" value={`${site.guardsOnDuty} of ${site.guardsRequired}`} tone={site.guardsOnDuty < site.guardsRequired ? 'warn' : 'neutral'} />
        <KpiTile label="Open incidents" value={String(site.openIncidents)} tone={site.openIncidents > 0 ? 'critical' : 'neutral'} />
        <KpiTile label="Patrol progress" value={`${site.patrolDone} of ${site.patrolTotal}`} />
        <KpiTile label="Late" value={String(site.late)} tone={site.late > 0 ? 'warn' : 'neutral'} />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        <PinRadiusMap radiusMeters={site.radiusMeters} className="w-full max-w-sm" />

        <div className="flex-1 rounded-card border border-border bg-surface p-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-title-2 font-semibold text-text">Supervisors</h3>
            <Button size="sm" variant="secondary" onClick={() => setAssignOpen(true)}>
              Assign supervisor
            </Button>
          </div>
          {supervisors.length === 0 ? (
            <p className="text-body-sm text-text-tertiary">No supervisors assigned.</p>
          ) : (
            <ul className="flex flex-col gap-2">
              {supervisors.map((name) => (
                <li key={name} className="flex items-center justify-between rounded-card border border-border px-3 py-2">
                  <span className="text-body-sm text-text">{name}</span>
                  <Button size="sm" variant="ghost" onClick={() => setEndingAssignment(name)}>
                    End assignment
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <AssignSupervisorPanel
        open={assignOpen}
        onClose={() => setAssignOpen(false)}
        onAssign={(name) => {
          setSupervisors((prev) => (prev.includes(name) ? prev : [...prev, name]));
          toast.success(`${name} assigned to ${site.name}`);
        }}
      />

      <ConfirmDialog
        open={!!endingAssignment}
        onClose={() => setEndingAssignment(null)}
        onConfirm={() => {
          setSupervisors((prev) => prev.filter((n) => n !== endingAssignment));
          toast.info(`Ended ${endingAssignment}'s assignment to ${site.name}`);
          setEndingAssignment(null);
        }}
        title={`End ${endingAssignment}'s assignment?`}
        description="They'll no longer supervise this site."
        confirmLabel="End assignment"
      />
    </div>
  );
}
