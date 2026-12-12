import { cn } from '../lib/cn';

export interface TabItem {
  value: string;
  label: string;
  content: React.ReactNode;
}

export interface TabsProps {
  value: string;
  onChange: (value: string) => void;
  items: TabItem[];
  className?: string;
}

export function Tabs({ value, onChange, items, className }: TabsProps) {
  const activeIndex = Math.max(0, items.findIndex((item) => item.value === value));

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const delta = e.key === 'ArrowRight' ? 1 : -1;
    const next = (activeIndex + delta + items.length) % items.length;
    onChange(items[next].value);
  };

  return (
    <div className={className}>
      <div role="tablist" className="flex gap-1 border-b border-border" onKeyDown={handleKeyDown}>
        {items.map((item) => {
          const selected = item.value === value;
          return (
            <button
              key={item.value}
              role="tab"
              type="button"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(item.value)}
              className={cn(
                'relative px-3 py-2 text-body-sm font-medium transition-colors',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                selected ? 'text-primary' : 'text-text-secondary hover:text-text',
              )}
            >
              {item.label}
              {selected && <span className="absolute inset-x-0 -bottom-px h-0.5 bg-primary" />}
            </button>
          );
        })}
      </div>
      <div role="tabpanel" className="pt-4">
        {items.find((item) => item.value === value)?.content}
      </div>
    </div>
  );
}
