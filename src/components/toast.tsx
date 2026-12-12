import { CircleCheck, Info, OctagonAlert, X } from 'lucide-react';
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../lib/cn';

export type ToastTone = 'success' | 'error' | 'info';

interface ToastRecord {
  id: string;
  tone: ToastTone;
  message: string;
}

interface ToastContextValue {
  success: (message: string) => void;
  error: (message: string) => void;
  info: (message: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const toneConfig: Record<ToastTone, { icon: typeof CircleCheck; classes: string }> = {
  success: { icon: CircleCheck, classes: 'text-tone-ok-fg' },
  error: { icon: OctagonAlert, classes: 'text-tone-critical-fg' },
  info: { icon: Info, classes: 'text-tone-active-fg' },
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);

  const dismiss = useCallback((id: string) => setToasts((prev) => prev.filter((t) => t.id !== id)), []);

  const push = useCallback(
    (tone: ToastTone, message: string) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      setToasts((prev) => [...prev, { id, tone, message }]);
      setTimeout(() => dismiss(id), 5000);
    },
    [dismiss],
  );

  const value = useMemo<ToastContextValue>(
    () => ({
      success: (message) => push('success', message),
      error: (message) => push('error', message),
      info: (message) => push('info', message),
    }),
    [push],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      {createPortal(
        <div className="fixed bottom-4 right-4 z-[60] flex w-80 flex-col gap-2">
          {toasts.map((toast) => {
            const { icon: Icon, classes } = toneConfig[toast.tone];
            return (
              <div key={toast.id} role="status" className="flex items-start gap-2.5 rounded-card border border-border bg-surface px-3.5 py-3 shadow-e2">
                <Icon size={18} className={cn('mt-0.5 shrink-0', classes)} aria-hidden="true" />
                <p className="flex-1 text-body-sm text-text">{toast.message}</p>
                <button type="button" aria-label="Dismiss" onClick={() => dismiss(toast.id)} className="text-text-tertiary hover:text-text">
                  <X size={14} />
                </button>
              </div>
            );
          })}
        </div>,
        document.body,
      )}
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within a ToastProvider');
  return ctx;
}
