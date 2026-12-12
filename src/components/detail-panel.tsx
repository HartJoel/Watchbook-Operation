import { X } from 'lucide-react';
import { useEffect, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../lib/cn';
import { IconButton } from './icon-button';

export interface DetailPanelProps {
  open: boolean;
  onClose: () => void;
  title: string;
  meta?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  wide?: boolean;
}

/** 480px right panel (640px when `wide`). The list behind it stays visible and keeps its scroll position. */
export function DetailPanel({ open, onClose, title, meta, children, footer, wide = false }: DetailPanelProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-40 flex justify-end">
      {/* Transparent: the list behind stays fully visible, not dimmed. Catches outside clicks only. */}
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-panel-title"
        className={cn('relative flex h-full flex-col border-l border-border bg-surface shadow-e3', wide ? 'w-[640px]' : 'w-[480px]')}
      >
        <div className="flex items-start justify-between gap-3 border-b border-border px-5 py-4">
          <div>
            <h2 id="detail-panel-title" className="text-title-2 font-semibold text-text">
              {title}
            </h2>
            {meta && <div className="mt-1 flex items-center gap-2">{meta}</div>}
          </div>
          <IconButton icon={<X size={18} />} label="Close panel" onClick={onClose} />
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>
        {footer && <div className="flex justify-end gap-2 border-t border-border bg-surface px-5 py-3">{footer}</div>}
      </div>
    </div>,
    document.body,
  );
}
