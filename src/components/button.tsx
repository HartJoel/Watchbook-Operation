import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '../lib/cn';
import { Spinner } from './spinner';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'md' | 'sm';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-primary-contrast hover:opacity-90 border border-transparent',
  secondary: 'bg-surface text-text border border-border-strong hover:bg-surface-sunken',
  ghost: 'bg-transparent text-text border border-transparent hover:bg-surface-sunken',
  danger: 'bg-tone-critical-solid text-tone-critical-solid-text border border-transparent hover:opacity-90',
};

const sizeClasses: Record<ButtonSize, string> = {
  md: 'h-9 px-4 text-body',
  sm: 'h-8 px-3 text-body-sm',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', loading = false, disabled, className, children, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-card font-medium transition-colors',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {loading && <Spinner size={14} className={variant === 'primary' || variant === 'danger' ? 'text-current' : undefined} />}
      {children}
    </button>
  );
});
