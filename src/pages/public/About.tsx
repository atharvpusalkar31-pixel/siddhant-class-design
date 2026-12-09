import { PublicPage } from '../../layouts/PublicLayout';

const PILLARS = [
  {
    icon: 'menu_book',
    title: 'Semi-English Focus',
    body: 'Instruction tailored specifically for Semi-English students, bridging Marathi school foundations with English-medium Mathematics and Science terminology.',
  },
  {
    icon: 'assessment',
    title: 'Transparent Assessments',
    body: 'Teachers schedule topic-wise examinations and publish marks directly to the Student Portal, helping students track progress against class averages.',
  },
  {
    icon: 'verified_user',
    title: 'Direct Faculty Mentorship',
    body: 'All three institute teachers—Amit Powar, Kedar Pusalkar, and Swapna Pusalkar—personally teach and track attendance, fees, and academic growth.',
  },
];

export default function About() {
  return (
    <PublicPage>
      <section className="max-w-[1200px] mx-auto px-gutter-md lg:px-gutter-xl py-section flex flex-col gap-gutter-lg">
        <div className="flex flex-col gap-gutter-sm">
          <span className="inline-flex w-fit items-center px-gutter-sm py-gutter-xs rounded-full bg-light-primary-tint text-light-on-primary-tint font-label text-label-md">
            About the Institute
          </span>
          <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-primary">
            About Siddhant Classes
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
            Located in Gangavesh, Kolhapur, Maharashtra, Siddhant Classes is a dedicated coaching
            institute for Semi-English medium students in Standards 5th through 10th.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
          {PILLARS.map((p) => (
            <article
              key={p.title}
              className="h-full bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm"
            >
              <div className="w-10 h-10 rounded bg-light-primary-tint text-light-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[22px]">{p.icon}</span>
              </div>
              <h2 className="font-headline text-headline-sm text-light-on-surface">{p.title}</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">{p.body}</p>
            </article>
          ))}
        </div>
      </section>
    </PublicPage>
  );
}
