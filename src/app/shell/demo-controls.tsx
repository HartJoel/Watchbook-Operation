import { Moon, Sun } from 'lucide-react';
import type { DemoRole } from '../../lib/mock-data';
import { cn } from '../../lib/cn';
import { useDemo } from '../theme/demo-context';
import { useTheme } from '../theme/theme-context';

const roles: DemoRole[] = ['Company admin', 'Operations manager', 'Supervisor'];

/** Dev-only panel: lets anyone previewing the app switch theme and role without real auth. */
export function DemoControls() {
  const { resolved, setPreference } = useTheme();
  const { role, setRole } = useDemo();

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

      <label className="flex flex-col gap-1">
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
    </div>
  );
}
