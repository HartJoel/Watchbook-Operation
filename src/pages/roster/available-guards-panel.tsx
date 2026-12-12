import { Search } from 'lucide-react';
import { useState } from 'react';
import { staffFullName, staffMembers } from '../../lib/mock-data';

export function AvailableGuardsPanel() {
  const [search, setSearch] = useState('');

  const guards = staffMembers.filter((s) => s.jobRole === 'GUARD' && s.employmentStatus === 'ACTIVE' && staffFullName(s).toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="w-64 shrink-0 rounded-card border border-border bg-surface p-3">
      <h2 className="mb-2 text-title-2 font-semibold text-text">Available guards</h2>
      <div className="mb-2 flex h-9 items-center gap-2 rounded-card border border-border-strong bg-surface-sunken px-2.5">
        <Search size={14} className="text-text-tertiary" aria-hidden="true" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search guards"
          className="w-full bg-transparent text-body-sm text-text placeholder:text-text-tertiary outline-none"
        />
      </div>
      <p className="mb-2 text-caption text-text-tertiary">Drag a guard onto a shift.</p>
      <ul className="flex flex-col gap-1.5">
        {guards.map((guard) => (
          <li
            key={guard.id}
            draggable
            onDragStart={(e) => e.dataTransfer.setData('text/guard-id', guard.id)}
            className="cursor-grab rounded-card border border-border bg-surface-sunken px-2.5 py-2 text-body-sm text-text active:cursor-grabbing"
          >
            {staffFullName(guard)}
            <span className="ml-1.5 font-mono text-caption text-text-tertiary">{guard.staffNumber}</span>
          </li>
        ))}
        {guards.length === 0 && <li className="text-body-sm text-text-tertiary">No guards match.</li>}
      </ul>
    </div>
  );
}
