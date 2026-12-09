import { useState } from 'react';
import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/auth';
import type { Profile } from '../lib/supabase';

export type NavItem = { to: string; icon: string; label: string };

export function PortalLayout({
  portalName,
  navItems,
  title,
  toolbar,
  children,
}: {
  portalName: string;
  navItems: NavItem[];
  title: string;
  toolbar?: ReactNode;
  children: ReactNode;
}) {
  const { profile, signOut } = useAuth();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const prof = profile as Profile | null;

  const initials = prof
    ? prof.full_name
        .split(' ')
        .map((p) => p[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : '';

  async function handleLogout() {
    await signOut();
    navigate('/');
  }

  const nav = (
    <nav aria-label={`${portalName} Navigation`} className="flex flex-col gap-gutter-xs">
      {navItems.map((item) => (
        <NavLink key={item.to} item={item} onNavigate={() => setDrawerOpen(false)} />
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-light-background">
      <div
        id="mobile-backdrop"
        className={`fixed inset-0 bg-light-on-surface/40 z-40 lg:hidden ${drawerOpen ? '' : 'hidden'}`}
        onClick={() => setDrawerOpen(false)}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[260px] bg-light-surface-container-low border-r border-light-outline-variant flex flex-col justify-between transform ${
          drawerOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 lg:static transition-transform duration-surface-enter`}
      >
        <div className="flex flex-col gap-gutter-lg p-gutter-md">
          <div className="flex items-center justify-between px-gutter-sm pt-gutter-xs">
            <div className="flex items-center gap-gutter-sm">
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
            </div>
            <button
              type="button"
              className="lg:hidden p-1 text-light-on-surface-variant"
              aria-label="Close menu"
              onClick={() => setDrawerOpen(false)}
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>

          <div className="px-gutter-sm">
            <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-light-primary-tint text-light-on-primary-tint font-label text-label-md">
              {portalName}
            </span>
          </div>

          {nav}
        </div>

        <div className="p-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm px-gutter-xs">
            <div className="w-8 h-8 rounded-full bg-light-primary-tint text-light-primary flex items-center justify-center font-title text-title-sm shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="font-title text-title-sm text-light-on-surface truncate">
                {prof?.full_name}
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {prof?.login_id}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center justify-between px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface text-light-error hover:bg-light-error-container/30 font-label text-label-md transition-colors duration-state-change"
          >
            <span>Logout</span>
            <span className="material-symbols-outlined text-[16px]">logout</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="lg:hidden flex items-center justify-between px-gutter-md py-gutter-sm bg-light-surface border-b border-light-outline-variant sticky top-0 z-30">
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="p-1.5 rounded border border-light-outline-variant text-light-on-surface"
            >
              <span className="material-symbols-outlined text-[20px]">menu</span>
            </button>
            <div>
              <p className="font-headline text-title-sm text-light-primary">Siddhant Classes</p>
              <p className="font-body text-label-md text-light-on-surface-variant">{title}</p>
            </div>
          </div>
          <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
            AY 2026–27
          </span>
        </header>

        <header className="hidden lg:flex items-center justify-between px-gutter-xl py-gutter-md bg-light-surface border-b border-light-outline-variant">
          <h1 className="font-headline text-headline-lg text-light-on-surface">{title}</h1>
          <div className="flex items-center gap-gutter-sm">{toolbar}</div>
        </header>

        <main className="flex-1 p-gutter-md lg:p-gutter-xl max-w-[1200px] w-full mx-auto flex flex-col gap-gutter-lg">
          {children}
        </main>
      </div>
    </div>
  );
}

import { Link, useLocation } from 'react-router-dom';

function NavLink({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  const location = useLocation();
  const active = location.pathname === item.to;
  return (
    <Link
      to={item.to}
      onClick={onNavigate}
      aria-current={active ? 'page' : undefined}
      className={`flex items-center gap-gutter-sm px-gutter-sm py-gutter-sm rounded font-label text-label-lg transition-colors duration-state-change ${
        active
          ? 'bg-light-primary text-light-on-primary'
          : 'text-light-on-surface hover:bg-light-surface-container'
      }`}
    >
      <span
        className={`material-symbols-outlined text-[20px] ${
          active ? '' : 'text-light-on-surface-variant'
        }`}
      >
        {item.icon}
      </span>
      <span>{item.label}</span>
    </Link>
  );
}
