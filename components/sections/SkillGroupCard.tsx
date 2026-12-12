'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { SkillGroup } from '@/content/skills';

interface SkillGroupRowProps {
  group: SkillGroup;
  index: number;
}

export function SkillGroupRow({ group, index }: SkillGroupRowProps) {
  const [active, setActive] = useState(false);

  return (
    <div
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onFocusCapture={() => setActive(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setActive(false);
        }
      }}
      className={`group grid grid-cols-1 gap-6 border-b border-[var(--hairline)] px-2 py-8 transition-colors duration-200 md:grid-cols-12 md:px-4 md:py-10 ${
        active ? 'bg-[var(--surface)]' : 'bg-transparent'
      }`}
    >
      {/* Group label */}
      <div className="flex flex-col justify-between gap-4 md:col-span-4">
        <div>
          <span className="mono-label text-[var(--muted)]">
            0{index + 1} {'//'} GROUP
          </span>
          <h3
            className={`font-display mt-2 text-2xl font-semibold tracking-tight transition-colors duration-200 md:text-3xl ${
              active ? 'text-[var(--accent)]' : 'text-[var(--ink)]'
            }`}
          >
            {group.label}
          </h3>
        </div>

        {/* Project cross-links: always accessible, highlighted on hover/focus */}
        <div
          className={`flex flex-wrap items-center gap-2 transition-opacity duration-200 ${
            active ? 'opacity-100' : 'opacity-80 md:opacity-60'
          }`}
        >
          <span className="mono-label text-[11px] text-[var(--muted)]">Used in:</span>
          {group.usedIn.map((proj) => (
            <Link
              key={`${group.id}-${proj.label}`}
              href={proj.href}
              data-cursor="View"
              className="mono-label inline-flex min-h-8 items-center border border-[var(--hairline)] bg-[var(--bg)] px-2 py-1 text-[11px] text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
            >
              {proj.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Typographic skill index */}
      <ul className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 md:col-span-8 lg:grid-cols-3">
        {group.items.map((item) => {
          const isExploring = item.state === 'Exploring';
          return (
            <li
              key={item.name}
              className="flex items-baseline justify-between gap-3 border-b border-[var(--hairline)]/60 pb-2.5"
            >
              <span className="text-base font-medium text-[var(--ink)]">{item.name}</span>
              <span
                className={`mono-label shrink-0 text-[10px] ${
                  isExploring
                    ? 'border border-dashed border-[var(--ink)]/35 px-1.5 py-0.5 text-[var(--ink)]'
                    : 'text-[var(--muted)]'
                }`}
              >
                {item.state}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
