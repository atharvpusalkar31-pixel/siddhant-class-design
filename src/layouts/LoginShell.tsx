import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

export function LoginShell({
  portalLabel,
  children,
}: {
  portalLabel: string;
  children: ReactNode;
}) {
  return (
    <div className="bg-light-background text-light-on-surface font-body antialiased min-h-screen flex flex-col">
      <div className="flex-1 flex items-center justify-center px-gutter-md py-section">
        <div className="w-full max-w-[440px] flex flex-col gap-gutter-lg">
          <Link to="/" className="flex items-center justify-center gap-gutter-sm">
            <div className="w-9 h-9 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[20px]">school</span>
            </div>
            <div>
              <p className="font-headline text-title-md text-light-primary leading-tight">
                Siddhant Classes
              </p>
              <p className="font-body text-label-md text-light-on-surface-variant">
                Gangavesh, Kolhapur
              </p>
            </div>
          </Link>
          <span className="inline-flex w-fit mx-auto items-center px-gutter-sm py-gutter-xs rounded-full bg-light-primary-tint text-light-on-primary-tint font-label text-label-md">
            {portalLabel}
          </span>
          <div className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            {children}
          </div>
        </div>
      </div>
      <footer className="py-gutter-md text-center">
        <Link to="/" className="font-label text-label-md text-light-primary hover:underline">
          Back to Public Website
        </Link>
      </footer>
    </div>
  );
}
