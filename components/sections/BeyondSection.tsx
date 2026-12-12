'use client';

import { useRef } from 'react';
import type { KeyboardEvent } from 'react';
import { SectionHeader } from '@/components/SectionHeader';
import { BeyondTile } from '@/components/sections/BeyondTile';
import { beyondImages } from '@/content/beyond';

export function BeyondSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByImage = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: 'smooth' });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      scrollByImage(event.key === 'ArrowLeft' ? -1 : 1);
    }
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
            sector="BEYOND"
            title="Beyond the screen."
            accentWord="screen."
            subtitle="OFF DUTY"
          />
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-2xl text-sm text-[var(--muted)] md:text-base">
            Outside code, I enjoy travel, motorsport, learning guitar, and helping student
            communities grow.
          </p>

          {beyondImages.length > 0 ? (
            <div className="flex items-center gap-2" aria-label="Image carousel controls">
              <button
                type="button"
                onClick={() => scrollByImage(-1)}
                aria-label="Scroll images left"
                className="mono-label inline-flex min-h-11 min-w-11 items-center justify-center border border-[var(--hairline)] bg-[var(--surface)] px-3 text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => scrollByImage(1)}
                aria-label="Scroll images right"
                className="mono-label inline-flex min-h-11 min-w-11 items-center justify-center border border-[var(--hairline)] bg-[var(--surface)] px-3 text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
              >
                →
              </button>
            </div>
          ) : null}
        </div>
      </div>

      {beyondImages.length > 0 ? (
        <div className="route-container">
          <div
            ref={trackRef}
            tabIndex={0}
            role="region"
            aria-label="Beyond the screen image carousel"
            onKeyDown={handleKeyDown}
            className="contact-sheet-scroll flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 focus-visible:outline-offset-4"
          >
            {beyondImages.map((image) => (
              <BeyondTile key={image.id} image={image} />
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
