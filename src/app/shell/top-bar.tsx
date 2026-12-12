import { Bell, ChevronDown, LogOut, Search, Settings, User } from 'lucide-react';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Avatar } from '../../components/avatar';
import { useDismiss } from '../../lib/use-dismiss';
import { company, unreadAlertsCount } from '../../lib/mock-data';
import { useDemo } from '../theme/demo-context';
import { NotificationsPanel } from './notifications-panel';

export interface TopBarProps {
  onOpenCommandPalette: () => void;
}

export function TopBar({ onOpenCommandPalette }: TopBarProps) {
  const { user } = useDemo();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  useDismiss(menuRef, () => setMenuOpen(false), menuOpen);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const notificationsRef = useRef<HTMLDivElement>(null);
  useDismiss(notificationsRef, () => setNotificationsOpen(false), notificationsOpen);
  const isMac = typeof navigator !== 'undefined' && navigator.platform.toLowerCase().includes('mac');

  return (
    <header className="flex h-14 shrink-0 items-center gap-4 border-b border-border bg-surface px-6">
      <p className="text-body font-semibold text-text">{company.shortName}</p>

      <button
        type="button"
        onClick={onOpenCommandPalette}
        className="ml-2 flex h-9 flex-1 max-w-md items-center gap-2 rounded-card border border-border-strong bg-surface-sunken px-3 text-body-sm text-text-tertiary hover:bg-border/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <Search size={15} aria-hidden="true" />
        <span className="flex-1 text-left">Search guards, sites and incidents</span>
        <kbd className="rounded-badge border border-border-strong bg-surface px-1.5 py-0.5 font-mono text-caption">{isMac ? 'Cmd K' : 'Ctrl K'}</kbd>
      </button>

      <div className="ml-auto flex items-center gap-3">
        <div ref={notificationsRef} className="relative">
          <button
            type="button"
            onClick={() => setNotificationsOpen((o) => !o)}
            aria-expanded={notificationsOpen}
            aria-label={`Notifications, ${unreadAlertsCount} unread`}
            className="relative flex h-9 w-9 items-center justify-center rounded-card text-text-secondary hover:bg-surface-sunken hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Bell size={18} aria-hidden="true" />
            {unreadAlertsCount > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-tone-critical-solid px-1 font-mono text-[10px] font-semibold text-tone-critical-solid-text">
                {unreadAlertsCount}
              </span>
            )}
          </button>
          {notificationsOpen && <NotificationsPanel onClose={() => setNotificationsOpen(false)} />}
        </div>

        <div ref={menuRef} className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            className="flex items-center gap-2 rounded-card py-1 pl-1 pr-2 hover:bg-surface-sunken focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Avatar name={user.name} size={32} />
            <span className="text-left">
              <span className="block text-body-sm font-medium leading-tight text-text">{user.name}</span>
              <span className="block text-caption leading-tight text-text-tertiary">{user.role}</span>
            </span>
            <ChevronDown size={14} className="text-text-tertiary" aria-hidden="true" />
          </button>

          {menuOpen && (
            <div role="menu" className="absolute right-0 top-full z-20 mt-1 w-56 overflow-hidden rounded-card border border-border bg-surface py-1 shadow-e2">
              <Link role="menuitem" to="/account" onClick={() => setMenuOpen(false)} className="flex w-full items-center gap-2.5 px-3 py-2 text-body-sm text-text hover:bg-surface-sunken">
                <User size={15} className="text-text-tertiary" aria-hidden="true" />
                My account
              </Link>
              <Link role="menuitem" to="/settings/company" onClick={() => setMenuOpen(false)} className="flex w-full items-center gap-2.5 px-3 py-2 text-body-sm text-text hover:bg-surface-sunken">
                <Settings size={15} className="text-text-tertiary" aria-hidden="true" />
                Company settings
              </Link>
              <div className="my-1 border-t border-border" />
              <button role="menuitem" type="button" className="flex w-full items-center gap-2.5 px-3 py-2 text-body-sm text-text hover:bg-surface-sunken" onClick={() => setMenuOpen(false)}>
                <LogOut size={15} className="text-text-tertiary" aria-hidden="true" />
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
