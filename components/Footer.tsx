'use client';

import Link from 'next/link';
import { CopyEmailButton } from '@/components/CopyEmailButton';
import { LocalClock } from '@/components/LocalClock';
import { siteConfig } from '@/content/site';
import { formatPlaceholderHint, isLinkConfigured, isPlaceholder } from '@/lib/placeholders';

interface FooterProps {
  isDev: boolean;
}

export function Footer({ isDev }: FooterProps) {
  const socials = [
    { label: 'LinkedIn', url: siteConfig.links.linkedin },
    { label: 'GitHub', url: siteConfig.links.github },
    { label: 'Instagram', url: siteConfig.links.instagram },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--hairline)] bg-[var(--surface)]/60 py-14 md:py-20">
      <div className="route-container">
        <div className="grid grid-cols-1 gap-10 border-b border-[var(--hairline)] pb-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="mono-label mb-3 text-[var(--accent)]">END OF SECTOR // THE ROUTE</p>
            <p className="font-display max-w-2xl text-[clamp(1.75rem,3.5vw,3rem)] leading-[1.08] font-semibold tracking-tight text-[var(--ink)]">
              Still building, still learning, still mapping the next{' '}
              <span className="display-serif-accent font-normal">route.</span>
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 md:col-span-5 md:items-end">
            <CopyEmailButton email={siteConfig.email} isDev={isDev} variant="compact" />
            <div className="flex flex-wrap items-center gap-4">
              {socials.map((item) => {
                const configured = isLinkConfigured(item.url);
                if (!configured && !isDev) return null;
                if (!configured && isDev) {
                  return (
                    <Link
                      key={item.label}
                      href="/dev/content-checklist"
                      className="mono-label border border-dashed border-[var(--accent)] px-2.5 py-1.5 text-[11px] text-[var(--accent)]"
                    >
                      {item.label}: {formatPlaceholderHint(item.url)}
                    </Link>
                  );
                }
                return (
                  <a
                    key={item.label}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="Open"
                    className="mono-label inline-flex min-h-11 items-center text-[var(--ink)] underline decoration-[var(--hairline)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-6">
            <p className="mono-label text-[var(--muted)]">© 2026 {siteConfig.name}</p>
            <LocalClock
              timezone={siteConfig.timezone}
              location={siteConfig.location}
              isDev={isDev}
            />
            {isDev && isPlaceholder(siteConfig.location) ? (
              <Link
                href="/dev/content-checklist"
                className="mono-label text-[11px] text-[var(--accent)] underline underline-offset-4"
              >
                Content checklist
              </Link>
            ) : null}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            data-cursor="Top"
            className="mono-label inline-flex min-h-11 items-center self-start border border-[var(--hairline)] bg-[var(--bg)] px-4 py-2 text-[var(--ink)] transition-colors hover:border-[var(--ink)] sm:self-auto"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
