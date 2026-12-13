import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import {
  buildGmailComposeUrl,
  buildMailtoUrl,
  isValidLink,
  normalizeUrl,
} from '../utils/links';
import { SectionHeading } from './SectionHeading';

export function Contact() {
  const { profile } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [statusMessage, setStatusMessage] = useState('');

  const githubHref = normalizeUrl(profile.github);
  const linkedinHref = normalizeUrl(profile.linkedin);
  const resumeHref = normalizeUrl(profile.resumeUrl);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const getComposeDetails = () => {
    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedMessage = formState.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatusMessage('Please fill in your name, email, and message.');
      return null;
    }

    return {
      to: profile.email,
      subject: `Portfolio Inquiry from ${trimmedName}`,
      body: `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`,
    };
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const details = getComposeDetails();
    if (!details) return;

    setStatusMessage('Opening Gmail in a new tab...');
    window.open(
      buildGmailComposeUrl(details),
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleOpenMailApp = () => {
    const details = getComposeDetails();
    if (!details) return;
    setStatusMessage('Opening your default email app...');
    window.location.href = buildMailtoUrl(details);
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <SectionHeading
        eyebrow="Contact"
        title="Let's connect"
        description="Looking for a dedicated Frontend Developer intern or junior developer? Reach out via email, LinkedIn, or GitHub."
      />

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900/80">
            <div className="flex items-start justify-between gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="group flex items-center gap-3.5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-600/20 dark:text-brand-400">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Email
                  </p>
                  <p className="mt-0.5 break-all text-sm font-semibold text-slate-900 group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400">
                    {profile.email}
                  </p>
                </div>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="rounded-lg border border-slate-200 p-2 text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <a
            href={profile.phoneHref}
            className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition-colors hover:border-brand-200 dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-slate-700"
          >
            <div className="flex items-center gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Phone
                </p>
                <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                  {profile.phone}
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-slate-400" />
          </a>

          {isValidLink(linkedinHref) && (
            <a
              href={linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition-colors hover:border-brand-200 dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-slate-700"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-950/60 dark:text-sky-400">
                  <Linkedin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    LinkedIn
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                    linkedin.com/in/vandana-webdev
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-400" />
            </a>
          )}

          {isValidLink(githubHref) && (
            <a
              href={githubHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition-colors hover:border-brand-200 dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-slate-700"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white">
                  <Github className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    GitHub
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                    github.com/vandu-12
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-400" />
            </a>
          )}

          {isValidLink(resumeHref) && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900/80">
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
                  <FileText className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Resume (PDF)
                  </p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-slate-900 dark:text-white">
                    Vandana Bharti Resume
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={resumeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  View
                </a>
                <a
                  href={resumeHref}
                  download={profile.resumeFileName || 'Vandana_Bharti_Resume.pdf'}
                  className="inline-flex items-center gap-1 rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-700"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </a>
              </div>
            </div>
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900/80 sm:p-8 lg:col-span-7"
        >
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Send a quick message
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Send via Gmail in your browser or open your default email app to reach{' '}
            <span className="font-medium text-slate-900 dark:text-slate-200">
              {profile.email}
            </span>
            .
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={formState.name}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, name: e.target.value }))
                }
                placeholder="Recruiter or Hiring Manager"
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-brand-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-brand-400"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
              >
                Your Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={formState.email}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, email: e.target.value }))
                }
                placeholder="name@company.com"
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-brand-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-brand-400"
              />
            </div>
          </div>

          <div className="mt-4">
            <label
              htmlFor="contact-message"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={formState.message}
              onChange={(e) =>
                setFormState((prev) => ({ ...prev, message: e.target.value }))
              }
              placeholder="Hi Vandana, we'd love to connect regarding a Frontend Developer opportunity..."
              className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-brand-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-brand-400"
            />
          </div>

          {statusMessage && (
            <p className="mt-3 text-xs font-medium text-brand-600 dark:text-brand-400">
              {statusMessage}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-700"
              >
                <Send className="h-4 w-4" />
                Send via Gmail
              </button>

              <button
                type="button"
                onClick={handleOpenMailApp}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Mail className="h-4 w-4" />
                Open Mail App
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
