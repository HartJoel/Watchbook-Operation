import { useNavigate } from 'react-router-dom';
import { DetailPanel } from '../../components/detail-panel';
import { GeofenceResultTag } from '../../components/geofence-result-tag';
import { StatusBadge } from '../../components/status-badge';
import { formatTime } from '../../lib/format';
import { checkpoints, patrolRoutes, sites, staffFullName, staffMembers, type PatrolRunRecord } from '../../lib/mock-data';

const flagLabel: Record<NonNullable<PatrolRunRecord['scans'][number]['flagReason']>, string> = {
  OUT_OF_ORDER: 'Out of order',
  OUTSIDE_WINDOW: 'Outside window',
  OUTSIDE_AREA: 'Outside area',
  MANUAL_CODE_ENTRY: 'Manual code entry',
};

export interface RunDetailPanelProps {
  run: PatrolRunRecord | null;
  onClose: () => void;
}

export function RunDetailPanel({ run, onClose }: RunDetailPanelProps) {
  const navigate = useNavigate();
  if (!run) return null;

  const route = patrolRoutes.find((r) => r.id === run.routeId);
  const site = sites.find((s) => s.id === run.siteId);
  const staff = staffMembers.find((s) => s.id === run.staffId);

  return (
    <DetailPanel open={!!run} onClose={onClose} title={`${site?.name ?? run.siteId} patrol`} meta={<StatusBadge enumName="PatrolRunStatus" value={run.status} />}>
      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-2 gap-3 text-body-sm">
          <div>
            <p className="text-caption text-text-tertiary">Guard</p>
            <p className="text-text">{staff ? staffFullName(staff) : run.staffId}</p>
          </div>
          <div>
            <p className="text-caption text-text-tertiary">Window</p>
            <p className="font-mono text-text">
              {formatTime(run.windowStart)}&ndash;{formatTime(run.windowEnd)}
            </p>
          </div>
        </div>

        {route && (
          <button type="button" onClick={() => navigate(`/sites/${run.siteId}?tab=patrol-routes`)} className="self-start text-body-sm text-link hover:underline">
            {route.name} (v{route.version})
          </button>
        )}

        <div>
          <h3 className="mb-2 text-label font-medium text-text">Checkpoints</h3>
          <ol className="flex flex-col gap-1.5">
            {run.scans.map((scan, index) => {
              const checkpoint = checkpoints.find((c) => c.id === scan.checkpointId);
              return (
                <li key={scan.checkpointId} className="flex items-center justify-between gap-2 rounded-card border border-border px-3 py-2">
                  <span className="flex items-center gap-2 text-body-sm text-text">
                    <span className="font-mono text-caption text-text-tertiary">{index + 1}</span>
                    {checkpoint?.name ?? scan.checkpointId}
                  </span>
                  <div className="flex items-center gap-2">
                    {scan.scannedAt ? (
                      <>
                        <span className="font-mono text-caption text-text-secondary">{formatTime(scan.scannedAt)}</span>
                        <GeofenceResultTag value={scan.geofenceResult} />
                        {scan.flagged && scan.flagReason && (
                          <span className="rounded-badge bg-tone-warn-tint px-1.5 py-0.5 text-caption font-medium text-tone-warn-fg">{flagLabel[scan.flagReason]}</span>
                        )}
                      </>
                    ) : (
                      <span className="text-caption text-text-tertiary">Not yet scanned</span>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </DetailPanel>
  );
}
