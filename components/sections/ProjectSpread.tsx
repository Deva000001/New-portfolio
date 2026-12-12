'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import Link from 'next/link';
import { useRef } from 'react';
import { ImagePlaceholder } from '@/components/ImagePlaceholder';
import { StackTags } from '@/components/StackTags';
import { StatusChip } from '@/components/StatusChip';
import { TransitionLink } from '@/components/TransitionLink';
import type { Project } from '@/content/projects';
import { formatPlaceholderHint, isLinkConfigured } from '@/lib/placeholders';

interface ProjectSpreadProps {
  project: Project;
  totalCount: number;
  isDev: boolean;
}

export function ProjectSpread({ project, totalCount, isDev }: ProjectSpreadProps) {
  const spreadRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: spreadRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [-14, 14]);

  const githubReady = isLinkConfigured(project.links.github);
  const demoReady = isLinkConfigured(project.links.demo);

  return (
    <article
      ref={spreadRef}
      className="group border-b border-[var(--hairline)] py-14 first:pt-4 last:border-b-0 md:py-20"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        {/* Left editorial metadata & typography */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="mono-label text-[var(--ink)]">
              {project.index} / {String(totalCount).padStart(2, '0')} — {project.codeName}
            </span>
            <StatusChip status={project.status} isDev={isDev} />
          </div>

          <div>
            <TransitionLink
              href={`/projects/${project.slug}`}
              data-cursor="Open"
              className="inline-block"
            >
              <h3 className="font-display relative inline-block text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.98] font-bold tracking-[-0.03em] text-[var(--ink)] transition-colors duration-200 group-hover:text-[var(--accent)]">
                {project.title}
                <span
                  aria-hidden="true"
                  className="absolute right-0 -bottom-1 left-0 h-[2px] origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />
              </h3>
            </TransitionLink>
            <p className="mt-4 text-base leading-[1.6] text-[var(--muted)] md:text-lg">
              {project.oneLiner}
            </p>
          </div>

          <StackTags items={project.stack} isDev={isDev} />

          {/* Links row */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <TransitionLink
              href={`/projects/${project.slug}`}
              data-cursor="Open"
              className="btn-primary-orange gap-2 px-5 py-2.5"
            >
              <span>View case study</span>
              <span aria-hidden="true">→</span>
            </TransitionLink>

            {githubReady ? (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Open"
                className="btn-secondary-outline px-4 py-2.5"
              >
                GitHub ↗
              </a>
            ) : isDev ? (
              <Link
                href="/dev/content-checklist"
                className="mono-label inline-flex min-h-11 items-center border border-dashed border-[var(--accent-text)] px-3 py-2 text-[11px] text-[var(--accent-text)]"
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
                className="btn-secondary-outline px-4 py-2.5"
              >
                Live demo ↗
              </a>
            ) : isDev ? (
              <Link
                href="/dev/content-checklist"
                className="mono-label inline-flex min-h-11 items-center border border-dashed border-[var(--accent-text)] px-3 py-2 text-[11px] text-[var(--accent-text)]"
              >
                {formatPlaceholderHint(project.links.demo)}
              </Link>
            ) : null}
          </div>
        </div>

        {/* Right 16:10 visual frame with clip-path reveal + subtle scroll parallax */}
        <div className="lg:col-span-7">
          <TransitionLink
            href={`/projects/${project.slug}`}
            data-cursor="Open"
            aria-label={`Open ${project.title} case study`}
            className="block overflow-hidden"
          >
            <motion.div
              initial={{ clipPath: 'inset(6% 0% 6% 0%)', opacity: 0.85 }}
              whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <motion.div
                style={{ y: imageY }}
                className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
              >
                <ImagePlaceholder
                  src={project.coverImage.src}
                  alt={project.coverImage.alt}
                  width={project.coverImage.width}
                  height={project.coverImage.height}
                  placeholderLabel={project.coverImage.placeholderLabel}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  isDev={isDev}
                />
              </motion.div>
            </motion.div>
          </TransitionLink>
        </div>
      </div>
    </article>
  );
}
