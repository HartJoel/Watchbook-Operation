import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button } from '../../components/button';
import { IconButton } from '../../components/icon-button';
import { PageHeader } from '../../components/page-header';
import { useToast } from '../../components/toast';
import { fromIsoDate, toIsoDate } from '../../lib/calendar';
import { formatDate } from '../../lib/format';
import { staffFullName, staffMembers, sites, shifts as shiftsSeed, rosterWeekStart, type ShiftRecord } from '../../lib/mock-data';
import { ShiftDetailPanel } from '../sites/shift-detail-panel';
import { AddShiftPanel } from './add-shift-panel';
import { AvailableGuardsPanel } from './available-guards-panel';
import { RosterGrid } from './roster-grid';

const activeSites = sites.filter((s) => s.status === 'ACTIVE');

function weekDatesFrom(start: Date): Date[] {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    return d;
  });
}

const guardName = (staffId: string) => {
  const staff = staffMembers.find((s) => s.id === staffId);
  return staff ? staffFullName(staff) : staffId;
};

// OFC-17 Roster
export function RosterPage() {
  const toast = useToast();
  const [weekStart, setWeekStart] = useState(() => fromIsoDate(rosterWeekStart));
  const [allShifts, setAllShifts] = useState<ShiftRecord[]>(shiftsSeed);
  const [initialShifts] = useState<ShiftRecord[]>(shiftsSeed);
  const [clashes, setClashes] = useState<Record<string, string[]>>({});
  const [addOpen, setAddOpen] = useState(false);
  const [openShift, setOpenShift] = useState<ShiftRecord | null>(null);

  const weekDates = useMemo(() => weekDatesFrom(weekStart), [weekStart]);

  const shiftsBySiteAndDate = useMemo(() => {
    const map = new Map<string, ShiftRecord[]>();
    for (const shift of allShifts) {
      const key = `${shift.siteId}_${shift.date}`;
      map.set(key, [...(map.get(key) ?? []), shift]);
    }
    return map;
  }, [allShifts]);

  const changeCount = useMemo(() => {
    let count = 0;
    for (const shift of allShifts) {
      const original = initialShifts.find((s) => s.id === shift.id);
      if (!original || JSON.stringify(original.assignedGuards.map((g) => g.staffId).sort()) !== JSON.stringify(shift.assignedGuards.map((g) => g.staffId).sort())) {
        count += 1;
      }
    }
    return count;
  }, [allShifts, initialShifts]);

  const recomputeClashesFor = (shiftId: string, updatedShifts: ShiftRecord[]) => {
    const shift = updatedShifts.find((s) => s.id === shiftId);
    if (!shift) return;
    const messages: string[] = [];
    for (const g of shift.assignedGuards) {
      const conflict = updatedShifts.find((other) => other.id !== shift.id && other.date === shift.date && other.assignedGuards.some((a) => a.staffId === g.staffId));
      if (conflict) {
        const conflictSite = sites.find((s) => s.id === conflict.siteId)?.name ?? conflict.siteId;
        messages.push(`${guardName(g.staffId)} already works ${conflict.startTime}–${conflict.endTime} at ${conflictSite}`);
      }
    }
    setClashes((prev) => ({ ...prev, [shiftId]: messages }));
  };

  const handleDropGuard = (shiftId: string, guardId: string) => {
    setAllShifts((prev) => {
      const next = prev.map((s) => (s.id === shiftId && !s.assignedGuards.some((g) => g.staffId === guardId) ? { ...s, assignedGuards: [...s.assignedGuards, { staffId: guardId, attendanceStatus: 'ASSIGNED' as const, checkInTime: null }] } : s));
      recomputeClashesFor(shiftId, next);
      return next;
    });
  };

  const handleRemoveGuard = (shiftId: string, guardId: string) => {
    setAllShifts((prev) => {
      const next = prev.map((s) => (s.id === shiftId ? { ...s, assignedGuards: s.assignedGuards.filter((g) => g.staffId !== guardId) } : s));
      recomputeClashesFor(shiftId, next);
      return next;
    });
  };

  const handleSave = () => {
    toast.success(`Saved roster (${changeCount} change${changeCount === 1 ? '' : 's'})`);
  };

  const handleDiscard = () => {
    setAllShifts(initialShifts);
    setClashes({});
  };

  return (
    <div className="pb-20">
      <PageHeader
        breadcrumbs={[{ label: 'Planning' }, { label: 'Roster' }]}
        title="Roster"
        description="Who's on duty, and when."
        actions={
          <>
            <Button variant="secondary" onClick={() => toast.info("Copied last week's roster (demo)")}>
              Copy last week
            </Button>
            <Button onClick={() => setAddOpen(true)}>Add shift</Button>
          </>
        }
      />

      <div className="mb-4 flex items-center gap-2">
        <IconButton icon={<ChevronLeft size={16} />} label="Previous week" onClick={() => setWeekStart((d) => new Date(d.getTime() - 7 * 86_400_000))} />
        <span className="text-body-sm font-medium text-text">
          {formatDate(weekDates[0])} &ndash; {formatDate(weekDates[6])}
        </span>
        <IconButton icon={<ChevronRight size={16} />} label="Next week" onClick={() => setWeekStart((d) => new Date(d.getTime() + 7 * 86_400_000))} />
      </div>

      <div className="flex gap-4">
        <div className="min-w-0 flex-1">
          <RosterGrid
            weekDates={weekDates}
            activeSites={activeSites}
            shiftsBySiteAndDate={shiftsBySiteAndDate}
            clashesByShiftId={clashes}
            guardNameFor={guardName}
            onDropGuard={handleDropGuard}
            onRemoveGuard={handleRemoveGuard}
            onOpenShift={setOpenShift}
          />
        </div>
        <AvailableGuardsPanel />
      </div>

      {changeCount > 0 && (
        <div className="fixed bottom-0 left-16 right-0 z-10 flex items-center justify-between border-t border-border bg-surface px-6 py-3 lg:left-60">
          <span className="text-body-sm text-text-secondary">{changeCount} change{changeCount === 1 ? '' : 's'}</span>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={handleDiscard}>
              Discard
            </Button>
            <Button onClick={handleSave}>Save roster</Button>
          </div>
        </div>
      )}

      <AddShiftPanel
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onAdd={(siteId, dayIndex, startTime, endTime, requiredGuards, patrolPlanNames) => {
          const date = toIsoDate(weekDates[dayIndex]);
          setAllShifts((prev) => [
            ...prev,
            { id: `shift-${Date.now()}`, siteId, date, startTime, endTime, requiredGuards, status: 'SCHEDULED', assignedGuards: [], patrolPlanNames, handoverStatus: 'PENDING' },
          ]);
          toast.success('Shift added');
        }}
      />

      <ShiftDetailPanel shift={openShift} siteName={openShift ? sites.find((s) => s.id === openShift.siteId)?.name ?? '' : ''} onClose={() => setOpenShift(null)} />
    </div>
  );
}
