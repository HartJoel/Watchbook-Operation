import { Clock } from 'lucide-react';
import { useId, useMemo, useRef, useState } from 'react';
import { cn } from '../lib/cn';
import { useDismiss } from '../lib/use-dismiss';

export interface TimePickerProps {
  label: string;
  value?: string;
  onChange: (value: string) => void;
  stepMinutes?: number;
  error?: string;
}

function buildOptions(stepMinutes: number): string[] {
  const options: string[] = [];
  for (let m = 0; m < 24 * 60; m += stepMinutes) {
    const h = String(Math.floor(m / 60)).padStart(2, '0');
    const mm = String(m % 60).padStart(2, '0');
    options.push(`${h}:${mm}`);
  }
  return options;
}

/** 24h times only (watchbook-design-system), picked from a list or typed as HH:MM. */
export function TimePicker({ label, value, onChange, stepMinutes = 30, error }: TimePickerProps) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const options = useMemo(() => buildOptions(stepMinutes), [stepMinutes]);

  useDismiss(rootRef, () => setOpen(false), open);

  return (
    <div ref={rootRef} className="relative flex flex-col gap-1.5">
      <label htmlFor={id} className="text-label font-medium text-text">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          value={value ?? ''}
          placeholder="18:00"
          pattern="[0-2][0-9]:[0-5][0-9]"
          onFocus={() => setOpen(true)}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!!error}
          className={cn(
            'h-9 w-full rounded-card border bg-surface px-3 pr-9 font-mono text-body text-text placeholder:text-text-tertiary',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
            error ? 'border-tone-critical-fg' : 'border-border-strong',
          )}
        />
        <Clock size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary" aria-hidden="true" />
      </div>
      {open && (
        <ul role="listbox" className="absolute top-full z-20 mt-1 max-h-48 w-28 overflow-auto rounded-card border border-border bg-surface py-1 font-mono shadow-e2">
          {options.map((time) => (
            <li
              key={time}
              role="option"
              aria-selected={time === value}
              onClick={() => {
                onChange(time);
                setOpen(false);
              }}
              className={cn('cursor-pointer px-3 py-1 text-body-sm', time === value ? 'bg-surface-sunken text-primary' : 'text-text hover:bg-surface-sunken')}
            >
              {time}
            </li>
          ))}
        </ul>
      )}
      {error && <p className="text-body-sm text-tone-critical-fg">{error}</p>}
    </div>
  );
}
