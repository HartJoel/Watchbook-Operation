import { NotebookPen } from 'lucide-react';
import type { ReactNode } from 'react';

export interface AuthLayoutProps {
  children: ReactNode;
  wide?: boolean;
}

/** Centred card on the ledger-paper background, shared by every sign-in-flow screen. */
export function AuthLayout({ children, wide = false }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-bg px-4 py-10">
      <div className={wide ? 'w-full max-w-[480px]' : 'w-full max-w-[400px]'}>
        <div className="mb-6 flex justify-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-[8px] bg-brand-ink text-white">
            <NotebookPen size={22} aria-hidden="true" />
          </span>
        </div>
        <div className="rounded-sheet border border-border bg-surface p-8">{children}</div>
      </div>
    </div>
  );
}
