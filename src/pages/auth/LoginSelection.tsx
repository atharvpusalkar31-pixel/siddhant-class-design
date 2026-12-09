import { Link } from 'react-router-dom';
import { LoginShell } from '../../layouts/LoginShell';

const PORTALS = [
  {
    to: '/login/teacher',
    icon: 'badge',
    title: 'Teacher Portal',
    body: 'For Amit Powar, Kedar Pusalkar, and Swapna Pusalkar to manage calendars, exams, marks, students, attendance, and fees.',
    cta: 'Continue to Teacher Login',
  },
  {
    to: '/login/student',
    icon: 'person',
    title: 'Student Portal',
    body: 'For Semi-English students (Standards 5th–10th) to view standard toppers, personal exam records, fees, and notifications.',
    cta: 'Continue to Student Login',
  },
];

export default function LoginSelection() {
  return (
    <LoginShell portalLabel="Portal Login">
      <h1 className="font-headline text-headline-lg text-light-on-surface">Select Your Portal</h1>
      <p className="font-body text-body-md text-light-on-surface-variant -mt-gutter-sm">
        Sign in with your institute-issued Teacher ID or Student ID.
      </p>
      <div className="flex flex-col gap-gutter-md">
        {PORTALS.map((p) => (
          <Link
            key={p.to}
            to={p.to}
            className="group flex flex-col gap-gutter-sm p-gutter-md rounded-lg border border-light-outline-variant bg-light-surface hover:bg-light-surface-container-low transition-colors duration-state-change"
          >
            <div className="flex items-center gap-gutter-sm">
              <div className="w-10 h-10 rounded bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[22px]">{p.icon}</span>
              </div>
              <h2 className="font-headline text-headline-sm text-light-on-surface">{p.title}</h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant">{p.body}</p>
            <span className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary">
              {p.cta}
              <span className="material-symbols-outlined text-[18px] transition-transform duration-state-change group-hover:translate-x-0.5">
                arrow_forward
              </span>
            </span>
          </Link>
        ))}
      </div>
    </LoginShell>
  );
}
