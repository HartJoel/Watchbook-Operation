import { CloudOff, TriangleAlert, X } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '../lib/cn';
import { IconButton } from './icon-button';

export type BannerTone = 'maintenance' | 'offline' | 'support';

const config: Record<BannerTone, { icon: typeof TriangleAlert; classes: string }> = {
  maintenance: { icon: TriangleAlert, classes: 'bg-tone-warn-solid text-tone-warn-solid-text' },
  offline: { icon: CloudOff, classes: 'bg-tone-neutral-solid text-tone-neutral-solid-text' },
  support: { icon: TriangleAlert, classes: 'bg-[#5B3FB5] text-white' },
};

export interface BannerProps {
  tone: BannerTone;
  message: ReactNode;
  action?: ReactNode;
  onDismiss?: () => void;
}

/** Full-width fixed banner: maintenance, offline, or an active platform support session. */
export function Banner({ tone, message, action, onDismiss }: BannerProps) {
  const { icon: Icon, classes } = config[tone];
  return (
    <div className={cn('flex w-full items-center justify-center gap-3 px-4 py-2 text-body-sm font-medium', classes)}>
      <Icon size={16} aria-hidden="true" />
      <span>{message}</span>
      {action}
      {onDismiss && (
        <IconButton icon={<X size={16} />} label="Dismiss" size={16} onClick={onDismiss} className="text-current hover:bg-white/15" />
      )}
    </div>
  );
}
