import { useState } from 'react';
import { Avatar } from '../../components/avatar';
import { Breadcrumbs } from '../../components/breadcrumbs';
import { Button } from '../../components/button';
import { EmptyState } from '../../components/empty-state';
import { GeofenceResultTag } from '../../components/geofence-result-tag';
import { IconButton } from '../../components/icon-button';
import { KpiTile } from '../../components/kpi-tile';
import { SegmentedControl } from '../../components/segmented-control';
import { SeverityBadge, type Severity } from '../../components/severity-badge';
import { Spinner } from '../../components/spinner';
import { StatusBadge } from '../../components/status-badge';
import { Tabs } from '../../components/tabs';
import { Bell } from 'lucide-react';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-title-2 font-semibold text-text">{title}</h2>
      <div className="flex flex-wrap items-center gap-3 rounded-card border border-border bg-surface p-4">{children}</div>
    </section>
  );
}

const severities: Severity[] = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];

export function GalleryFoundations() {
  const [density, setDensity] = useState<'comfortable' | 'compact'>('comfortable');
  const [tab, setTab] = useState('one');

  return (
    <div className="space-y-6">
      <Section title="Buttons">
        <Button variant="primary">Add employee</Button>
        <Button variant="secondary">Cancel</Button>
        <Button variant="ghost">Dismiss</Button>
        <Button variant="danger">Suspend company</Button>
        <Button variant="primary" loading>
          Saving
        </Button>
        <Button variant="primary" disabled>
          Disabled
        </Button>
        <Button variant="secondary" size="sm">
          Small
        </Button>
      </Section>

      <Section title="Icon buttons">
        <IconButton icon={<Bell size={18} />} label="Alerts" />
        <IconButton icon={<Bell size={16} />} label="Alerts (small)" size={16} />
        <IconButton icon={<Bell size={18} />} label="Alerts" variant="secondary" />
      </Section>

      <Section title="Avatar">
        <Avatar name="Chinedu Okafor" size={24} />
        <Avatar name="Funmi Bakare" size={32} />
        <Avatar name="Kelechi Obi" size={40} />
      </Section>

      <Section title="Status badge (ShiftAssignmentStatus)">
        <StatusBadge enumName="ShiftAssignmentStatus" value="COMPLETED" />
        <StatusBadge enumName="ShiftAssignmentStatus" value="CHECKED_IN" />
        <StatusBadge enumName="ShiftAssignmentStatus" value="NO_SHOW" />
        <StatusBadge enumName="ShiftAssignmentStatus" value="ASSIGNED" />
        <StatusBadge enumName="ShiftAssignmentStatus" value="CANCELLED" />
      </Section>

      <Section title="Status badge (IncidentStatus / HandoverStatus)">
        <StatusBadge enumName="IncidentStatus" value="RESOLVED" />
        <StatusBadge enumName="IncidentStatus" value="ACTION_REQUIRED" />
        <StatusBadge enumName="IncidentStatus" value="UNDER_INVESTIGATION" />
        <StatusBadge enumName="HandoverStatus" value="DISPUTED" />
        <StatusBadge enumName="HandoverStatus" value="ESCALATED" />
      </Section>

      <Section title="Severity badge">
        {severities.map((s) => (
          <SeverityBadge key={s} value={s} />
        ))}
      </Section>

      <Section title="Geofence result">
        <GeofenceResultTag value="INSIDE" accuracyMeters={12} />
        <GeofenceResultTag value="OUTSIDE" accuracyMeters={18} />
        <GeofenceResultTag value="UNKNOWN" />
      </Section>

      <Section title="Breadcrumbs">
        <Breadcrumbs items={[{ label: 'Employees', to: '/employees' }, { label: 'Chinedu Okafor' }]} />
      </Section>

      <Section title="Segmented control">
        <SegmentedControl
          aria-label="Density"
          value={density}
          onChange={setDensity}
          options={[
            { value: 'comfortable', label: 'Comfortable' },
            { value: 'compact', label: 'Compact' },
          ]}
        />
      </Section>

      <Section title="Tabs">
        <Tabs
          value={tab}
          onChange={setTab}
          className="w-full"
          items={[
            { value: 'one', label: 'Overview', content: <p className="text-body-sm text-text-secondary">Overview content.</p> },
            { value: 'two', label: 'History', content: <p className="text-body-sm text-text-secondary">History content.</p> },
          ]}
        />
      </Section>

      <Section title="KPI tiles">
        <KpiTile label="Guards on duty" value="7 of 8" tone="warn" />
        <KpiTile label="Attendance rate" value="96.4%" change={{ value: '+1.2 pts', direction: 'up', good: true }} />
        <KpiTile label="Open incidents" value="2" change={{ value: '+1', direction: 'up', good: false }} tone="critical" />
      </Section>

      <Section title="Spinner and empty state">
        <Spinner />
        <div className="w-full">
          <EmptyState title="No employees yet" description="Add your first employee to get started." />
        </div>
      </Section>
    </div>
  );
}
