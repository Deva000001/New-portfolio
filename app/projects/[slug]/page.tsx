import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ImagePlaceholder } from '@/components/ImagePlaceholder';
import { PlaceholderText } from '@/components/PlaceholderText';
import { StackTags } from '@/components/StackTags';
import { StatusChip } from '@/components/StatusChip';
import { TransitionLink } from '@/components/TransitionLink';
import { featuredProjects, getNextProject, getProjectBySlug } from '@/content/projects';
import { siteConfig } from '@/content/site';
import { formatPlaceholderHint, isLinkConfigured, isPlaceholder } from '@/lib/placeholders';

export function generateStaticParams() {
  return featuredProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const title = `${project.title} — ${siteConfig.shortName} (${siteConfig.name})`;
  const description = project.oneLiner;

  return {
    title,
    description,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `${siteConfig.domain}/projects/${project.slug}`,
      type: 'article',
      images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const isDev = process.env.NODE_ENV !== 'production';
  const nextProject = getNextProject(project.slug);
  const githubReady = isLinkConfigured(project.links.github);
  const demoReady = isLinkConfigured(project.links.demo);

  return (
    <article className="pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="route-container">
        {/* Back link */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--hairline)] pb-4">
          <TransitionLink
            href="/#work"
            data-cursor="Back"
            className="mono-label inline-flex min-h-11 items-center gap-2 text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
          >
            <span aria-hidden="true">←</span>
            <span>Back to all work</span>
          </TransitionLink>
          <span className="mono-label text-[var(--accent)]">
            CASE STUDY {project.index} {'//'} {project.codeName}
          </span>
        </div>

        {/* Full-bleed title */}
        <header className="mb-12">
          <h1 className="font-display text-[clamp(3.25rem,9vw,7.5rem)] leading-[0.94] font-bold tracking-[-0.035em] text-[var(--ink)]">
            {project.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-[1.6] text-[var(--muted)] md:text-2xl">
            {project.tagline}
          </p>
        </header>

        {/* Metadata table */}
        <section
          aria-label="Project metadata"
          className="mb-14 grid grid-cols-1 gap-6 border-y border-[var(--hairline)] py-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div>
            <p className="mono-label text-[var(--muted)]">ROLE</p>
            <div className="mt-2 text-base font-medium text-[var(--ink)]">
              <PlaceholderText
                value={project.role}
                isDev={isDev}
                fallback={formatPlaceholderHint(project.role)}
              />
            </div>
          </div>

          <div>
            <p className="mono-label text-[var(--muted)]">STATUS</p>
            <div className="mt-2">
              <StatusChip status={project.status} isDev={isDev} />
            </div>
          </div>

          <div>
            <p className="mono-label text-[var(--muted)]">STACK</p>
            <div className="mt-2">
              <StackTags items={project.stack} isDev={isDev} />
            </div>
          </div>

          <div>
            <p className="mono-label text-[var(--muted)]">LINKS</p>
            <div className="mt-2 flex flex-wrap gap-3">
              {githubReady ? (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="Open"
                  className="mono-label inline-flex min-h-11 items-center border border-[var(--hairline)] px-3 py-1.5 text-[var(--ink)] hover:border-[var(--ink)]"
                >
                  GitHub ↗
                </a>
              ) : isDev ? (
                <Link
                  href="/dev/content-checklist"
                  className="mono-label text-xs text-[var(--accent)] underline underline-offset-4"
                >
                  {formatPlaceholderHint(project.links.github)}
                </Link>
              ) : null}

              {demoReady ? (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="View"
                  className="mono-label inline-flex min-h-11 items-center border border-[var(--hairline)] px-3 py-1.5 text-[var(--ink)] hover:border-[var(--ink)]"
                >
                  Live demo ↗
                </a>
              ) : isDev ? (
                <Link
                  href="/dev/content-checklist"
                  className="mono-label text-xs text-[var(--accent)] underline underline-offset-4"
                >
                  {formatPlaceholderHint(project.links.demo)}
                </Link>
              ) : null}

              {!githubReady && !demoReady && !isDev ? (
                <span className="mono-label text-xs text-[var(--muted)]">
                  Repository links pending
                </span>
              ) : null}
            </div>
          </div>
        </section>

        {/* Cover visual */}
        <div className="mb-16">
          <ImagePlaceholder
            src={project.coverImage.src}
            alt={project.coverImage.alt}
            width={project.coverImage.width}
            height={project.coverImage.height}
            placeholderLabel={project.coverImage.placeholderLabel}
            priority
            sizes="(max-width: 1440px) 100vw, 1320px"
            isDev={isDev}
          />
        </div>

        {/* Structured narrative sections */}
        <div className="grid grid-cols-1 gap-12 border-t border-[var(--hairline)] pt-12 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-8">
            <section aria-labelledby="why-built">
              <h2 id="why-built" className="mono-label mb-3 text-[var(--accent)]">
                01 // WHY I BUILT IT
              </h2>
              <p className="text-base leading-[1.7] text-[var(--ink)] md:text-lg">
                {project.caseStudy.whyBuilt}
              </p>
            </section>

            <section aria-labelledby="how-works">
              <h2 id="how-works" className="mono-label mb-3 text-[var(--accent)]">
                02 // HOW IT WORKS
              </h2>
              <ul className="space-y-4">
                {project.caseStudy.howItWorks.map((point, idx) => (
                  <li
                    key={idx}
                    className="border-l border-[var(--hairline)] pl-5 text-base leading-[1.7] text-[var(--muted)] md:text-lg"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="what-learning">
              <h2 id="what-learning" className="mono-label mb-3 text-[var(--accent)]">
                03 // WHAT I&apos;M LEARNING
              </h2>
              <p className="text-base leading-[1.7] text-[var(--ink)] md:text-lg">
                {project.caseStudy.whatLearning}
              </p>
            </section>

            {!isPlaceholder(project.caseStudy.whatsNext) || isDev ? (
              <section aria-labelledby="whats-next">
                <h2 id="whats-next" className="mono-label mb-3 text-[var(--accent)]">
                  04 // WHAT&apos;S NEXT
                </h2>
                <div className="text-base leading-[1.7] text-[var(--muted)] md:text-lg">
                  <PlaceholderText value={project.caseStudy.whatsNext} isDev={isDev} />
                </div>
              </section>
            ) : null}
          </div>
        </div>

        {/* Screenshot gallery */}
        <section
          aria-labelledby="gallery-heading"
          className="mt-16 border-t border-[var(--hairline)] pt-12"
        >
          <h2 id="gallery-heading" className="mono-label mb-6 text-[var(--muted)]">
            SCREENSHOT GALLERY
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {project.gallery.map((img, idx) => (
              <ImagePlaceholder
                key={idx}
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                placeholderLabel={img.placeholderLabel}
                sizes="(max-width: 768px) 100vw, 48vw"
                isDev={isDev}
              />
            ))}
          </div>
        </section>

        {/* Next project & back navigation */}
        <nav
          aria-label="Case study pagination"
          className="mt-20 flex flex-col justify-between gap-6 border-t border-[var(--hairline)] pt-10 sm:flex-row sm:items-center"
        >
          <TransitionLink
            href="/#work"
            data-cursor="Back"
            className="mono-label inline-flex min-h-11 items-center gap-2 text-[var(--muted)] hover:text-[var(--ink)]"
          >
            ← All projects
          </TransitionLink>

          <TransitionLink
            href={`/projects/${nextProject.slug}`}
            data-cursor="Next"
            className="group inline-flex flex-col items-start sm:items-end"
          >
            <span className="mono-label text-[var(--muted)]">NEXT PROJECT</span>
            <span className="font-display mt-1 text-2xl font-semibold tracking-tight text-[var(--ink)] transition-colors group-hover:text-[var(--accent)] md:text-3xl">
              {nextProject.title} →
            </span>
          </TransitionLink>
        </nav>
      </div>
    </article>
  );
}
