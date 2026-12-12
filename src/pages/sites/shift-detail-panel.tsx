import { ArrowLeft, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button } from '../../components/button';
import { ConfirmDialog } from '../../components/confirm-dialog';
import { DetailPanel } from '../../components/detail-panel';
import { StatusBadge } from '../../components/status-badge';
import { useToast } from '../../components/toast';
import { cn } from '../../lib/cn';
import { formatTime } from '../../lib/format';
import { staffFullName, staffMembers, shifts as shiftsSeed, type ShiftRecord } from '../../lib/mock-data';

export interface ShiftDetailPanelProps {
  shift: ShiftRecord | null;
  siteName: string;
  onClose: () => void;
}

const guardName = (staffId: string) => {
  const staff = staffMembers.find((s) => s.id === staffId);
  return staff ? staffFullName(staff) : staffId;
};

// OFC-18 Shift detail
export function ShiftDetailPanel({ shift, siteName, onClose }: ShiftDetailPanelProps) {
  const toast = useToast();
  const [patrolPlans, setPatrolPlans] = useState<string[]>(shift?.patrolPlanNames ?? []);
  const [replacingStaffId, setReplacingStaffId] = useState<string | null>(null);
  const [cancelShiftOpen, setCancelShiftOpen] = useState(false);
  const [cancellingAssignment, setCancellingAssignment] = useState<string | null>(null);

  const candidates = useMemo(() => {
    if (!shift) return [];
    return staffMembers
      .filter((s) => s.jobRole === 'GUARD' && !shift.assignedGuards.some((g) => g.staffId === s.id))
      .map((s) => {
        const clash = shiftsSeed.some((other) => other.id !== shift.id && other.date === shift.date && other.assignedGuards.some((g) => g.staffId === s.id));
        return { staff: s, clash };
      });
  }, [shift]);

  if (!shift) return null;

  if (replacingStaffId) {
    const outgoing = guardName(replacingStaffId);
    return (
      <DetailPanel
        open
        onClose={onClose}
        title="Replace guard"
        footer={
          <Button variant="secondary" onClick={() => setReplacingStaffId(null)}>
            <ArrowLeft size={14} aria-hidden="true" />
            Back
          </Button>
        }
      >
        <p className="mb-4 text-body-sm text-text-secondary">
          Replacing <span className="font-medium text-text">{outgoing}</span>. Choose a guard below.
        </p>
        <ul className="flex flex-col gap-1.5">
          {candidates.map(({ staff, clash }) => (
            <li key={staff.id} className="flex items-center justify-between rounded-card border border-border px-3 py-2">
              <span className="text-body-sm text-text">{staffFullName(staff)}</span>
              <div className="flex items-center gap-2">
                <span className={cn('rounded-badge px-2 py-0.5 text-caption font-medium', clash ? 'bg-tone-critical-tint text-tone-critical-fg' : 'bg-tone-ok-tint text-tone-ok-fg')}>
                  {clash ? 'Clash' : 'Free'}
                </span>
                <Button
                  size="sm"
                  variant="secondary"
                  disabled={clash}
                  onClick={() => {
                    toast.success(`Replaced ${outgoing} with ${staffFullName(staff)}`);
                    setReplacingStaffId(null);
                    onClose();
                  }}
                >
                  Assign
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </DetailPanel>
    );
  }

  return (
    <DetailPanel
      open
      onClose={onClose}
      title={`${siteName} shift`}
      meta={<StatusBadge enumName="ShiftStatus" value={shift.status} />}
      footer={
        <Button variant="danger" onClick={() => setCancelShiftOpen(true)}>
          Cancel shift
        </Button>
      }
    >
      <div className="flex flex-col gap-6">
        <div>
          <p className="text-caption text-text-tertiary">Time</p>
          <p className="font-mono text-body-sm text-text">
            {formatTime(`${shift.date}T${shift.startTime}:00`)} - {formatTime(`${shift.date}T${shift.endTime}:00`)}
          </p>
        </div>

        <div>
          <h3 className="mb-2 text-label font-medium text-text">Assigned guards</h3>
          <ul className="flex flex-col gap-1.5">
            {shift.assignedGuards.map((g) => (
              <li key={g.staffId} className="flex items-center justify-between rounded-card border border-border px-3 py-2">
                <div className="flex items-center gap-2">
                  <span className="text-body-sm text-text">{guardName(g.staffId)}</span>
                  <StatusBadge enumName="ShiftAssignmentStatus" value={g.attendanceStatus} />
                  {g.checkInTime && <span className="font-mono text-caption text-text-tertiary">{formatTime(g.checkInTime)}</span>}
                </div>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="sm" onClick={() => setReplacingStaffId(g.staffId)}>
                    Replace
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setCancellingAssignment(g.staffId)}>
                    Cancel
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-2 text-label font-medium text-text">Patrol plans</h3>
          {patrolPlans.length === 0 ? (
            <p className="text-body-sm text-text-tertiary">No patrol plans for this shift.</p>
          ) : (
            <ul className="flex flex-col gap-1.5">
              {patrolPlans.map((plan) => (
                <li key={plan} className="flex items-center justify-between rounded-card border border-border px-3 py-2">
                  <span className="text-body-sm text-text">{plan}</span>
                  <Button variant="ghost" size="sm" onClick={() => setPatrolPlans((prev) => prev.filter((p) => p !== plan))}>
                    <X size={14} aria-hidden="true" />
                    Remove
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <p className="text-caption text-text-tertiary">Handover</p>
          <StatusBadge enumName="HandoverStatus" value={shift.handoverStatus} />
        </div>
      </div>

      <ConfirmDialog
        open={cancelShiftOpen}
        onClose={() => setCancelShiftOpen(false)}
        onConfirm={() => {
          toast.success('Shift cancelled');
          setCancelShiftOpen(false);
          onClose();
        }}
        title="Cancel this shift?"
        description="Every guard assigned to it will be notified."
        confirmLabel="Cancel shift"
        requireReason
      />

      <ConfirmDialog
        open={!!cancellingAssignment}
        onClose={() => setCancellingAssignment(null)}
        onConfirm={() => {
          toast.info(`Cancelled ${cancellingAssignment ? guardName(cancellingAssignment) : ''}'s assignment`);
          setCancellingAssignment(null);
        }}
        title="Cancel this assignment?"
        description="The guard will be notified and the shift will need a replacement."
        confirmLabel="Cancel assignment"
      />
    </DetailPanel>
  );
}
