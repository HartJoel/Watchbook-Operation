import { useState } from 'react';
import { PageHeader } from '../components/page-header';
import { Tabs } from '../components/tabs';
import { GalleryFeedback } from './gallery/gallery-feedback';
import { GalleryForms } from './gallery/gallery-forms';
import { GalleryFoundations } from './gallery/gallery-foundations';
import { GalleryRecords } from './gallery/gallery-records';

export function GalleryPage() {
  const [tab, setTab] = useState('foundations');

  return (
    <div>
      <PageHeader breadcrumbs={[{ label: 'Gallery' }]} title="Component gallery" description="Every shared component, in every state. Not part of the real sidebar." />
      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { value: 'foundations', label: 'Foundations', content: <GalleryFoundations /> },
          { value: 'forms', label: 'Forms', content: <GalleryForms /> },
          { value: 'feedback', label: 'Feedback & overlays', content: <GalleryFeedback /> },
          { value: 'records', label: 'Records', content: <GalleryRecords /> },
        ]}
      />
    </div>
  );
}
