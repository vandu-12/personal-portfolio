import { Award, GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function EducationAndCertifications() {
  const { education, certifications } = portfolioData;

  return (
    <section
      id="education"
      className="border-y border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-slate-900/40 sm:py-20"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-6">
          <SectionHeading
            eyebrow="Education"
            title="Academic background"
          />

          <div className="space-y-4">
            {education.map((edu) => (
              <div
                key={edu.degree}
                className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900/80"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-600/20 dark:text-brand-400">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                      {edu.degree}
                    </h3>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    {edu.institution}
                  </p>
                  <p className="mt-2 inline-block rounded-md bg-white px-2.5 py-0.5 font-mono text-xs font-semibold text-brand-700 ring-1 ring-slate-200 dark:bg-slate-950 dark:text-brand-300 dark:ring-slate-700">
                    {edu.score}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <SectionHeading
            eyebrow="Certifications"
            title="Verified learning & credentials"
          />

          <div className="space-y-4">
            {certifications.map((cert) => (
              <div
                key={cert.title}
                className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900/80"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
                  <Award className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    {cert.issuer}
                  </p>
                  <h3 className="mt-1 text-sm font-semibold leading-snug text-slate-900 dark:text-white sm:text-base">
                    {cert.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
