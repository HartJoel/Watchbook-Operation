import type { ReactNode } from 'react';
import { Inbox } from 'lucide-react';

export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
}

export function EmptyState({ title, description, icon, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-sunken text-text-tertiary">
        {icon ?? <Inbox size={22} aria-hidden="true" />}
      </span>
      <div className="space-y-1">
        <p className="text-body font-medium text-text">{title}</p>
        {description && <p className="text-body-sm text-text-secondary">{description}</p>}
      </div>
      {action}
    </div>
  );
}
