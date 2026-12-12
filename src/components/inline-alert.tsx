import { CircleAlert, CircleCheck, Info, OctagonAlert } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '../lib/cn';

export type InlineAlertTone = 'info' | 'ok' | 'warn' | 'critical';

const config: Record<InlineAlertTone, { icon: typeof Info; classes: string }> = {
  info: { icon: Info, classes: 'bg-tone-active-tint text-tone-active-fg' },
  ok: { icon: CircleCheck, classes: 'bg-tone-ok-tint text-tone-ok-fg' },
  warn: { icon: CircleAlert, classes: 'bg-tone-warn-tint text-tone-warn-fg' },
  critical: { icon: OctagonAlert, classes: 'bg-tone-critical-tint text-tone-critical-fg' },
};

export interface InlineAlertProps {
  tone?: InlineAlertTone;
  title: string;
  description?: ReactNode;
  className?: string;
}

export function InlineAlert({ tone = 'info', title, description, className }: InlineAlertProps) {
  const { icon: Icon, classes } = config[tone];
  return (
    <div role="status" className={cn('flex gap-2.5 rounded-card px-3 py-2.5', classes, className)}>
      <Icon size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
      <div className="space-y-0.5">
        <p className="text-body-sm font-medium">{title}</p>
        {description && <p className="text-body-sm opacity-90">{description}</p>}
      </div>
    </div>
  );
}
