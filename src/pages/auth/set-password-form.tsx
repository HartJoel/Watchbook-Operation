import { CircleCheck, CircleDashed, OctagonAlert } from 'lucide-react';
import { type ReactNode, useState } from 'react';
import { Button } from '../../components/button';
import { PasswordField } from '../../components/password-field';
import { cn } from '../../lib/cn';
import { MIN_PASSWORD_LENGTH, passwordStrength, type PasswordStrength } from '../../lib/password-strength';

const strengthMeta: Record<PasswordStrength, { label: string; icon: typeof CircleCheck; className: string }> = {
  weak: { label: 'Weak', icon: OctagonAlert, className: 'text-tone-critical-fg' },
  fair: { label: 'Fair', icon: CircleDashed, className: 'text-tone-warn-fg' },
  strong: { label: 'Strong', icon: CircleCheck, className: 'text-tone-ok-fg' },
};

export interface SetPasswordFormProps {
  onSubmit: (password: string) => void;
  submitLabel: string;
  loading?: boolean;
  note?: ReactNode;
}

/** New + confirm password, with a live strength check and a live match check. Shared by AUTH-04 and AUTH-05. */
export function SetPasswordForm({ onSubmit, submitLabel, loading = false, note }: SetPasswordFormProps) {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const strength = strengthMeta[passwordStrength(password)];
  const confirmTouched = confirm.length > 0;
  const matches = confirmTouched && password === confirm;
  const canSubmit = password.length >= MIN_PASSWORD_LENGTH && password === confirm;

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        if (canSubmit) onSubmit(password);
      }}
    >
      <div className="flex flex-col gap-1.5">
        <PasswordField label="New password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        {password.length > 0 && (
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

      {note && <p className="text-body-sm text-text-secondary">{note}</p>}

      <Button type="submit" disabled={!canSubmit} loading={loading} className="w-full">
        {submitLabel}
      </Button>
    </form>
  );
}
