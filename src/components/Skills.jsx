import {
  Code2,
  Cpu,
  Database,
  Layout,
  Plug,
  Server,
  Wrench,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const GROUP_ICONS = {
  'Frontend Development': Layout,
  'Backend Basics': Server,
  Database: Database,
  'API & Integration': Plug,
  'Tools & Deployment': Wrench,
  'Programming Languages': Code2,
  'Core Computer Science': Cpu,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="border-y border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-slate-900/40 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools & technologies I work with"
          description="A balanced mix of modern frontend frameworks, core programming languages, and computer science fundamentals."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioData.skillGroups.map((group) => {
            const Icon = GROUP_ICONS[group.title] || Code2;
            const spanClass =
              group.title === 'Core Computer Science'
                ? 'sm:col-span-2 lg:col-span-3'
                : '';
            return (
              <div
                key={group.title}
                className={`rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-all hover:border-brand-200 hover:bg-white hover:shadow-soft dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-slate-700 ${spanClass}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-600/20 dark:text-brand-400">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {group.title}
                      </h3>
                      <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {group.category}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-2xs dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
