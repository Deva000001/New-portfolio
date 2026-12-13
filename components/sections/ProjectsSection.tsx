import { SectionHeader } from '@/components/SectionHeader';
import { StatusChip } from '@/components/StatusChip';
import { alsoBuiltProjects, featuredProjects } from '@/content/projects';

function ProjectTags({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null;

  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
      {tags.map((tag) => (
        <li
          key={tag}
          className="mono-label border border-[var(--hairline)] px-2.5 py-1 text-xs text-[var(--muted)]"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

export function ProjectsSection() {
  return (
    <section id="work" aria-labelledby="work-heading" className="py-20 md:py-28">
      <div className="route-container">
        <div id="work-heading">
          <SectionHeader
            waypoint="03"
            sector="SELECTED WORK"
            title="Things I have built."
            accentWord="built."
            subtitle={`${String(featuredProjects.length).padStart(2, '0')} FEATURED`}
          />
        </div>

        <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
          {featuredProjects.map((project, index) => (
            <article
              key={project.id}
              id={`project-${project.id}`}
              className="grid grid-cols-1 gap-6 py-8 md:grid-cols-12 md:items-center md:gap-10 md:py-12"
            >
              <div className="md:col-span-5">
                <p className="mono-label text-[var(--muted)]">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="font-display mt-2 text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.98] font-bold tracking-[-0.03em] text-[var(--ink)]">
                  {project.name}
                </h3>
                <div className="mt-5">
                  <StatusChip status={project.status} />
                </div>
              </div>

              <div className="flex flex-col items-start gap-5 md:col-span-7">
                <p className="max-w-3xl text-base leading-[1.65] text-[var(--muted)] md:text-lg">
                  {project.description}
                </p>
                <ProjectTags tags={project.tags} />
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary-orange px-5 py-3"
                  >
                    GitHub
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>

        <div id="also-built" className="mt-16 border-t border-[var(--hairline)] pt-12">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <h3 className="mono-label text-[var(--ink)]">ALSO BUILT</h3>
            <span className="mono-label text-[var(--muted)]">INDEX // OTHER PROJECTS</span>
          </div>

          <ul className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
            {alsoBuiltProjects.map((project) => (
              <li
                key={project.id}
                id={`project-${project.id}`}
                className="grid grid-cols-1 gap-4 py-5 md:grid-cols-[minmax(0,2fr)_minmax(0,2fr)_auto_6rem] md:items-center md:gap-6"
              >
                <div>
                  <h4 className="font-display text-xl font-semibold tracking-tight text-[var(--ink)]">
                    {project.name}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
                    {project.description}
                  </p>
                </div>

                <div>
                  <ProjectTags tags={project.tags} />
                </div>

                <div>
                  <StatusChip status={project.status} />
                </div>

                <div>
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mono-label inline-flex min-h-11 items-center justify-start text-[var(--ink)] underline decoration-[var(--hairline)] underline-offset-4 transition-colors hover:decoration-[var(--accent)] md:justify-end"
                    >
                      GitHub
                    </a>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
