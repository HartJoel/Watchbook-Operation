import { NotebookPen } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/button';
import { Checkbox } from '../../components/checkbox';
import { PasswordField } from '../../components/password-field';
import { TextField } from '../../components/text-field';
import { cn } from '../../lib/cn';

const steps = ['Company', 'Your details', 'Confirm'];

const brandLines = ['Prove every guard was at post.', 'See every patrol, on time.', 'Send clients reports they trust.'];

// AUTH-07 Register company
export function RegisterCompanyPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [company, setCompany] = useState({ name: '', rcNumber: '', city: '', guardCount: '' });
  const [person, setPerson] = useState({ name: '', email: '', phone: '', password: '' });
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [creating, setCreating] = useState(false);

  const canContinueStep1 = company.name && company.rcNumber && company.city && company.guardCount;
  const canContinueStep2 = person.name && person.email && person.phone && person.password.length >= 8;

  const handleCreate = () => {
    setCreating(true);
    setTimeout(() => navigate('/setup'), 500);
  };

  return (
    <div className="flex min-h-screen">
      <div className="flex flex-1 items-center justify-center bg-bg px-6 py-10">
        <div className="w-full max-w-md">
          <div className="mb-6 flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-[8px] bg-brand-ink text-white">
              <NotebookPen size={18} aria-hidden="true" />
            </span>
            <span className="text-body font-semibold text-text">watchbook</span>
          </div>

          <div className="mb-6 flex items-center gap-2">
            {steps.map((label, i) => (
              <div key={label} className="flex flex-1 items-center gap-2">
                <div className={cn('flex h-6 w-6 items-center justify-center rounded-full text-caption font-semibold', i <= step ? 'bg-primary text-primary-contrast' : 'bg-surface-sunken text-text-tertiary')}>{i + 1}</div>
                <span className={cn('text-caption', i <= step ? 'text-text' : 'text-text-tertiary')}>{label}</span>
                {i < steps.length - 1 && <div className="h-px flex-1 bg-border" />}
              </div>
            ))}
          </div>

          {step === 0 && (
            <div className="flex flex-col gap-4">
              <h1 className="text-title-1 font-semibold text-text">Your company</h1>
              <TextField label="Company name" value={company.name} onChange={(e) => setCompany((c) => ({ ...c, name: e.target.value }))} />
              <TextField label="RC number" value={company.rcNumber} onChange={(e) => setCompany((c) => ({ ...c, rcNumber: e.target.value }))} />
              <TextField label="City" value={company.city} onChange={(e) => setCompany((c) => ({ ...c, city: e.target.value }))} />
              <TextField label="Number of guards" type="number" value={company.guardCount} onChange={(e) => setCompany((c) => ({ ...c, guardCount: e.target.value }))} />
              <Button disabled={!canContinueStep1} onClick={() => setStep(1)} className="w-full">
                Continue
              </Button>
            </div>
          )}

          {step === 1 && (
            <div className="flex flex-col gap-4">
              <h1 className="text-title-1 font-semibold text-text">Your details</h1>
              <TextField label="Name" value={person.name} onChange={(e) => setPerson((p) => ({ ...p, name: e.target.value }))} />
              <TextField label="Email" type="email" value={person.email} onChange={(e) => setPerson((p) => ({ ...p, email: e.target.value }))} />
              <TextField label="Phone" value={person.phone} onChange={(e) => setPerson((p) => ({ ...p, phone: e.target.value }))} />
              <PasswordField label="Password" value={person.password} onChange={(e) => setPerson((p) => ({ ...p, password: e.target.value }))} hint="At least 8 characters." />
              <div className="flex gap-2">
                <Button variant="secondary" onClick={() => setStep(0)}>
                  Back
                </Button>
                <Button disabled={!canContinueStep2} onClick={() => setStep(2)} className="flex-1">
                  Continue
                </Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-4">
              <h1 className="text-title-1 font-semibold text-text">Confirm</h1>
              <div className="rounded-card border border-border bg-surface-sunken p-4 text-body-sm">
                <p className="text-text">
                  <span className="font-medium">{company.name}</span> &middot; RC {company.rcNumber} &middot; {company.city}
                </p>
                <p className="text-text-secondary">{company.guardCount} guards</p>
                <div className="my-2 border-t border-border" />
                <p className="text-text">{person.name}</p>
                <p className="text-text-secondary">{person.email} &middot; {person.phone}</p>
              </div>
              <Checkbox label="I agree to the terms of service and privacy policy" checked={acceptedTerms} onChange={(e) => setAcceptedTerms(e.target.checked)} />
              <div className="flex gap-2">
                <Button variant="secondary" onClick={() => setStep(1)}>
                  Back
                </Button>
                <Button disabled={!acceptedTerms} loading={creating} onClick={handleCreate} className="flex-1">
                  Create company
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="hidden w-96 shrink-0 flex-col items-start justify-center gap-6 bg-brand-ink px-10 py-10 text-white lg:flex">
        {brandLines.map((line) => (
          <p key={line} className="text-title-2 font-semibold">
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}
