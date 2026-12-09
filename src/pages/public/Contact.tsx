import { Link } from 'react-router-dom';
import { PublicPage } from '../../layouts/PublicLayout';

export default function Contact() {
  return (
    <PublicPage>
      <section className="max-w-[1200px] mx-auto px-gutter-md lg:px-gutter-xl py-section flex flex-col gap-gutter-lg">
        <div className="flex flex-col gap-gutter-sm">
          <span className="inline-flex w-fit items-center px-gutter-sm py-gutter-xs rounded-full bg-light-primary-tint text-light-on-primary-tint font-label text-label-md">
            Visit the Institute
          </span>
          <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-primary">
            Contact &amp; Location
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
            Parents and students seeking admission for Standards 5th–10th (Semi-English) may visit
            Siddhant Classes in Gangavesh, Kolhapur.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md items-stretch">
          <div className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-sm text-light-on-surface">Institute Address</h2>
            <div className="flex items-start gap-gutter-sm">
              <span className="material-symbols-outlined text-[20px] text-light-primary">location_on</span>
              <div>
                <p className="font-title text-title-sm text-light-on-surface">Siddhant Classes</p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Gangavesh, Kolhapur, Maharashtra, India
                </p>
              </div>
            </div>
            <div className="pt-gutter-sm border-t border-light-outline-variant">
              <p className="font-label text-label-md text-light-on-surface-variant">
                Faculty Available for Admissions
              </p>
              <p className="font-body text-body-md text-light-on-surface mt-gutter-xs">
                Amit Powar · Kedar Pusalkar · Swapna Pusalkar
              </p>
            </div>
          </div>

          <div className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              Enrolled Students &amp; Teachers
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Already enrolled at Siddhant Classes? Sign in to the Teacher Portal or Student Portal
              using your assigned ID and password.
            </p>
            <div className="flex flex-wrap gap-gutter-sm mt-auto">
              <Link
                to="/login/teacher"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg"
              >
                <span>Teacher Login</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>
              <Link
                to="/login/student"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded border border-light-outline-variant bg-light-surface text-light-primary hover:bg-light-surface-container font-label text-label-lg"
              >
                <span>Student Login</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicPage>
  );
}
