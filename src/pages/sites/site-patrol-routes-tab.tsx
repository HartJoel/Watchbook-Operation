import { useState } from 'react';
import { Button } from '../../components/button';
import { DataTable, type DataTableColumn } from '../../components/data-table';
import { StatusBadge } from '../../components/status-badge';
import { useToast } from '../../components/toast';
import { checkpoints as checkpointsSeed, patrolRoutes as patrolRoutesSeed, type PatrolRouteRecord } from '../../lib/mock-data';
import { PatrolRouteBuilder } from './patrol-route-builder';

export interface SitePatrolRoutesTabProps {
  siteId: string;
}

// OFC-15 Patrol routes
export function SitePatrolRoutesTab({ siteId }: SitePatrolRoutesTabProps) {
  const toast = useToast();
  const siteCheckpoints = checkpointsSeed.filter((c) => c.siteId === siteId && c.kind === 'PATROL');
  const [routes, setRoutes] = useState<PatrolRouteRecord[]>(() => patrolRoutesSeed.filter((r) => r.siteId === siteId));
  const [editing, setEditing] = useState<PatrolRouteRecord | 'new' | null>(null);

  if (editing) {
    return (
      <PatrolRouteBuilder
        route={editing === 'new' ? undefined : editing}
        siteCheckpoints={siteCheckpoints}
        onCancel={() => setEditing(null)}
        onSave={(name, checkpointIds, durationMinutes) => {
          if (editing === 'new') {
            setRoutes((prev) => [...prev, { id: `route-${Date.now()}`, siteId, name, checkpointIds, durationMinutes, version: 1, status: 'ACTIVE' }]);
            toast.success('Patrol route created');
          } else {
            setRoutes((prev) => prev.map((r) => (r.id === editing.id ? { ...r, name, checkpointIds, durationMinutes, version: r.version + 1 } : r)));
            toast.success(`Saved as version ${editing.version + 1}`);
          }
          setEditing(null);
        }}
      />
    );
  }

  const columns: DataTableColumn<PatrolRouteRecord>[] = [
    { key: 'name', header: 'Name', render: (row) => <span className="font-medium text-text">{row.name}</span> },
    { key: 'checkpoints', header: 'Checkpoints', mono: true, align: 'right', render: (row) => row.checkpointIds.length },
    { key: 'duration', header: 'Duration', mono: true, render: (row) => `${row.durationMinutes} min` },
    { key: 'version', header: 'Version', mono: true, render: (row) => `v${row.version}` },
    { key: 'status', header: 'Status', render: (row) => <StatusBadge enumName="PatrolRouteStatus" value={row.status} /> },
  ];

  return (
    <div>
      <div className="mb-3 flex justify-end">
        <Button size="sm" onClick={() => setEditing('new')}>
          New route
        </Button>
      </div>
      <DataTable
        columns={columns}
        rows={routes}
        getRowId={(r) => r.id}
        onRowClick={(r) => setEditing(r)}
        shownCount={routes.length}
        totalCount={routes.length}
        emptyTitle="No patrol routes yet"
        emptyDescription="Build the first route for this site."
      />
    </div>
  );
}
