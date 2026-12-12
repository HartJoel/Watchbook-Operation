import { useState } from 'react';
import { PageHeader } from '../../components/page-header';
import { Tabs } from '../../components/tabs';
import { patrolRuns } from '../../lib/mock-data';
import { PatrolRunsTab } from './patrol-runs-tab';
import { buildFlaggedRows, ScansToReviewTab } from './scans-to-review-tab';

// OFC-20 Patrols
export function PatrolsPage() {
  const [tab, setTab] = useState('runs');
  const [scanCount, setScanCount] = useState(() => buildFlaggedRows(patrolRuns).length);

  return (
    <div>
      <PageHeader breadcrumbs={[{ label: 'Operations' }, { label: 'Patrols' }]} title="Patrols" description="Every round, and every scan that needs a second look." />

      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { value: 'runs', label: 'Runs', content: <PatrolRunsTab /> },
          { value: 'scans', label: `Scans to review (${scanCount})`, content: <ScansToReviewTab onCountChange={setScanCount} /> },
        ]}
      />
    </div>
  );
}
