import { Check } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/button';
import { InlineAlert } from '../../components/inline-alert';
import { cn } from '../../lib/cn';

interface ChecklistStep {
  id: string;
  title: string;
  description: string;
  note?: string;
  path: string;
}

const checklistSteps: ChecklistStep[] = [
  { id: 'rules', title: 'Company rules', description: 'Set attendance and patrol rules for every site.', path: '/settings/company' },
  { id: 'site', title: 'First site and its map area', description: 'Add your first site and draw its check-in radius.', path: '/sites/new' },
  { id: 'checkpoints', title: 'Checkpoints', description: 'Add checkpoints, then print and place QR stickers.', note: 'Stickers must be on site before the first shift.', path: '/sites' },
  { id: 'employees', title: 'Add employees and create guard logins', description: 'Bring your guards and supervisors into Watchbook.', path: '/employees' },
  { id: 'shifts', title: 'First shifts', description: 'Build the roster so guards know when to show up.', path: '/roster' },
];

// OFC-00 Setup checklist
export function SetupChecklistPage() {
  const navigate = useNavigate();
  const [done, setDone] = useState<Record<string, boolean>>({ rules: true, site: true, checkpoints: false, employees: false, shifts: false });

  const doneCount = Object.values(done).filter(Boolean).length;
  const allDone = doneCount === checklistSteps.length;

  const start = (step: ChecklistStep) => {
    setDone((prev) => ({ ...prev, [step.id]: true }));
    navigate(step.path);
  };

  return (
    <div className="mx-auto max-w-xl py-4">
      <div className="rounded-card border border-border bg-surface p-6">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-title-1 font-semibold text-text">Get set up</h1>
          <span className="font-mono text-body-sm text-text-secondary">
            {doneCount} of {checklistSteps.length} done
          </span>
        </div>
        <div className="mb-6 h-1.5 overflow-hidden rounded-full bg-surface-sunken">
          <div className="h-full bg-tone-active-fg transition-all" style={{ width: `${(doneCount / checklistSteps.length) * 100}%` }} />
        </div>

        <ol className="flex flex-col gap-3">
          {checklistSteps.map((step, index) => (
            <li key={step.id} className="flex items-start gap-3 rounded-card border border-border p-3">
              <span className={cn('mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-caption font-semibold', done[step.id] ? 'bg-tone-ok-solid text-tone-ok-solid-text' : 'bg-surface-sunken text-text-tertiary')}>
                {done[step.id] ? <Check size={14} aria-hidden="true" /> : index + 1}
              </span>
              <div className="flex-1">
                <p className="text-body-sm font-medium text-text">{step.title}</p>
                <p className="text-body-sm text-text-secondary">{step.description}</p>
                {step.note && <p className="mt-1 text-caption text-tone-warn-fg">{step.note}</p>}
              </div>
              {!done[step.id] && (
                <Button size="sm" variant="secondary" onClick={() => start(step)}>
                  Start
                </Button>
              )}
            </li>
          ))}
        </ol>

        {!allDone && <InlineAlert tone="info" title="Finish every step to dismiss this checklist." className="mt-5" />}

        <div className="mt-5 flex justify-end">
          <Button variant="secondary" disabled={!allDone} onClick={() => navigate('/live-board')}>
            Dismiss checklist
          </Button>
        </div>
      </div>
    </div>
  );
}
