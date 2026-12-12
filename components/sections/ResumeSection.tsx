import Link from 'next/link';
import { siteConfig } from '@/content/site';

interface ResumeSectionProps {
  resumeExists: boolean;
  isDev: boolean;
}

export function ResumeSection({ resumeExists, isDev }: ResumeSectionProps) {
  if (!resumeExists && !isDev) {
    return null;
  }

  return (
    <section id="resume" aria-labelledby="resume-heading" className="py-12 md:py-16">
      <div className="route-container">
        <div className="border border-[var(--hairline)] bg-[var(--surface)] p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-7">
              <div className="mb-3 flex flex-wrap items-center gap-3">
                <span className="mono-label text-[var(--accent)]">CURRICULUM VITAE</span>
                <span aria-hidden="true" className="mono-label text-[var(--muted)]">
                  ·
                </span>
                <span className="mono-label text-[var(--muted)]">{siteConfig.resume.meta}</span>
              </div>
              <h2
                id="resume-heading"
                className="font-display text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl"
              >
                {siteConfig.resume.title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                {siteConfig.resume.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 md:col-span-5 md:justify-end">
              {resumeExists ? (
                <>
                  <a
                    href={siteConfig.resume.path}
                    download
                    data-cursor="Save"
                    className="mono-label inline-flex min-h-12 items-center border border-[var(--ink)] bg-[var(--ink)] px-5 py-3 text-[var(--bg)] transition-colors duration-200 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                  >
                    Download CV ↓
                  </a>
                  <a
                    href={siteConfig.resume.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="View"
                    className="mono-label inline-flex min-h-12 items-center border border-[var(--hairline)] bg-[var(--bg)] px-5 py-3 text-[var(--ink)] transition-colors duration-200 hover:border-[var(--ink)]"
                  >
                    View in browser ↗
                  </a>
                </>
              ) : (
                <div className="flex flex-col items-start gap-2 md:items-end">
                  <span className="mono-label border border-dashed border-[var(--accent)] px-3 py-2 text-xs text-[var(--accent)]">
                    Missing: /{siteConfig.resume.publicFile}
                  </span>
                  <Link
                    href="/dev/content-checklist"
                    className="mono-label text-[11px] text-[var(--muted)] underline underline-offset-4 hover:text-[var(--ink)]"
                  >
                    Hidden in production until PDF is added →
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
