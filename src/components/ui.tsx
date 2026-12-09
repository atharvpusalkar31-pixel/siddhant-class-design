import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../lib/auth';

export function Button({
  children,
  variant = 'primary',
  type = 'button',
  onClick,
  className = '',
  disabled,
}: {
  children: ReactNode;
  variant?: 'primary' | 'outline' | 'danger';
  type?: 'button' | 'submit';
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}) {
  const styles =
    variant === 'primary'
      ? 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
      : variant === 'danger'
        ? 'bg-light-error text-light-on-error hover:opacity-90'
        : 'border border-light-outline-variant bg-light-surface text-light-primary hover:bg-light-surface-container';
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded font-label text-label-lg transition-colors duration-state-change disabled:opacity-50 ${styles} ${className}`}
    >
      {children}
    </button>
  );
}

export function Badge({
  children,
  tone = 'neutral',
}: {
  children: ReactNode;
  tone?: 'success' | 'warning' | 'error' | 'neutral' | 'primary';
}) {
  const tones: Record<string, string> = {
    success: 'bg-light-secondary-container text-light-on-secondary-container',
    warning: 'bg-light-warning-container text-light-on-warning-container',
    error: 'bg-light-error-container text-light-on-error-container',
    primary: 'bg-light-primary-tint text-light-on-primary-tint',
    neutral: 'bg-light-surface-container text-light-on-surface-variant',
  };
  return (
    <span
      className={`inline-flex items-center px-gutter-sm py-gutter-xs rounded-full font-label text-label-md ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`bg-light-surface border border-light-outline-variant rounded-lg ${className}`}>
      {children}
    </div>
  );
}

export function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="flex flex-col gap-gutter-xs">
      <span className="font-label text-label-md text-light-on-surface-variant">{label}</span>
      {children}
    </label>
  );
}

export const inputClass =
  'w-full rounded border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none';

export function ErrorText({ children }: { children: ReactNode }) {
  if (!children) return null;
  return <p className="font-body text-body-sm text-light-error">{children}</p>;
}

export function PageLoader() {
  return (
    <div className="min-h-screen bg-light-background flex items-center justify-center">
      <span className="material-symbols-outlined text-[32px] text-light-primary animate-spin">
        progress_activity
      </span>
    </div>
  );
}

export function RequireRole({ role, children }: { role: 'teacher' | 'student'; children: ReactNode }) {
  const { profile, loading } = useAuth();
  if (loading) return <PageLoader />;
  if (!profile) return <Navigate to="/" replace />;
  if (profile.role !== role) {
    return <Navigate to={profile.role === 'teacher' ? '/teacher' : '/student'} replace />;
  }
  return <>{children}</>;
}
