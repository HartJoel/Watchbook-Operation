import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { demoUsers, type DemoRole, type DemoUser } from '../../lib/mock-data';

interface DemoContextValue {
  role: DemoRole;
  setRole: (role: DemoRole) => void;
  user: DemoUser;
  /** SYS-01: a warn banner under the top bar saying Watchbook services are slow. */
  slowServicesBanner: boolean;
  setSlowServicesBanner: (value: boolean) => void;
  /** SYS-02: forces the current page to show the "no access" state instead of its real content. */
  forceNoAccess: boolean;
  setForceNoAccess: (value: boolean) => void;
  /** SYS-03: shows the session-ended modal over the current page. */
  sessionExpired: boolean;
  setSessionExpired: (value: boolean) => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<DemoRole>('Operations manager');
  const [slowServicesBanner, setSlowServicesBanner] = useState(false);
  const [forceNoAccess, setForceNoAccess] = useState(false);
  const [sessionExpired, setSessionExpired] = useState(false);

  const value = useMemo<DemoContextValue>(
    () => ({
      role,
      setRole,
      user: demoUsers[role],
      slowServicesBanner,
      setSlowServicesBanner,
      forceNoAccess,
      setForceNoAccess,
      sessionExpired,
      setSessionExpired,
    }),
    [role, slowServicesBanner, forceNoAccess, sessionExpired],
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo(): DemoContextValue {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error('useDemo must be used within a DemoProvider');
  return ctx;
}
