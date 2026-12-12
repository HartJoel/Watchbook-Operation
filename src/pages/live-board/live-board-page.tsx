import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { KpiTile } from '../../components/kpi-tile';
import { SiteCard } from '../../components/site-card';
import { sites } from '../../lib/mock-data';
import { formatUpdatedAt } from '../../lib/format';
import { AlertsFeed } from './alerts-feed';

// OFC-01 Live operations board
export function LiveBoardPage() {
  const navigate = useNavigate();
  const [lastUpdated, setLastUpdated] = useState(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => setLastUpdated(new Date()), 30_000);
    return () => clearInterval(interval);
  }, []);

  const guardsOnDuty = sites.reduce((sum, s) => sum + s.guardsOnDuty, 0);
  const guardsRequired = sites.reduce((sum, s) => sum + s.guardsRequired, 0);
  const late = sites.reduce((sum, s) => sum + s.late, 0);
  const noShows = sites.reduce((sum, s) => sum + s.missing, 0);
  const patrolsBehind = sites.filter((s) => s.patrolDone < s.patrolTotal && s.critical).length;
  const openIncidents = sites.reduce((sum, s) => sum + s.openIncidents, 0);

  return (
    <div>
      <div className="mb-4 flex items-baseline justify-between">
        <h1 className="text-title-1 font-semibold text-text">Live board</h1>
        <div className="flex items-center gap-3">
          <Link to="/dashboard" className="text-body-sm text-link hover:underline">
            Management dashboard
          </Link>
          <p className="text-caption text-text-tertiary">{formatUpdatedAt(lastUpdated)} &middot; refreshes every 30 s</p>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-5">
        <KpiTile label="Guards on duty" value={`${guardsOnDuty} of ${guardsRequired}`} tone={guardsOnDuty < guardsRequired ? 'warn' : 'neutral'} />
        <KpiTile label="Late" value={String(late)} tone={late > 0 ? 'warn' : 'neutral'} />
        <KpiTile label="No-shows" value={String(noShows)} tone={noShows > 0 ? 'critical' : 'neutral'} />
        <KpiTile label="Patrols behind" value={String(patrolsBehind)} tone={patrolsBehind > 0 ? 'warn' : 'neutral'} />
        <KpiTile label="Open incidents" value={String(openIncidents)} tone={openIncidents > 0 ? 'critical' : 'neutral'} />
      </div>

      <div className="flex gap-6">
        <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sites.map((site) => (
            <SiteCard key={site.id} {...site} onClick={() => navigate(`/sites/${site.id}`)} />
          ))}
        </div>

        <div className="w-80 shrink-0">
          <AlertsFeed />
        </div>
      </div>
    </div>
  );
}
