import { ChevronDown } from 'lucide-react';
import { useId, useMemo, useRef, useState } from 'react';
import { cn } from '../lib/cn';
import { useDismiss } from '../lib/use-dismiss';

export interface ComboboxOption {
  value: string;
  label: string;
  sublabel?: string;
}

export interface ComboboxProps {
  label: string;
  options: ComboboxOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
}

export function Combobox({ label, options, value, onChange, placeholder = 'Search...', error }: ComboboxProps) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const selected = options.find((o) => o.value === value);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) => o.label.toLowerCase().includes(q) || o.sublabel?.toLowerCase().includes(q));
  }, [options, query]);

  useDismiss(rootRef, () => setOpen(false), open);

  const commit = (option: ComboboxOption) => {
    onChange(option.value);
    setQuery('');
    setOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filtered[activeIndex]) commit(filtered[activeIndex]);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  return (
    <div ref={rootRef} className="relative flex flex-col gap-1.5">
      <label htmlFor={id} className="text-label font-medium text-text">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          role="combobox"
          aria-expanded={open}
          aria-controls={`${id}-listbox`}
          aria-invalid={!!error}
          autoComplete="off"
          value={open ? query : selected?.label ?? ''}
          placeholder={placeholder}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(0);
            setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          className={cn(
            'h-9 w-full rounded-card border bg-surface px-3 pr-9 text-body text-text placeholder:text-text-tertiary',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
            error ? 'border-tone-critical-fg' : 'border-border-strong',
          )}
        />
        <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary" aria-hidden="true" />
      </div>
      {open && (
        <ul id={`${id}-listbox`} role="listbox" className="absolute top-full z-20 mt-1 max-h-60 w-full overflow-auto rounded-card border border-border bg-surface py-1 shadow-e2">
          {filtered.length === 0 ? (
            <li className="px-3 py-2 text-body-sm text-text-tertiary">No matches</li>
          ) : (
            filtered.map((option, index) => (
              <li
                key={option.value}
                role="option"
                aria-selected={option.value === value}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => commit(option)}
                className={cn('flex cursor-pointer flex-col px-3 py-1.5 text-body-sm', index === activeIndex ? 'bg-surface-sunken' : undefined)}
              >
                <span className="text-text">{option.label}</span>
                {option.sublabel && <span className="font-mono text-caption text-text-tertiary">{option.sublabel}</span>}
              </li>
            ))
          )}
        </ul>
      )}
      {error && <p className="text-body-sm text-tone-critical-fg">{error}</p>}
    </div>
  );
}
