import { Check } from 'lucide-react';
import { forwardRef, useId, type InputHTMLAttributes } from 'react';
import { cn } from '../lib/cn';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
  hideLabel?: boolean;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox({ label, hideLabel, id, className, ...props }, ref) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <label htmlFor={inputId} className={cn('inline-flex items-center gap-2 text-body text-text', props.disabled && 'opacity-50', className)}>
      <span className="relative inline-flex h-4 w-4 shrink-0 items-center justify-center">
        <input ref={ref} id={inputId} type="checkbox" className="peer absolute h-4 w-4 cursor-pointer appearance-none rounded-[4px] border border-border-strong bg-surface checked:border-primary checked:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed" {...props} />
        <Check size={12} className="pointer-events-none hidden text-primary-contrast peer-checked:block" aria-hidden="true" />
      </span>
      {hideLabel ? <span className="sr-only">{label}</span> : label}
    </label>
  );
});
