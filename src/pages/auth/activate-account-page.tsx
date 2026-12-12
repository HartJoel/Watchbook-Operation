import { CircleCheck } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/button';
import { company, demoUsers } from '../../lib/mock-data';
import { AuthLayout } from './auth-layout';
import { SetPasswordForm } from './set-password-form';

const inviter = demoUsers['Company admin'];

// AUTH-05 Activate account (invite)
export function ActivateAccountPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDone(true);
    }, 400);
  };

  if (done) {
    return (
      <AuthLayout>
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-tone-ok-tint text-tone-ok-fg">
            <CircleCheck size={22} aria-hidden="true" />
          </span>
          <h1 className="text-title-1 font-semibold text-text">Account activated</h1>
          <p className="text-body-sm text-text-secondary">Sign in to get started.</p>
          <Button className="mt-2 w-full" onClick={() => navigate('/sign-in')}>
            Continue to sign in
          </Button>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <h1 className="text-title-1 font-semibold text-text">
        {inviter.name} invited you to {company.shortName}
      </h1>
      <p className="mt-1 text-body-sm text-text-secondary">Set a password to activate your account.</p>

      <div className="mt-6">
        <SetPasswordForm submitLabel="Activate account" loading={loading} onSubmit={handleSubmit} />
      </div>
    </AuthLayout>
  );
}
