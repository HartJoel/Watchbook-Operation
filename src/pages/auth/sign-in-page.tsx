import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '../../components/button';
import { InlineAlert } from '../../components/inline-alert';
import { PasswordField } from '../../components/password-field';
import { TextField } from '../../components/text-field';
import { AuthLayout } from './auth-layout';

// AUTH-02 Sign in
export function SignInPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const returnTo = (location.state as { from?: string } | null)?.from;
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{ identifier?: string; password?: string }>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: typeof fieldErrors = {};
    if (!identifier.trim()) errors.identifier = 'Enter your email or username.';
    if (!password) errors.password = 'Enter your password.';
    setFieldErrors(errors);
    setFormError(null);
    if (Object.keys(errors).length > 0) return;

    setLoading(true);
    // Demo only: type the password "wrong" to see the incorrect-credentials state.
    setTimeout(() => {
      setLoading(false);
      if (password === 'wrong') {
        setFormError('Incorrect email/username or password.');
        return;
      }
      navigate(returnTo ?? '/choose-company');
    }, 400);
  };

  return (
    <AuthLayout>
      <h1 className="text-title-1 font-semibold text-text">Sign in</h1>
      <p className="mt-1 text-body-sm text-text-secondary">Sign in to Watchbook Office.</p>

      <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
        {formError && <InlineAlert tone="critical" title={formError} />}

        <TextField
          label="Email or username"
          autoComplete="username"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          error={fieldErrors.identifier}
        />
        <div className="flex flex-col gap-1.5">
          <PasswordField
            label="Password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={fieldErrors.password}
          />
          <Link to="/forgot-password" className="self-start text-body-sm text-link hover:underline">
            Forgot password?
          </Link>
        </div>

        <Button type="submit" loading={loading} className="w-full">
          Sign in
        </Button>

        <p className="text-center text-body-sm text-text-secondary">
          New to Watchbook?{' '}
          <Link to="/register-company" className="text-link hover:underline">
            Register your company
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
