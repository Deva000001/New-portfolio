'use client';

import { motion } from 'motion/react';
import { PlaceholderText } from '@/components/PlaceholderText';
import type { JourneyEntry } from '@/content/journey';
import { isPlaceholder } from '@/lib/placeholders';

interface TimelineNodeProps {
  entry: JourneyEntry;
  index: number;
  isDev: boolean;
}

export function TimelineNode({ entry, index, isDev }: TimelineNodeProps) {
  const dateIsPlaceholder = isPlaceholder(entry.date);

  return (
    <motion.li
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.04, 0.2),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative pl-8 sm:pl-12"
    >
      {/* Route node marker */}
      <span
        aria-hidden="true"
        className={`absolute top-2 left-0 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border ${
          entry.isNextChapter
            ? 'border-[var(--accent)] bg-[var(--accent)] ring-4 ring-[var(--accent)]/15'
            : 'border-[var(--ink)] bg-[var(--bg)]'
        }`}
      >
        {!entry.isNextChapter ? (
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--ink)]" />
        ) : null}
      </span>

      <div
        className={`grid grid-cols-1 gap-3 border-b border-[var(--hairline)] pb-8 md:grid-cols-12 md:gap-8 ${
          entry.isNextChapter ? 'border-b-0 pb-2' : ''
        }`}
      >
        <div className="flex flex-col gap-1 md:col-span-3">
          <span className="mono-label text-[var(--accent)]">{entry.sector}</span>
          <div className="mono-label text-[var(--muted)]">
            {dateIsPlaceholder ? (
              <PlaceholderText value={entry.date} isDev={isDev} fallback="Date pending" />
            ) : (
              entry.date
            )}
          </div>
        </div>

        <div className="md:col-span-9">
          <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--ink)] md:text-2xl">
            {entry.title}
          </h3>
          <p className="mt-2 max-w-2xl text-base leading-[1.6] text-[var(--muted)]">
            {entry.description}
          </p>
        </div>
      </div>
    </motion.li>
  );
}
