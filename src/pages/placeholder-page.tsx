import { Construction } from 'lucide-react';
import { EmptyState } from '../components/empty-state';
import { PageHeader } from '../components/page-header';

export interface PlaceholderPageProps {
  title: string;
  group: string;
}

/** Every sidebar item opens one of these until its real feature is built. */
export function PlaceholderPage({ title, group }: PlaceholderPageProps) {
  return (
    <div>
      <PageHeader breadcrumbs={[{ label: group }, { label: title }]} title={title} description={`${title} isn't built yet -- this is a placeholder for the page shell.`} />
      <div className="rounded-card border border-border bg-surface">
        <EmptyState title={`${title} is coming soon`} description="This section will appear here once its feature is built." icon={<Construction size={22} aria-hidden="true" />} />
      </div>
    </div>
  );
}
