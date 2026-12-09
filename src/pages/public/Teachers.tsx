import { PublicPage } from '../../layouts/PublicLayout';

const TEACHERS = [
  {
    initials: 'AP',
    name: 'Amit Powar',
    role: 'Mathematics Faculty',
    body: 'Responsible for Mathematics instruction and examination management across all Semi-English batches.',
    standards: '5th to 10th',
  },
  {
    initials: 'KP',
    name: 'Kedar Pusalkar',
    role: 'Science & English Faculty',
    body: 'Responsible for Science and English instruction and examination management for senior secondary batches.',
    standards: '7th to 10th',
  },
  {
    initials: 'SP',
    name: 'Swapna Pusalkar',
    role: 'Science & English Faculty',
    body: 'Responsible for Science and English instruction and foundational skill building for upper-primary batches.',
    standards: '5th and 6th',
  },
];

export default function Teachers() {
  return (
    <PublicPage>
      <section className="max-w-[1200px] mx-auto px-gutter-md lg:px-gutter-xl py-section flex flex-col gap-gutter-lg">
        <div className="flex flex-col gap-gutter-sm">
          <span className="inline-flex w-fit items-center px-gutter-sm py-gutter-xs rounded-full bg-light-primary-tint text-light-on-primary-tint font-label text-label-md">
            Faculty &amp; Subject Assignments
          </span>
          <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-primary">
            Our Teachers
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
            Every subject and standard at Siddhant Classes is taught directly by our three permanent
            faculty members.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
          {TEACHERS.map((t) => (
            <article
              key={t.name}
              className="h-full bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm"
            >
              <div className="w-12 h-12 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-headline text-title-md">
                {t.initials}
              </div>
              <h2 className="font-headline text-headline-sm text-light-on-surface">{t.name}</h2>
              <p className="font-label text-label-lg text-light-primary">{t.role}</p>
              <p className="font-body text-body-md text-light-on-surface-variant">{t.body}</p>
              <div className="mt-auto pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  Assigned Standards
                </span>
                <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
                  {t.standards}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PublicPage>
  );
}
