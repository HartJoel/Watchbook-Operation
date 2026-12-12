import { Moon, Sun } from 'lucide-react';
import type { DemoRole } from '../../lib/mock-data';
import { cn } from '../../lib/cn';
import { useDemo } from '../theme/demo-context';
import { useTheme } from '../theme/theme-context';

const roles: DemoRole[] = ['Company admin', 'Operations manager', 'Supervisor'];

function DemoSwitchRow({ label, checked, onChange }: { label: string; checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-2 py-1 text-left"
    >
      <span className="text-caption text-white/60">{label}</span>
      <span className={cn('relative h-4 w-7 shrink-0 rounded-full transition-colors', checked ? 'bg-white' : 'bg-white/15')}>
        <span className={cn('absolute top-0.5 h-3 w-3 rounded-full bg-brand-ink transition-transform', checked ? 'translate-x-[14px]' : 'translate-x-0.5')} />
      </span>
    </button>
  );
}

/** Dev-only panel: lets anyone previewing the app switch theme, role and the SYS demo states without real auth or a backend. */
export function DemoControls() {
  const { resolved, setPreference } = useTheme();
  const { role, setRole, slowServicesBanner, setSlowServicesBanner, forceNoAccess, setForceNoAccess, sessionExpired, setSessionExpired } = useDemo();

  return (
    <div className="hidden border-t border-white/10 px-3 py-3 lg:block">
      <p className="mb-2 text-caption font-medium uppercase tracking-wide text-white/40">Demo</p>

      <div className="mb-2.5 flex items-center justify-between">
        <span className="text-caption text-white/60">Theme</span>
        <div className="inline-flex rounded-[6px] bg-white/10 p-0.5">
          <button
            type="button"
            aria-pressed={resolved === 'light'}
            onClick={() => setPreference('light')}
            className={cn('flex items-center gap-1 rounded-[4px] px-2 py-1 text-caption font-medium', resolved === 'light' ? 'bg-white text-brand-ink' : 'text-white/70')}
          >
            <Sun size={12} aria-hidden="true" />
            Light
          </button>
          <button
            type="button"
            aria-pressed={resolved === 'night'}
            onClick={() => setPreference('night')}
            className={cn('flex items-center gap-1 rounded-[4px] px-2 py-1 text-caption font-medium', resolved === 'night' ? 'bg-white text-brand-ink' : 'text-white/70')}
          >
            <Moon size={12} aria-hidden="true" />
            Night
          </button>
        </div>
      </div>

      <label className="mb-2.5 flex flex-col gap-1">
        <span className="text-caption text-white/60">Role</span>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value as DemoRole)}
          className="rounded-[6px] border border-white/15 bg-white/10 px-2 py-1.5 text-caption font-medium text-white outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
        >
          {roles.map((r) => (
            <option key={r} value={r} className="text-text">
              {r}
            </option>
          ))}
        </select>
      </label>

      <div className="border-t border-white/10 pt-2">
        <DemoSwitchRow label="SYS-01 Slow services banner" checked={slowServicesBanner} onChange={setSlowServicesBanner} />
        <DemoSwitchRow label="SYS-02 No access page" checked={forceNoAccess} onChange={setForceNoAccess} />
        <DemoSwitchRow label="SYS-03 Session ended" checked={sessionExpired} onChange={setSessionExpired} />
      </div>
    </div>
  );
}
