import { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  Check,
  Copy,
  ExternalLink,
  Mail,
  X,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { buildGmailComposeUrl, buildMailtoUrl } from '../utils/links';

export function EmailModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);
  const { profile } = portfolioData;

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const gmailHref = buildGmailComposeUrl({
    to: profile.email,
    subject: 'Frontend Developer Opportunity — Vandana Bharti',
    body: 'Hi Vandana,\n\nI saw your portfolio and would love to connect with you regarding an opportunity.',
  });

  const mailtoHref = buildMailtoUrl({
    to: profile.email,
    subject: 'Frontend Developer Opportunity — Vandana Bharti',
    body: 'Hi Vandana,\n\nI saw your portfolio and would love to connect with you regarding an opportunity.',
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="email-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-600/20 dark:text-brand-400">
              <Mail className="h-5 w-5" />
            </span>
            <div>
              <h2
                id="email-modal-title"
                className="text-lg font-bold text-slate-900 dark:text-white"
              >
                Contact {profile.name}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Choose how you&apos;d like to send an email
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950">
          <span className="truncate font-mono text-xs font-medium text-slate-800 dark:text-slate-200">
            {profile.email}
          </span>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 transition-colors hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-700 dark:hover:bg-slate-800"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                <span className="text-emerald-600 dark:text-emerald-400">
                  Copied!
                </span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy
              </>
            )}
          </button>
        </div>

        <div className="mt-4 space-y-2.5">
          <a
            href={gmailHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-between rounded-xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
          >
            <span>Open in Gmail (Web)</span>
            <ExternalLink className="h-4 w-4" />
          </a>

          <a
            href={mailtoHref}
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <span>Open Default Email App</span>
            <Mail className="h-4 w-4 text-slate-500" />
          </a>

          <a
            href="#contact"
            onClick={onClose}
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <span>Go to Contact Form &amp; Socials</span>
            <ArrowDownRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
