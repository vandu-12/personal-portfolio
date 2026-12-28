import { useState } from 'react';
import { Clock, ExternalLink, FolderGit2, Github } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { isValidLink, normalizeUrl } from '../utils/links';
import { SectionHeading } from './SectionHeading';

const FILTERS = ['All', 'Full-Stack & AI', 'React & Tailwind', 'HTML / CSS / JS'];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const visibleProjects =
    activeFilter === 'All'
      ? portfolioData.projects
      : portfolioData.projects.filter(
          (project) => project.category === activeFilter
        );

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work & builds"
          description="Full-stack, AI-powered, and frontend web applications built with React.js, Node.js, Tailwind CSS, HTML5, CSS3, and JavaScript."
        />

        <div
          className="mb-10 inline-flex shrink-0 flex-wrap gap-1.5 self-start rounded-xl border border-slate-200 bg-white p-1 sm:flex-nowrap lg:self-auto dark:border-slate-800 dark:bg-slate-900"
          role="tablist"
          aria-label="Filter projects by stack"
        >
          {FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(filter)}
                className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {visibleProjects.map((project) => {
          const liveHref = normalizeUrl(project.liveUrl);
          const githubHref = normalizeUrl(project.githubUrl);
          const hasLive = isValidLink(liveHref);
          const hasGithub = isValidLink(githubHref);

          return (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition-all hover:-translate-y-0.5 hover:border-brand-200 dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-slate-700"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                    {project.period}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      project.status === 'In Progress'
                        ? 'bg-amber-50 text-amber-700 ring-1 ring-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:ring-amber-800/60'
                        : 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-800/60'
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-bold text-slate-900 dark:text-white">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.description}
                </p>

                <ul className="mt-4 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                {hasLive ? (
                  <a
                    href={liveHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-700"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </a>
                ) : (
                  <span
                    title="Placeholder: add liveUrl in src/data/portfolioData.js"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-500 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-400"
                  >
                    <Clock className="h-3.5 w-3.5" />
                    Live Link Coming Soon
                  </span>
                )}

                {hasGithub ? (
                  <a
                    href={githubHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Source Code
                  </a>
                ) : (
                  <span
                    title="Placeholder: add githubUrl in src/data/portfolioData.js"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-500 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-400"
                  >
                    <FolderGit2 className="h-3.5 w-3.5" />
                    Repo Placeholder
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
