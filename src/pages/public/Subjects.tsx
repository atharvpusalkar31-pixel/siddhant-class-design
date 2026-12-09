import { PublicPage } from '../../layouts/PublicLayout';

const MATRIX: Array<{ standard: string; maths: string; science: string; english: string }> = [
  { standard: 'Standard 5th', maths: 'Amit Powar', science: 'Swapna Pusalkar', english: 'Swapna Pusalkar' },
  { standard: 'Standard 6th', maths: 'Amit Powar', science: 'Swapna Pusalkar', english: 'Swapna Pusalkar' },
  { standard: 'Standard 7th', maths: 'Amit Powar', science: 'Kedar Pusalkar', english: 'Kedar Pusalkar' },
  { standard: 'Standard 8th', maths: 'Amit Powar', science: 'Kedar Pusalkar', english: 'Kedar Pusalkar' },
  { standard: 'Standard 9th', maths: 'Amit Powar', science: 'Kedar Pusalkar', english: 'Kedar Pusalkar' },
  { standard: 'Standard 10th', maths: 'Amit Powar', science: 'Kedar Pusalkar', english: 'Kedar Pusalkar' },
];

export default function Subjects() {
  return (
    <PublicPage>
      <section className="max-w-[1200px] mx-auto px-gutter-md lg:px-gutter-xl py-section flex flex-col gap-gutter-lg">
        <div className="flex flex-col gap-gutter-sm">
          <span className="inline-flex w-fit items-center px-gutter-sm py-gutter-xs rounded-full bg-light-primary-tint text-light-on-primary-tint font-label text-label-md">
            Semi-English Curriculum
          </span>
          <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-primary">
            Subjects &amp; Standards
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
            Complete coaching across Mathematics, Science, and English for Standards 5th to 10th
            (Semi-English). Annual fees are structured standard-wise, covering all three core
            subjects.
          </p>
        </div>

        <div className="w-full overflow-x-auto border border-light-outline-variant rounded-lg bg-light-surface">
          <table className="w-full text-left border-collapse">
            <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
              <tr>
                {['Standard', 'Medium', 'Mathematics', 'Science', 'English'].map((h) => (
                  <th key={h} scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {MATRIX.map((row) => (
                <tr key={row.standard} className="hover:bg-light-surface-container-low">
                  <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface">
                    {row.standard}
                  </td>
                  <td className="px-gutter-md py-gutter-sm">
                    <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
                      Semi-English
                    </span>
                  </td>
                  <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface-variant">{row.maths}</td>
                  <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface-variant">{row.science}</td>
                  <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface-variant">{row.english}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </PublicPage>
  );
}
