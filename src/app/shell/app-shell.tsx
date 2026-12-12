import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Banner } from '../../components/banner';
import { CommandPalette } from '../../components/command-palette';
import { SessionExpiredModal } from '../../pages/sys/session-expired-modal';
import { SysErrorPage } from '../../pages/sys/sys-error-page';
import { useDemo } from '../theme/demo-context';
import { Sidebar } from './sidebar';
import { TopBar } from './top-bar';

export function AppShell() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const { slowServicesBanner, forceNoAccess } = useDemo();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen(true);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="flex h-screen bg-bg print:hidden">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar onOpenCommandPalette={() => setPaletteOpen(true)} />
        {slowServicesBanner && <Banner tone="maintenance" message="Some Watchbook services are slow right now. Data may be a few minutes behind." />}
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-[1600px] px-6 py-6">{forceNoAccess ? <SysErrorPage variant="no-access" /> : <Outlet />}</div>
        </main>
      </div>
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      <SessionExpiredModal />
    </div>
  );
}
