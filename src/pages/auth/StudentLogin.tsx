import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LoginShell } from '../../layouts/LoginShell';
import { Button, Field, inputClass, ErrorText } from '../../components/ui';
import { useAuth } from '../../lib/auth';

export default function StudentLogin() {
  const { signInWithLoginId } = useAuth();
  const navigate = useNavigate();
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    const { error: err } = await signInWithLoginId(loginId, password);
    setBusy(false);
    if (err) {
      setError(err);
      return;
    }
    navigate('/student', { replace: true });
  }

  return (
    <LoginShell portalLabel="Student Portal">
      <h1 className="font-headline text-headline-lg text-light-on-surface">Student Sign In</h1>
      <p className="font-body text-body-md text-light-on-surface-variant -mt-gutter-sm">
        Sign in with the Student ID or username assigned to you by Siddhant Classes.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
        <Field label="Student ID / Username">
          <input
            type="text"
            value={loginId}
            onChange={(e) => setLoginId(e.target.value)}
            placeholder="e.g. SC-10-01"
            autoComplete="username"
            className={inputClass}
            required
          />
        </Field>
        <Field label="Password">
          <div className="relative flex items-center">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              autoComplete="current-password"
              className={inputClass + ' pr-gutter-xl'}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-gutter-md text-light-on-surface-variant hover:text-light-primary"
            >
              <span className="material-symbols-outlined text-[20px]">
                {showPassword ? 'visibility_off' : 'visibility'}
              </span>
            </button>
          </div>
        </Field>
        <ErrorText>{error}</ErrorText>
        <Button type="submit" disabled={busy}>
          <span>{busy ? 'Signing in…' : 'Login to Student Portal'}</span>
          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
        </Button>
      </form>
      <p className="font-body text-body-sm text-light-on-surface-variant border-t border-light-outline-variant pt-gutter-md">
        Student accounts are issued exclusively by institute teachers upon enrollment. You can only
        view your own records, fees, and standard toppers.
      </p>
      <p className="font-body text-body-sm text-light-on-surface-variant -mt-gutter-sm">
        Teacher?{' '}
        <Link to="/login/teacher" className="text-light-primary hover:underline">
          Sign in here
        </Link>
      </p>
    </LoginShell>
  );
}
