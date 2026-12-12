import type { ReactNode } from 'react';
import { ToastProvider } from '../components/toast';
import { DemoProvider } from './theme/demo-context';
import { ThemeProvider } from './theme/theme-context';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <DemoProvider>
        <ToastProvider>{children}</ToastProvider>
      </DemoProvider>
    </ThemeProvider>
  );
}
