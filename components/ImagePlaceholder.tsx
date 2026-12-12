'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { formatPlaceholderHint, isPlaceholder } from '@/lib/placeholders';

interface ImagePlaceholderProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  placeholderLabel: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  isDev?: boolean;
}

const BLUR_DATA_URL =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iOCIgaGVpZ2h0PSI1IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSI4IiBoZWlnaHQ9IjUiIGZpbGw9IiNFREVBRTIiLz48L3N2Zz4=';

export function ImagePlaceholder({
  src,
  alt,
  width,
  height,
  placeholderLabel,
  priority = false,
  sizes = '(max-width: 768px) 100vw, 80vw',
  className = '',
  isDev = false,
}: ImagePlaceholderProps) {
  const [failed, setFailed] = useState(false);
  const showPlaceholder = isPlaceholder(src) || failed;
  const aspectStyle = { aspectRatio: `${width} / ${height}` };

  if (showPlaceholder) {
    return (
      <div
        role="img"
        aria-label={alt}
        style={aspectStyle}
        className={`relative flex w-full flex-col justify-between overflow-hidden border border-[var(--hairline)] bg-[var(--surface)] p-4 sm:p-6 ${className}`}
      >
        {/* Subtle technical grid / corner reticles */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full text-[var(--ink)] opacity-[0.07]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <line x1="0" y1="50%" x2="100%" y2="50%" stroke="currentColor" strokeWidth="1" />
          <line x1="50%" y1="0" x2="50%" y2="100%" stroke="currentColor" strokeWidth="1" />
          <circle cx="50%" cy="50%" r="36" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>

        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="mono-label text-[var(--muted)]">IMAGE SLOT</span>
          <span className="mono-label text-[var(--muted)]">
            {width}×{height}
          </span>
        </div>

        <div className="relative z-10 my-auto py-4">
          <p className="font-display text-lg font-medium tracking-tight text-[var(--ink)] sm:text-xl">
            {placeholderLabel}
          </p>
          <p className="mt-1 text-sm text-[var(--muted)]">{alt}</p>
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--hairline)] pt-3">
          <span className="mono-label text-[11px] text-[var(--muted)]">
            {isDev && isPlaceholder(src) ? formatPlaceholderHint(src) : 'Visual asset pending'}
          </span>
          {isDev ? (
            <Link
              href="/dev/content-checklist"
              className="mono-label text-[11px] text-[var(--accent-text)] underline underline-offset-4"
            >
              Checklist
            </Link>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div
      style={aspectStyle}
      className={`relative w-full overflow-hidden bg-[var(--surface)] ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        loading={priority ? undefined : 'lazy'}
        placeholder="blur"
        blurDataURL={BLUR_DATA_URL}
        sizes={sizes}
        onError={() => setFailed(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
