import { useMemo, useState } from 'react';
import { SegmentedControl } from '../../components/segmented-control';
import { Timeline } from '../../components/timeline';
import { siteActivityLog, type SiteActivityEntry } from '../../lib/mock-data';

export interface SiteActivityTabProps {
  siteId: string;
}

type TypeFilter = 'all' | SiteActivityEntry['type'];

export function SiteActivityTab({ siteId }: SiteActivityTabProps) {
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');

  const entries = useMemo(() => {
    const todays = siteActivityLog.filter((e) => e.siteId === siteId);
    return typeFilter === 'all' ? todays : todays.filter((e) => e.type === typeFilter);
  }, [siteId, typeFilter]);

  return (
    <div className="flex flex-col gap-4">
      <SegmentedControl
        aria-label="Filter activity by type"
        value={typeFilter}
        onChange={setTypeFilter}
        options={[
          { value: 'all', label: 'All' },
          { value: 'check-in', label: 'Check-ins' },
          { value: 'patrol', label: 'Patrols' },
          { value: 'incident', label: 'Incidents' },
          { value: 'handover', label: 'Handovers' },
        ]}
      />
      <Timeline entries={entries} />
    </div>
  );
}
