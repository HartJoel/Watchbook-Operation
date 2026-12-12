import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { demoUsers, type DemoRole, type DemoUser } from '../../lib/mock-data';

interface DemoContextValue {
  role: DemoRole;
  setRole: (role: DemoRole) => void;
  user: DemoUser;
}

const DemoContext = createContext<DemoContextValue | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<DemoRole>('Operations manager');

  const value = useMemo<DemoContextValue>(() => ({ role, setRole, user: demoUsers[role] }), [role]);

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo(): DemoContextValue {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error('useDemo must be used within a DemoProvider');
  return ctx;
}
