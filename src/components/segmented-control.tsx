import { cn } from '../lib/cn';

export interface SegmentedControlOption<T extends string> {
  value: T;
  label: string;
  count?: number;
}

export interface SegmentedControlProps<T extends string> {
  value: T;
  onChange: (value: T) => void;
  options: SegmentedControlOption<T>[];
  'aria-label': string;
  className?: string;
}

export function SegmentedControl<T extends string>({ value, onChange, options, className, ...props }: SegmentedControlProps<T>) {
  return (
    <div role="radiogroup" aria-label={props['aria-label']} className={cn('inline-flex rounded-card border border-border bg-surface-sunken p-0.5', className)}>
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option.value)}
            className={cn(
              'flex items-center gap-1.5 rounded-[6px] px-3 py-1 text-body-sm font-medium transition-colors',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
              selected ? 'bg-surface text-text shadow-e1' : 'text-text-secondary hover:text-text',
            )}
          >
            {option.label}
            {option.count !== undefined && <span className="font-mono text-caption text-text-tertiary">{option.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
