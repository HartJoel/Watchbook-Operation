import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '../../components/button';
import { EmptyState } from '../../components/empty-state';
import { PageHeader } from '../../components/page-header';
import { StatusBadge } from '../../components/status-badge';
import { Tabs } from '../../components/tabs';
import { sites } from '../../lib/mock-data';
import { SysErrorPage } from '../sys/sys-error-page';
import { SiteActivityTab } from './site-activity-tab';
import { SiteCheckpointsTab } from './site-checkpoints-tab';
import { SiteOverviewTab } from './site-overview-tab';
import { SitePatrolRoutesTab } from './site-patrol-routes-tab';
import { SiteSettingsTab } from './site-settings-tab';

// OFC-13 Site detail hub
export function SiteDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tab, setTab] = useState('overview');
  const site = sites.find((s) => s.id === id);

  if (!site) return <SysErrorPage variant="not-found" />;

  const placeholder = (title: string) => <EmptyState title={`${title} is coming soon`} description="This section will appear here once its feature is built." />;

  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: 'Sites', to: '/sites' }, { label: site.name }]}
        title={site.name}
        description={site.address}
        actions={
          <>
            <StatusBadge enumName="SiteStatus" value={site.status} />
            <Button variant="secondary" onClick={() => navigate(`/sites/${site.id}/edit`)}>
              Edit site
            </Button>
          </>
        }
      />
      <p className="mb-5 -mt-5 text-body-sm text-text-secondary">{site.client}</p>

      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { value: 'overview', label: 'Overview', content: <SiteOverviewTab site={site} /> },
          { value: 'activity', label: 'Activity', content: <SiteActivityTab siteId={site.id} /> },
          {
            value: 'checkpoints',
            label: 'Checkpoints',
            content: <SiteCheckpointsTab siteId={site.id} siteName={site.name} siteCode={site.id.replace('site-', '').slice(0, 3).toUpperCase()} />,
          },
          { value: 'patrol-routes', label: 'Patrol routes', content: <SitePatrolRoutesTab siteId={site.id} /> },
          { value: 'deployments', label: 'Deployments', content: placeholder('Deployments') },
          { value: 'shifts', label: 'Shifts', content: placeholder('Shifts') },
          { value: 'settings', label: 'Settings', content: <SiteSettingsTab /> },
        ]}
      />
    </div>
  );
}
