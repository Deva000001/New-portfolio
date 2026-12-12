'use client';

import { useState } from 'react';

interface CopyEmailButtonProps {
  email: string;
  variant?: 'primary' | 'compact';
}

export function CopyEmailButton({ email, variant = 'primary' }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setAnnouncement(`Copied ${email} to clipboard.`);
      window.setTimeout(() => {
        setCopied(false);
      }, 2400);
    } catch {
      setAnnouncement('Unable to copy email automatically.');
    }
  };

  return (
    <div className="relative inline-flex max-w-full items-center">
      <button
        type="button"
        onClick={handleCopy}
        data-cursor="Copy"
        className={
          variant === 'primary'
            ? 'inline-flex min-h-12 max-w-full flex-wrap items-center gap-3 border border-[var(--ink)] bg-[var(--ink)] px-6 py-3 font-mono text-xs tracking-[0.1em] text-[var(--bg)] uppercase transition-colors duration-200 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]'
            : 'mono-label inline-flex min-h-11 max-w-full flex-wrap items-center gap-2 border border-[var(--hairline)] bg-[var(--surface)] px-4 py-2 text-[var(--ink)] transition-colors duration-200 hover:border-[var(--ink)]'
        }
      >
        <span className="min-w-0 text-left break-all">{copied ? 'Copied' : email}</span>
        <span aria-hidden="true" className="opacity-70">
          {copied ? '✓' : 'Copy'}
        </span>
      </button>

      {copied ? (
        <span
          aria-hidden="true"
          className="mono-label ml-3 border border-[var(--hairline)] bg-[var(--surface)] px-2.5 py-1 text-[var(--ink)]"
        >
          Copied
        </span>
      ) : null}

      <span className="sr-only" aria-live="polite" role="status">
        {announcement}
      </span>
    </div>
  );
}
