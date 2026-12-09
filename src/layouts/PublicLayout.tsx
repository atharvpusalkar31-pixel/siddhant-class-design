import { useState } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/teachers', label: 'Our Teachers' },
  { to: '/subjects', label: 'Subjects & Standards' },
  { to: '/contact', label: 'Contact & Location' },
];

export function PublicHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="bg-light-surface border-b border-light-outline-variant sticky top-0 z-30">
      <div className="max-w-[1200px] mx-auto px-gutter-md lg:px-gutter-xl py-gutter-md flex items-center justify-between gap-gutter-md">
        <Link to="/" className="flex items-center gap-gutter-sm">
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

        <nav aria-label="Public Navigation" className="hidden lg:flex items-center gap-gutter-lg">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <Link
            to="/login"
            className="inline-flex items-center gap-gutter-xs px-gutter-sm sm:px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              login
            </span>
            <span>Portal Login</span>
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded border border-light-outline-variant text-light-on-surface"
          >
            <span className="material-symbols-outlined text-[20px]">menu</span>
          </button>
        </div>
      </div>
      <div
        className={`${menuOpen ? 'flex' : 'hidden'} lg:hidden border-t border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm flex-col gap-gutter-xs`}
      >
        {NAV.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            onClick={() => setMenuOpen(false)}
            className="py-gutter-xs font-label text-label-lg text-light-on-surface-variant"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </header>
  );
}

export function PublicFooter() {
  return (
    <footer className="bg-light-surface-container-low border-t border-light-outline-variant py-gutter-lg">
      <div className="max-w-[1200px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
        <div>
          <p className="font-headline text-title-sm text-light-primary">Siddhant Classes</p>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Gangavesh, Kolhapur, Maharashtra, India · Standards 5th–10th (Semi-English)
          </p>
        </div>
        <div className="flex items-center gap-gutter-md">
          <Link to="/login/teacher" className="font-label text-label-md text-light-primary hover:underline">
            Teacher Login
          </Link>
          <Link to="/login/student" className="font-label text-label-md text-light-primary hover:underline">
            Student Login
          </Link>
        </div>
      </div>
    </footer>
  );
}

export function PublicPage({ children }: { children: ReactNode }) {
  return (
    <div className="bg-light-background text-light-on-surface font-body antialiased min-h-screen flex flex-col">
      <PublicHeader />
      <main className="flex-1">{children}</main>
      <PublicFooter />
    </div>
  );
}
