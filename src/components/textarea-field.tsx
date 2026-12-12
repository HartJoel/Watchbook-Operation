import { forwardRef, useId, type TextareaHTMLAttributes } from 'react';
import { cn } from '../lib/cn';

export interface TextareaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  hint?: string;
  error?: string;
}

export const TextareaField = forwardRef<HTMLTextAreaElement, TextareaFieldProps>(function TextareaField(
  { label, hint, error, id, className, rows = 4, ...props },
  ref,
) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const hintId = `${fieldId}-hint`;
  const errorId = `${fieldId}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={fieldId} className="text-label font-medium text-text">
        {label}
      </label>
      <textarea
        ref={ref}
        id={fieldId}
        rows={rows}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        className={cn(
          'resize-y rounded-card border bg-surface px-3 py-2 text-body text-text placeholder:text-text-tertiary',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
          'disabled:cursor-not-allowed disabled:bg-surface-sunken disabled:text-text-tertiary',
          error ? 'border-tone-critical-fg' : 'border-border-strong',
          className,
        )}
        {...props}
      />
      {error ? (
        <p id={errorId} className="text-body-sm text-tone-critical-fg">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="text-body-sm text-text-tertiary">
          {hint}
        </p>
      ) : null}
    </div>
  );
});
