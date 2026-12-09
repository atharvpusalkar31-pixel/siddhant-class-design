import { Link } from 'react-router-dom';
import { PublicPage } from '../../layouts/PublicLayout';

const FACULTY = [
  { name: 'Amit Powar', subject: 'Mathematics', standards: 'Standards 5th to 10th · Semi-English' },
  { name: 'Kedar Pusalkar', subject: 'Science & English', standards: 'Standards 7th to 10th · Semi-English' },
  { name: 'Swapna Pusalkar', subject: 'Science & English', standards: 'Standards 5th and 6th · Semi-English' },
];

export default function Home() {
  return (
    <PublicPage>
      <section className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-[1200px] mx-auto px-gutter-md lg:px-gutter-xl py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="inline-flex w-fit items-center px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
              Standards 5th to 10th · Semi-English Medium
            </span>
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-primary text-balance">
              Focused Academic Coaching in Gangavesh, Kolhapur
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Siddhant Classes provides structured, concept-first coaching in Mathematics, Science,
              and English for Semi-English students from Standard 5th to 10th.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
              <Link
                to="/login"
                className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg"
              >
                <span>Login to Portal</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>
              <Link
                to="/subjects"
                className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded border border-light-outline-variant bg-light-surface text-light-primary hover:bg-light-surface-container font-label text-label-lg"
              >
                <span>Explore Subjects &amp; Standards</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-sm text-light-on-surface">Academic Overview</h2>
            <dl className="divide-y divide-light-outline-variant">
              {[
                ['Standards', '5th, 6th, 7th, 8th, 9th & 10th'],
                ['Medium', 'Semi-English'],
                ['Core Subjects', 'Mathematics, Science, English'],
                ['Location', 'Gangavesh, Kolhapur'],
              ].map(([k, v]) => (
                <div key={k} className="py-gutter-sm flex items-center justify-between">
                  <dt className="font-label text-label-md text-light-on-surface-variant">{k}</dt>
                  <dd className="font-title text-title-sm text-light-on-surface">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-gutter-md lg:px-gutter-xl py-section flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-end justify-between gap-gutter-sm">
          <div>
            <h2 className="font-headline text-headline-lg text-light-on-surface">Our Teaching Faculty</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Dedicated subject specialists guiding students from Standard 5th to 10th.
            </p>
          </div>
          <Link to="/teachers" className="font-label text-label-lg text-light-primary hover:underline">
            View Faculty Details
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
          {FACULTY.map((f) => (
            <article
              key={f.name}
              className="h-full bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-sm"
            >
              <div>
                <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-light-primary-tint text-light-on-primary-tint font-label text-label-md">
                  {f.subject}
                </span>
                <h3 className="font-headline text-headline-sm text-light-on-surface mt-gutter-sm">
                  {f.name}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-xs">
                  {f.standards}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PublicPage>
  );
}
