import { useState } from 'react';
import { PageHeader } from '../../components/page-header';
import { Tabs } from '../../components/tabs';
import { InspectionRegisterTab } from './inspection-register-tab';
import { InspectionSchedulesTab } from './inspection-schedules-tab';
import { InspectionTemplatesTab } from './inspection-templates-tab';

// OFC-21/22/23 Inspections
export function InspectionsPage() {
  const [tab, setTab] = useState('register');

  return (
    <div>
      <PageHeader breadcrumbs={[{ label: 'Operations' }, { label: 'Inspections' }]} title="Inspections" description="Templates, schedules and every inspection submitted." />

      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { value: 'register', label: 'Register', content: <InspectionRegisterTab /> },
          { value: 'schedules', label: 'Schedules', content: <InspectionSchedulesTab /> },
          { value: 'templates', label: 'Templates', content: <InspectionTemplatesTab /> },
        ]}
      />
    </div>
  );
}
