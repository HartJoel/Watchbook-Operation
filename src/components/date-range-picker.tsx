import { CalendarRange, ChevronLeft, ChevronRight } from 'lucide-react';
import { useId, useRef, useState } from 'react';
import { dayLabels, fromIsoDate, getMonthGrid, isSameDay, monthLabel, toIsoDate } from '../lib/calendar';
import { cn } from '../lib/cn';
import { useDismiss } from '../lib/use-dismiss';
import { IconButton } from './icon-button';

export interface DateRange {
  start?: string;
  end?: string;
}

export interface DateRangePickerProps {
  label: string;
  value: DateRange;
  onChange: (value: DateRange) => void;
}

export function DateRangePicker({ label, value, onChange }: DateRangePickerProps) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const start = value.start ? fromIsoDate(value.start) : undefined;
  const end = value.end ? fromIsoDate(value.end) : undefined;
  const [cursor, setCursor] = useState(() => start ?? new Date());

  useDismiss(rootRef, () => setOpen(false), open);

  const grid = getMonthGrid(cursor.getFullYear(), cursor.getMonth());

  const handlePick = (day: Date) => {
    if (!start || (start && end)) {
      onChange({ start: toIsoDate(day), end: undefined });
    } else if (day < start) {
      onChange({ start: toIsoDate(day), end: toIsoDate(start) });
    } else {
      onChange({ start: toIsoDate(start), end: toIsoDate(day) });
    }
  };

  const inRange = (day: Date) => start && end && day > start && day < end;

  const summary = start && end ? `${toIsoDate(start)} -> ${toIsoDate(end)}` : start ? `${toIsoDate(start)} -> ...` : 'Select range';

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
        className="flex h-9 items-center justify-between rounded-card border border-border-strong bg-surface px-3 text-body text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <span className={cn('font-mono', !start && 'text-text-tertiary')}>{summary}</span>
        <CalendarRange size={16} className="text-text-tertiary" aria-hidden="true" />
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
              const isStart = start && isSameDay(day, start);
              const isEnd = end && isSameDay(day, end);
              return (
                <button
                  key={day.toISOString()}
                  type="button"
                  onClick={() => handlePick(day)}
                  className={cn(
                    'mx-auto flex h-7 w-7 items-center justify-center rounded-full text-body-sm font-mono',
                    !inMonth && 'text-text-tertiary',
                    inMonth && !isStart && !isEnd && !inRange(day) && 'text-text hover:bg-surface-sunken',
                    inRange(day) && 'rounded-none bg-tone-active-tint text-tone-active-fg',
                    (isStart || isEnd) && 'bg-primary text-primary-contrast',
                  )}
                >
                  {day.getDate()}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
