import { CircleCheck } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../../components/button';
import { AuthLayout } from './auth-layout';
import { SetPasswordForm } from './set-password-form';

// AUTH-04 Reset password (reached from the email link)
export function ResetPasswordPage() {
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
          <h1 className="text-title-1 font-semibold text-text">Password reset</h1>
          <p className="text-body-sm text-text-secondary">Sign in with your new password.</p>
          <Button className="mt-2 w-full" onClick={() => navigate('/sign-in')}>
            Continue to sign in
          </Button>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <h1 className="text-title-1 font-semibold text-text">Reset your password</h1>
      <p className="mt-1 text-body-sm text-text-secondary">Choose a new password for your account.</p>

      <div className="mt-6">
        <SetPasswordForm submitLabel="Reset password" loading={loading} onSubmit={handleSubmit} note="You'll be signed out on other devices." />
      </div>

      <Link to="/sign-in" className="mt-4 block text-center text-body-sm text-link hover:underline">
        Back to sign in
      </Link>
    </AuthLayout>
  );
}
