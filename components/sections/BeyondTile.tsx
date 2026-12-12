'use client';

import { useState } from 'react';
import { ImagePlaceholder } from '@/components/ImagePlaceholder';
import type { BeyondTileData } from '@/content/beyond';
import { formatPlaceholderHint, isPlaceholder } from '@/lib/placeholders';

interface BeyondTileProps {
  tile: BeyondTileData;
  isDev: boolean;
}

export function BeyondTile({ tile, isDev }: BeyondTileProps) {
  const [revealed, setRevealed] = useState(false);
  const noteIsPlaceholder = tile.note ? isPlaceholder(tile.note) : false;

  return (
    <article className="group relative flex w-[80vw] shrink-0 snap-start flex-col sm:w-[48vw] lg:w-[34vw] xl:w-[29vw]">
      <button
        type="button"
        onClick={() => setRevealed((prev) => !prev)}
        aria-expanded={revealed}
        className="w-full text-left focus-visible:outline-offset-4"
      >
        <div className="relative overflow-hidden border border-[var(--hairline)]">
          <div
            data-cursor="Inspect"
            className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          >
            <ImagePlaceholder
              src={tile.image.src}
              alt={tile.image.alt}
              width={tile.image.width}
              height={tile.image.height}
              placeholderLabel={tile.image.placeholderLabel}
              sizes="(max-width: 640px) 80vw, (max-width: 1024px) 48vw, 30vw"
              isDev={isDev}
            />
          </div>

          {/* Caption drawer — revealed smoothly on hover, focus, or tap */}
          <div
            className={`border-t border-[var(--hairline)] bg-[var(--bg)]/95 p-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              revealed
                ? 'opacity-100'
                : 'opacity-95 md:opacity-80 md:group-focus-within:opacity-100 md:group-hover:opacity-100'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="mono-label text-[var(--muted)]">FRAME {tile.index}</span>
              <span className="mono-label text-[10px] text-[var(--muted)]">
                {revealed ? 'OPEN' : 'TAP / HOVER'}
              </span>
            </div>
            <h3 className="font-display mt-1.5 text-xl font-semibold tracking-tight text-[var(--ink)]">
              {tile.title}
            </h3>
            <p
              className={`mt-2 text-sm leading-relaxed text-[var(--muted)] transition-all duration-300 ${
                revealed
                  ? 'max-h-40 opacity-100'
                  : 'max-h-40 opacity-100 md:max-h-0 md:overflow-hidden md:opacity-0 md:group-focus-within:max-h-40 md:group-focus-within:opacity-100 md:group-hover:max-h-40 md:group-hover:opacity-100'
              }`}
            >
              {tile.caption}
              {tile.note && (!noteIsPlaceholder || isDev) ? (
                <span
                  className={`mt-2 block font-mono text-xs ${
                    noteIsPlaceholder ? 'text-[var(--accent-text)]' : 'text-[var(--ink)]'
                  }`}
                >
                  {noteIsPlaceholder ? `[ADD: ${formatPlaceholderHint(tile.note)}]` : tile.note}
                </span>
              ) : null}
            </p>
          </div>
        </div>
      </button>
    </article>
  );
}
