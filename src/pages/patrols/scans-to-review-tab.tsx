import { useEffect, useMemo, useState } from 'react';
import { Button } from '../../components/button';
import { DataTable, type DataTableColumn } from '../../components/data-table';
import { useToast } from '../../components/toast';
import { formatDateTime } from '../../lib/format';
import { checkpoints, patrolRuns, sites, staffFullName, staffMembers, type PatrolRunRecord, type PatrolScanRecord } from '../../lib/mock-data';
import { ScanReviewPanel } from './scan-review-panel';

const reasonLabel: Record<NonNullable<PatrolScanRecord['flagReason']>, string> = {
  OUT_OF_ORDER: 'Out of order',
  OUTSIDE_WINDOW: 'Outside window',
  OUTSIDE_AREA: 'Outside area',
  MANUAL_CODE_ENTRY: 'Manual code entry',
};

export interface FlaggedScanRow {
  key: string;
  runId: string;
  siteId: string;
  staffId: string;
  checkpointId: string;
  reasonLabel: string;
  time: string;
  geofenceResult: PatrolScanRecord['geofenceResult'];
  accuracyMeters?: number;
  device?: string;
}

export function buildFlaggedRows(runs: PatrolRunRecord[]): FlaggedScanRow[] {
  const rows: FlaggedScanRow[] = [];
  for (const run of runs) {
    for (const scan of run.scans) {
      if (scan.flagged && scan.flagReason && scan.scannedAt) {
        rows.push({
          key: `${run.id}-${scan.checkpointId}`,
          runId: run.id,
          siteId: run.siteId,
          staffId: run.staffId,
          checkpointId: scan.checkpointId,
          reasonLabel: reasonLabel[scan.flagReason],
          time: scan.scannedAt,
          geofenceResult: scan.geofenceResult,
          accuracyMeters: scan.accuracyMeters,
          device: scan.device,
        });
      }
    }
  }
  return rows;
}

export interface ScansToReviewTabProps {
  onCountChange: (count: number) => void;
}

export function ScansToReviewTab({ onCountChange }: ScansToReviewTabProps) {
  const toast = useToast();
  const [resolvedKeys, setResolvedKeys] = useState<Set<string>>(new Set());
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [openScan, setOpenScan] = useState<FlaggedScanRow | null>(null);

  const allRows = useMemo(() => buildFlaggedRows(patrolRuns), []);
  const rows = allRows.filter((r) => !resolvedKeys.has(r.key));

  useEffect(() => {
    onCountChange(rows.length);
  }, [rows.length, onCountChange]);

  const columns: DataTableColumn<FlaggedScanRow>[] = [
    { key: 'reason', header: 'Reason', render: (row) => row.reasonLabel },
    {
      key: 'guard',
      header: 'Guard',
      render: (row) => {
        const staff = staffMembers.find((s) => s.id === row.staffId);
        return staff ? staffFullName(staff) : row.staffId;
      },
    },
    { key: 'checkpoint', header: 'Checkpoint', render: (row) => checkpoints.find((c) => c.id === row.checkpointId)?.name ?? row.checkpointId },
    { key: 'site', header: 'Site', render: (row) => sites.find((s) => s.id === row.siteId)?.name ?? row.siteId },
    { key: 'time', header: 'Time', mono: true, render: (row) => formatDateTime(row.time) },
  ];

  const resolve = (keys: string[]) => setResolvedKeys((prev) => new Set([...prev, ...keys]));

  return (
    <div>
      <DataTable
        columns={columns}
        rows={rows}
        getRowId={(r) => r.key}
        onRowClick={setOpenScan}
        selectable
        selectedIds={selectedIds}
        onSelectionChange={setSelectedIds}
        bulkActions={
          <Button
            size="sm"
            onClick={() => {
              resolve([...selectedIds]);
              toast.success(`Accepted ${selectedIds.size} scan${selectedIds.size === 1 ? '' : 's'}`);
              setSelectedIds(new Set());
            }}
          >
            Accept selected
          </Button>
        }
        shownCount={rows.length}
        totalCount={rows.length}
        emptyTitle="Nothing to review"
        emptyDescription="Flagged scans will appear here."
      />

      <ScanReviewPanel
        scan={openScan}
        onClose={() => setOpenScan(null)}
        onAccept={(key) => {
          resolve([key]);
          toast.success('Scan accepted');
          setOpenScan(null);
        }}
        onReject={(key) => {
          resolve([key]);
          toast.info('Scan rejected');
          setOpenScan(null);
        }}
      />
    </div>
  );
}
