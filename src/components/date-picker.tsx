import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';
import { useId, useRef, useState } from 'react';
import { dayLabels, fromIsoDate, getMonthGrid, isSameDay, monthLabel, toIsoDate } from '../lib/calendar';
import { cn } from '../lib/cn';
import { useDismiss } from '../lib/use-dismiss';
import { IconButton } from './icon-button';

export interface DatePickerProps {
  label: string;
  value?: string;
  onChange: (value: string) => void;
  error?: string;
}

export function DatePicker({ label, value, onChange, error }: DatePickerProps) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const selected = value ? fromIsoDate(value) : undefined;
  const [cursor, setCursor] = useState(() => selected ?? new Date());

  useDismiss(rootRef, () => setOpen(false), open);

  const grid = getMonthGrid(cursor.getFullYear(), cursor.getMonth());
  const today = new Date();

  return (
    <div ref={rootRef} className="relative flex flex-col gap-1.5">
      <label htmlFor={id} className="text-label font-medium text-text">
        {label}
      </label>
      <button
        id={id}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={cn(
          'flex h-9 items-center justify-between rounded-card border bg-surface px-3 text-body text-text',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
          error ? 'border-tone-critical-fg' : 'border-border-strong',
        )}
      >
        <span className={cn('font-mono', !selected && 'text-text-tertiary')}>{selected ? toIsoDate(selected) : 'Select date'}</span>
        <CalendarDays size={16} className="text-text-tertiary" aria-hidden="true" />
      </button>
      {open && (
        <div className="absolute top-full z-20 mt-1 w-64 rounded-card border border-border bg-surface p-3 shadow-e2">
          <div className="mb-2 flex items-center justify-between">
            <IconButton icon={<ChevronLeft size={16} />} label="Previous month" onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))} />
            <span className="text-body-sm font-medium text-text">{monthLabel(cursor.getFullYear(), cursor.getMonth())}</span>
            <IconButton icon={<ChevronRight size={16} />} label="Next month" onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))} />
          </div>
          <div className="grid grid-cols-7 gap-y-1 text-center">
            {dayLabels().map((d) => (
              <span key={d} className="text-caption text-text-tertiary">
                {d}
              </span>
            ))}
            {grid.map((day) => {
              const inMonth = day.getMonth() === cursor.getMonth();
              const isSelected = selected && isSameDay(day, selected);
              const isToday = isSameDay(day, today);
              return (
                <button
                  key={day.toISOString()}
                  type="button"
                  onClick={() => {
                    onChange(toIsoDate(day));
                    setOpen(false);
                  }}
                  className={cn(
                    'mx-auto flex h-7 w-7 items-center justify-center rounded-full text-body-sm font-mono',
                    !inMonth && 'text-text-tertiary',
                    inMonth && !isSelected && 'text-text hover:bg-surface-sunken',
                    isSelected && 'bg-primary text-primary-contrast',
                    isToday && !isSelected && 'font-semibold text-link',
                  )}
                >
                  {day.getDate()}
                </button>
              );
            })}
          </div>
        </div>
      )}
      {error && <p className="text-body-sm text-tone-critical-fg">{error}</p>}
    </div>
  );
}
