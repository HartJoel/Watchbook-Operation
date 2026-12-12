import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cn } from '../lib/cn';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  label: string;
  size?: 16 | 20;
  variant?: 'ghost' | 'secondary';
}

/** Icon-only button. `label` is required: it becomes the tooltip and the accessible name. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { icon, label, size = 20, variant = 'ghost', className, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      title={label}
      aria-label={label}
      className={cn(
        'group relative inline-flex items-center justify-center rounded-card transition-colors',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        size === 20 ? 'h-9 w-9' : 'h-7 w-7',
        variant === 'ghost' ? 'bg-transparent text-text-secondary hover:bg-surface-sunken hover:text-text' : 'bg-surface border border-border-strong text-text hover:bg-surface-sunken',
        className,
      )}
      {...props}
    >
      {icon}
    </button>
  );
});
