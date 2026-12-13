import { Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { isValidLink, normalizeUrl } from '../utils/links';

export function Footer() {
  const { profile } = portfolioData;
  const githubHref = normalizeUrl(profile.github);
  const linkedinHref = normalizeUrl(profile.linkedin);

  return (
    <footer className="border-t border-slate-200 bg-white py-8 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          © {new Date().getFullYear()} {profile.name}. Built with React.js &amp;
          Tailwind CSS.
        </p>

        <div className="flex items-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email Vandana Bharti"
            className="text-slate-500 transition-colors hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400"
          >
            <Mail className="h-4 w-4" />
          </a>

          {isValidLink(githubHref) && (
            <a
              href={githubHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
          )}

          {isValidLink(linkedinHref) && (
            <a
              href={linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="text-slate-500 transition-colors hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
