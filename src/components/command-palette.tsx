import { Building2, Search, TriangleAlert, UserRound } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { commandPaletteIndex, type CommandPaletteEntry } from '../lib/mock-data';
import { cn } from '../lib/cn';

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

const kindIcon: Record<CommandPaletteEntry['kind'], typeof UserRound> = {
  Guard: UserRound,
  Site: Building2,
  Incident: TriangleAlert,
};

/** Ctrl/Cmd + K: search guards, sites and incidents by name or code. */
export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matches = q
      ? commandPaletteIndex.filter((e) => e.label.toLowerCase().includes(q) || e.sublabel.toLowerCase().includes(q))
      : commandPaletteIndex;
    const grouped: Record<CommandPaletteEntry['kind'], CommandPaletteEntry[]> = { Guard: [], Site: [], Incident: [] };
    for (const m of matches) grouped[m.kind].push(m);
    return grouped;
  }, [query]);

  const flat = useMemo(() => [...results.Guard, ...results.Site, ...results.Incident], [results]);

  const commit = (entry: CommandPaletteEntry) => {
    navigate(entry.path);
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, flat.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === 'Enter' && flat[activeIndex]) {
        commit(flat[activeIndex]);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, flat, activeIndex]);

  if (!open) return null;

  const renderGroup = (kind: CommandPaletteEntry['kind'], label: string) => {
    const items = results[kind];
    if (items.length === 0) return null;
    const Icon = kindIcon[kind];
    return (
      <div key={kind}>
        <p className="px-3 pb-1 pt-3 text-caption font-medium uppercase tracking-wide text-text-tertiary">{label}</p>
        {items.map((entry) => {
          const index = flat.indexOf(entry);
          return (
            <button
              key={entry.id}
              type="button"
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => commit(entry)}
              className={cn('flex w-full items-center gap-3 px-3 py-2 text-left', index === activeIndex ? 'bg-surface-sunken' : undefined)}
            >
              <Icon size={16} className="text-text-tertiary" aria-hidden="true" />
              <span className="flex flex-col">
                <span className="text-body-sm text-text">{entry.label}</span>
                <span className="font-mono text-caption text-text-tertiary">{entry.sublabel}</span>
              </span>
            </button>
          );
        })}
      </div>
    );
  };

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 pt-[12vh]" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label="Command palette" className="w-full max-w-lg overflow-hidden rounded-sheet border border-border bg-surface shadow-e3" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-2.5 border-b border-border px-3.5 py-3">
          <Search size={16} className="text-text-tertiary" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search guards, sites and incidents..."
            className="flex-1 bg-transparent text-body text-text placeholder:text-text-tertiary outline-none"
          />
          <kbd className="rounded-badge border border-border bg-surface-sunken px-1.5 py-0.5 text-caption text-text-tertiary">Esc</kbd>
        </div>
        <div className="max-h-80 overflow-y-auto py-1">
          {flat.length === 0 ? (
            <p className="px-3 py-6 text-center text-body-sm text-text-tertiary">No matches</p>
          ) : (
            <>
              {renderGroup('Guard', 'Guards')}
              {renderGroup('Site', 'Sites')}
              {renderGroup('Incident', 'Incidents')}
            </>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
