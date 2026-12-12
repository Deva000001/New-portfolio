import Link from 'next/link';
import { SectionHeader } from '@/components/SectionHeader';
import { ProjectSpread } from '@/components/sections/ProjectSpread';
import { StatusChip } from '@/components/StatusChip';
import { alsoBuiltProjects, featuredProjects } from '@/content/projects';
import { formatPlaceholderHint, isLinkConfigured, isPlaceholder } from '@/lib/placeholders';

interface ProjectsSectionProps {
  isDev: boolean;
}

export function ProjectsSection({ isDev }: ProjectsSectionProps) {
  return (
    <section id="work" aria-labelledby="work-heading" className="py-20 md:py-28">
      <div className="route-container">
        <div id="work-heading">
          <SectionHeader
            waypoint="03"
            sector="SELECTED WORK"
            title="Things I have built."
            accentWord="built."
            subtitle="01 / 02 FEATURED"
          />
        </div>

        <div>
          {featuredProjects.map((project) => (
            <ProjectSpread
              key={project.slug}
              project={project}
              totalCount={featuredProjects.length}
              isDev={isDev}
            />
          ))}
        </div>

        {/* Restrained "Also built" index */}
        <div id="also-built" className="mt-16 border-t border-[var(--hairline)] pt-12">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <h3 className="mono-label text-[var(--ink)]">ALSO BUILT</h3>
            <span className="mono-label text-[var(--muted)]">INDEX // OTHER PROJECTS</span>
          </div>

          <ul className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
            {alsoBuiltProjects.map((item) => {
              const hasLink = isLinkConfigured(item.link);
              const visibleStack = item.stack.filter((tech) => !isPlaceholder(tech) || isDev);

              return (
                <li
                  key={item.id}
                  className="grid grid-cols-1 gap-3 py-5 md:grid-cols-12 md:items-center md:gap-6"
                >
                  <div className="md:col-span-4">
                    <p className="font-display text-xl font-semibold tracking-tight text-[var(--ink)]">
                      {item.name}
                    </p>
                    <p className="mt-1 text-sm text-[var(--muted)]">{item.summary}</p>
                  </div>

                  <div className="flex flex-wrap gap-2 md:col-span-4">
                    {visibleStack.map((tech) => {
                      const placeholder = isPlaceholder(tech);
                      return (
                        <span
                          key={tech}
                          className={`mono-label border px-2 py-0.5 text-[11px] ${
                            placeholder
                              ? 'border-dashed border-[var(--accent-text)] text-[var(--accent-text)]'
                              : 'border-[var(--hairline)] text-[var(--muted)]'
                          }`}
                        >
                          {placeholder ? `ADD: ${formatPlaceholderHint(tech)}` : tech}
                        </span>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between gap-4 md:col-span-4 md:justify-end">
                    <StatusChip status={item.status} isDev={isDev} />

                    {hasLink ? (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="Open"
                        className="mono-label inline-flex min-h-11 items-center text-[var(--ink)] underline decoration-[var(--hairline)] underline-offset-4 transition-colors hover:decoration-[var(--accent)]"
                      >
                        View ↗
                      </a>
                    ) : isDev ? (
                      <Link
                        href="/dev/content-checklist"
                        className="mono-label text-[11px] text-[var(--accent-text)] underline underline-offset-4"
                      >
                        Add link
                      </Link>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
