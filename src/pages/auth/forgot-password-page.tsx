import { MailCheck } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/button';
import { TextField } from '../../components/text-field';
import { AuthLayout } from './auth-layout';

// AUTH-03 Forgot password
export function ForgotPasswordPage() {
  const [identifier, setIdentifier] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) {
      setError('Enter your email or username.');
      return;
    }
    setError(undefined);
    setSent(true);
  };

  if (sent) {
    return (
      <AuthLayout>
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-tone-ok-tint text-tone-ok-fg">
            <MailCheck size={22} aria-hidden="true" />
          </span>
          <h1 className="text-title-1 font-semibold text-text">Check your email</h1>
          <p className="text-body-sm text-text-secondary">
            If an account exists for <span className="font-medium text-text">{identifier}</span>, we've sent a link to reset the password.
          </p>
          <Link to="/sign-in" className="mt-2 text-body-sm text-link hover:underline">
            Back to sign in
          </Link>
          <Link to="/reset-password" className="text-caption text-text-tertiary hover:underline">
            Demo: open the reset-password screen
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <h1 className="text-title-1 font-semibold text-text">Forgot password</h1>
      <p className="mt-1 text-body-sm text-text-secondary">Enter your email or username and we'll send you a reset link.</p>

      <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
        <TextField label="Email or username" autoComplete="username" value={identifier} onChange={(e) => setIdentifier(e.target.value)} error={error} />
        <Button type="submit" className="w-full">
          Send reset link
        </Button>
        <Link to="/sign-in" className="self-center text-body-sm text-link hover:underline">
          Back to sign in
        </Link>
      </form>
    </AuthLayout>
  );
}
