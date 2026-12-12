import { CircleCheck, CircleDashed, OctagonAlert } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../../components/button';
import { PasswordField } from '../../components/password-field';
import { useToast } from '../../components/toast';
import { cn } from '../../lib/cn';
import { MIN_PASSWORD_LENGTH, passwordStrength, type PasswordStrength } from '../../lib/password-strength';

const strengthMeta: Record<PasswordStrength, { label: string; icon: typeof CircleCheck; className: string }> = {
  weak: { label: 'Weak', icon: OctagonAlert, className: 'text-tone-critical-fg' },
  fair: { label: 'Fair', icon: CircleDashed, className: 'text-tone-warn-fg' },
  strong: { label: 'Strong', icon: CircleCheck, className: 'text-tone-ok-fg' },
};

export function ChangePasswordCard() {
  const toast = useToast();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [saving, setSaving] = useState(false);

  const strength = strengthMeta[passwordStrength(next)];
  const confirmTouched = confirm.length > 0;
  const matches = confirmTouched && next === confirm;
  const canSubmit = current.length > 0 && next.length >= MIN_PASSWORD_LENGTH && next === confirm;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setCurrent('');
      setNext('');
      setConfirm('');
      toast.success('Password changed');
    }, 400);
  };

  return (
    <section className="rounded-card border border-border bg-surface p-5">
      <h2 className="text-title-2 font-semibold text-text">Change password</h2>
      <form className="mt-4 flex max-w-sm flex-col gap-4" onSubmit={handleSubmit}>
        <PasswordField label="Current password" autoComplete="current-password" value={current} onChange={(e) => setCurrent(e.target.value)} />

        <div className="flex flex-col gap-1.5">
          <PasswordField label="New password" autoComplete="new-password" value={next} onChange={(e) => setNext(e.target.value)} />
          {next.length > 0 && (
            <p className={cn('flex items-center gap-1.5 text-body-sm font-medium', strength.className)}>
              <strength.icon size={14} aria-hidden="true" />
              {strength.label}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <PasswordField label="Confirm new password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
          {confirmTouched && (
            <p className={cn('flex items-center gap-1.5 text-body-sm font-medium', matches ? 'text-tone-ok-fg' : 'text-tone-critical-fg')}>
              {matches ? <CircleCheck size={14} aria-hidden="true" /> : <OctagonAlert size={14} aria-hidden="true" />}
              {matches ? 'Passwords match' : "Passwords don't match"}
            </p>
          )}
        </div>

        <Button type="submit" disabled={!canSubmit} loading={saving} className="self-start">
          Change password
        </Button>
      </form>
    </section>
  );
}
