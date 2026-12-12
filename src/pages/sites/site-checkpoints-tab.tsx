import { Printer } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../../components/button';
import { ConfirmDialog } from '../../components/confirm-dialog';
import { DataTable, type DataTableColumn } from '../../components/data-table';
import { StatusBadge } from '../../components/status-badge';
import { useToast } from '../../components/toast';
import { formatDateTime } from '../../lib/format';
import { checkpoints as checkpointsSeed, type CheckpointRecord } from '../../lib/mock-data';
import { CheckpointFormPanel } from './checkpoint-form-panel';
import { PrintQrSheet } from './print-qr-sheet';

export interface SiteCheckpointsTabProps {
  siteId: string;
  siteCode: string;
  siteName: string;
}

const kindLabel: Record<CheckpointRecord['kind'], string> = { SITE_ENTRY: 'Site entry', PATROL: 'Patrol' };

export function SiteCheckpointsTab({ siteId, siteCode, siteName }: SiteCheckpointsTabProps) {
  const toast = useToast();
  const [rows, setRows] = useState<CheckpointRecord[]>(() => checkpointsSeed.filter((c) => c.siteId === siteId));
  const [formOpen, setFormOpen] = useState(false);
  const [editingCheckpoint, setEditingCheckpoint] = useState<CheckpointRecord | undefined>();
  const [replacingCheckpoint, setReplacingCheckpoint] = useState<CheckpointRecord | null>(null);
  const [deactivatingCheckpoint, setDeactivatingCheckpoint] = useState<CheckpointRecord | null>(null);
  const [printOpen, setPrintOpen] = useState(false);

  const siteEntryExists = rows.some((c) => c.kind === 'SITE_ENTRY');
  const nextCode = (kind: CheckpointRecord['kind']) =>
    kind === 'SITE_ENTRY' ? `${siteCode}-ENT` : `${siteCode}-CP-${String(rows.filter((c) => c.kind === 'PATROL').length + 1).padStart(2, '0')}`;

  const columns: DataTableColumn<CheckpointRecord>[] = [
    { key: 'name', header: 'Name', render: (row) => <span className="font-medium text-text">{row.name}</span> },
    { key: 'kind', header: 'Kind', render: (row) => kindLabel[row.kind] },
    { key: 'code', header: 'Code', mono: true, render: (row) => row.code },
    { key: 'status', header: 'Status', render: (row) => <StatusBadge enumName="CheckpointStatus" value={row.status} /> },
    { key: 'lastScanned', header: 'Last scanned', mono: true, render: (row) => (row.lastScanned ? formatDateTime(row.lastScanned) : <span className="text-text-tertiary">Never</span>) },
    {
      key: 'actions',
      header: '',
      align: 'right',
      render: (row) => (
        <div className="flex justify-end gap-1">
          <Button variant="ghost" size="sm" onClick={() => { setEditingCheckpoint(row); setFormOpen(true); }}>
            Edit
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setReplacingCheckpoint(row)}>
            Replace code
          </Button>
          {row.status === 'ACTIVE' && (
            <Button variant="ghost" size="sm" onClick={() => setDeactivatingCheckpoint(row)}>
              Deactivate
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="mb-3 flex justify-end gap-2">
        <Button variant="secondary" onClick={() => setPrintOpen(true)} disabled={rows.length === 0}>
          <Printer size={15} aria-hidden="true" />
          Print QR sheet
        </Button>
        <Button
          onClick={() => {
            setEditingCheckpoint(undefined);
            setFormOpen(true);
          }}
        >
          Add checkpoint
        </Button>
      </div>

      <DataTable columns={columns} rows={rows} getRowId={(r) => r.id} shownCount={rows.length} totalCount={rows.length} emptyTitle="No checkpoints yet" emptyDescription="Add the site entry and patrol checkpoints for this site." />

      <CheckpointFormPanel
        open={formOpen}
        onClose={() => setFormOpen(false)}
        checkpoint={editingCheckpoint}
        siteEntryExists={siteEntryExists}
        onSave={(name, kind) => {
          if (editingCheckpoint) {
            setRows((prev) => prev.map((c) => (c.id === editingCheckpoint.id ? { ...c, name, kind } : c)));
            toast.success('Checkpoint updated');
          } else {
            setRows((prev) => [...prev, { id: `cp-${Date.now()}`, siteId, name, kind, code: nextCode(kind), status: 'ACTIVE', lastScanned: null }]);
            toast.success('Checkpoint added');
          }
        }}
      />

      <ConfirmDialog
        open={!!replacingCheckpoint}
        onClose={() => setReplacingCheckpoint(null)}
        onConfirm={() => {
          toast.success(`New code printed for ${replacingCheckpoint?.name}`);
          setReplacingCheckpoint(null);
        }}
        title="Replace this checkpoint's code?"
        description="The old sticker will stop working. Print and place the new one before the next patrol."
        confirmLabel="Replace code"
      />

      <ConfirmDialog
        open={!!deactivatingCheckpoint}
        onClose={() => setDeactivatingCheckpoint(null)}
        onConfirm={() => {
          setRows((prev) => prev.map((c) => (c.id === deactivatingCheckpoint?.id ? { ...c, status: 'INACTIVE' } : c)));
          toast.info(`${deactivatingCheckpoint?.name} deactivated`);
          setDeactivatingCheckpoint(null);
        }}
        title={`Deactivate ${deactivatingCheckpoint?.name}?`}
        description="Scans at this checkpoint will no longer be accepted."
        confirmLabel="Deactivate"
      />

      <PrintQrSheet open={printOpen} onClose={() => setPrintOpen(false)} siteName={siteName} checkpoints={rows.filter((c) => c.status === 'ACTIVE')} />
    </div>
  );
}
