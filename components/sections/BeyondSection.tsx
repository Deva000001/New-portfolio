'use client';

import { useRef } from 'react';
import { SectionHeader } from '@/components/SectionHeader';
import { BeyondTile } from '@/components/sections/BeyondTile';
import { beyondTiles } from '@/content/beyond';

interface BeyondSectionProps {
  isDev: boolean;
}

export function BeyondSection({ isDev }: BeyondSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByTile = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const step = Math.max(track.clientWidth * 0.72, 300);
    track.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <section
      id="beyond"
      data-surface="inverted"
      aria-labelledby="beyond-heading"
      className="bg-[var(--bg)] py-20 text-[var(--ink)] transition-colors duration-300 md:py-28"
    >
      <div className="route-container">
        <div id="beyond-heading">
          <SectionHeader
            waypoint="05"
            sector="CONTACT SHEET"
            title="Beyond the screen."
            accentWord="screen."
            subtitle="05 FRAMES // OFF DUTY"
          />
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-xl text-sm text-[var(--muted)] md:text-base">
            Curated frames outside code — travel, motorsport, learning guitar, edits, and student
            communities. Hover, focus, or tap any frame to read the note.
          </p>

          <div className="flex items-center gap-2" aria-label="Contact sheet controls">
            <button
              type="button"
              onClick={() => scrollByTile(-1)}
              aria-label="Scroll contact sheet left"
              className="mono-label inline-flex min-h-11 min-w-11 items-center justify-center border border-[var(--hairline)] bg-[var(--surface)] px-3 text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scrollByTile(1)}
              aria-label="Scroll contact sheet right"
              className="mono-label inline-flex min-h-11 min-w-11 items-center justify-center border border-[var(--hairline)] bg-[var(--surface)] px-3 text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
            >
              →
            </button>
          </div>
        </div>
      </div>

      {/* Scroll-snap contact sheet track — uses native horizontal scroll without trapping vertical scroll */}
      <div className="route-container">
        <div
          ref={trackRef}
          tabIndex={0}
          role="region"
          aria-label="Beyond the screen horizontal contact sheet"
          className="contact-sheet-scroll flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 focus-visible:outline-offset-4"
        >
          {beyondTiles.map((tile) => (
            <BeyondTile key={tile.id} tile={tile} isDev={isDev} />
          ))}
        </div>
      </div>
    </section>
  );
}
