import { NotebookPen } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { cn } from '../../lib/cn';
import { DemoControls } from './demo-controls';
import { galleryNavItem, navGroups } from './nav-items';

export function Sidebar() {
  return (
    <aside className="flex h-screen w-16 shrink-0 flex-col bg-brand-ink text-white lg:w-60">
      <div className="flex h-14 shrink-0 items-center gap-2 border-b border-white/10 px-3 lg:px-4">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-white/10">
          <NotebookPen size={18} aria-hidden="true" />
        </span>
        <span className="hidden text-body font-semibold tracking-[-0.01em] lg:inline">watchbook</span>
      </div>

      <nav className="flex-1 overflow-y-auto px-2 py-3 lg:px-3" aria-label="Main">
        {navGroups.map((group) => (
          <div key={group.label} className="mb-4">
            <p className="hidden px-2 pb-1 text-caption font-medium uppercase tracking-wide text-white/50 lg:block">{group.label}</p>
            <ul className="flex flex-col gap-0.5">
              {group.items.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    title={item.label}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-3 rounded-[6px] px-2.5 py-2 text-body-sm font-medium transition-colors',
                        'justify-center lg:justify-start',
                        isActive ? 'bg-white/15 text-white' : 'text-white/75 hover:bg-white/10 hover:text-white',
                      )
                    }
                  >
                    <item.icon size={18} className="shrink-0" aria-hidden="true" />
                    <span className="hidden lg:inline">{item.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-white/10 px-2 py-2 lg:px-3">
        <NavLink
          to={galleryNavItem.path}
          title={galleryNavItem.label}
          className={({ isActive }) =>
            cn(
              'flex items-center gap-3 rounded-[6px] px-2.5 py-2 text-body-sm font-medium transition-colors',
              'justify-center lg:justify-start',
              isActive ? 'bg-white/15 text-white' : 'text-white/60 hover:bg-white/10 hover:text-white',
            )
          }
        >
          <galleryNavItem.icon size={18} className="shrink-0" aria-hidden="true" />
          <span className="hidden lg:inline">{galleryNavItem.label}</span>
        </NavLink>
      </div>

      <DemoControls />
    </aside>
  );
}
