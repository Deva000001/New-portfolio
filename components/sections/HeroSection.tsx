'use client';

import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { LocalClock } from '@/components/LocalClock';
import { PlaceholderText } from '@/components/PlaceholderText';
import { siteConfig } from '@/content/site';
import { isPlaceholder } from '@/lib/placeholders';

interface HeroSectionProps {
  isDev: boolean;
}

const HERO_LETTERS = ['D', 'E', 'V'];

export function HeroSection({ isDev }: HeroSectionProps) {
  const lettersContainerRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const [letterAxes, setLetterAxes] = useState<Array<{ wght: number; wdth: number }>>([
    { wght: 700, wdth: 96 },
    { wght: 700, wdth: 96 },
    { wght: 700, wdth: 96 },
  ]);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    const container = lettersContainerRef.current;
    if (!container) return;

    let rafId = 0;

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const nextAxes = HERO_LETTERS.map((_, idx) => {
          const el = letterRefs.current[idx];
          if (!el) return { wght: 700, wdth: 96 };
          const rect = el.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dist = Math.hypot(event.clientX - cx, event.clientY - cy);
          const maxDist = Math.max(rect.width * 1.9, 260);
          const proximity = Math.max(0, 1 - dist / maxDist);
          return {
            wght: Math.round(540 + proximity * 260),
            wdth: Math.round(80 + proximity * 20),
          };
        });
        setLetterAxes(nextAxes);
      });
    };

    const handleLeave = () => {
      cancelAnimationFrame(rafId);
      setLetterAxes([
        { wght: 700, wdth: 96 },
        { wght: 700, wdth: 96 },
        { wght: 700, wdth: 96 },
      ]);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    container.addEventListener('pointerleave', handleLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handleMove);
      container.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  const locationIsPlaceholder = isPlaceholder(siteConfig.location);
  const statusIsPlaceholder = isPlaceholder(siteConfig.heroStatus);

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-between pt-24 pb-12 md:pt-28 md:pb-16"
    >
      <div className="route-container flex flex-1 flex-col justify-between gap-10">
        {/* Top telemetry eyebrow */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--hairline)] pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mono-label text-[var(--ink)]">WAYPOINT 01</span>
            <span className="mono-label text-[var(--muted)]" aria-hidden="true">
              {'//'}
            </span>
            <span className="mono-label text-[var(--ink)]">
              {siteConfig.name.toUpperCase()} / {siteConfig.eyebrowRole}
              {!locationIsPlaceholder ? ` / ${siteConfig.location.toUpperCase()}` : ''}
            </span>
            {locationIsPlaceholder && isDev ? (
              <PlaceholderText value={siteConfig.location} isDev={isDev} />
            ) : null}
          </div>

          <LocalClock timezone={siteConfig.timezone} location={siteConfig.location} isDev={isDev} />
        </div>

        {/* Monumental interactive display wordmark */}
        <div ref={lettersContainerRef} className="my-auto select-none" aria-label="Dev">
          <h1 className="sr-only">M. Devanand Rao (Dev) — Curious by default. Builder by habit.</h1>
          <div
            aria-hidden="true"
            className="font-display flex w-full items-baseline justify-between leading-[0.82] tracking-[-0.045em] text-[var(--accent)]"
            style={{ fontSize: 'clamp(9rem, 29vw, 27.5rem)' }}
          >
            {HERO_LETTERS.map((letter, idx) => {
              const axis = letterAxes[idx] ?? { wght: 700, wdth: 96 };
              return (
                <span
                  key={letter}
                  ref={(el) => {
                    letterRefs.current[idx] = el;
                  }}
                  style={{
                    fontVariationSettings: `"wght" ${axis.wght}, "wdth" ${axis.wdth}, "opsz" 96`,
                    transition: 'font-variation-settings 140ms ease-out',
                  }}
                  className="inline-block"
                >
                  {letter}
                </span>
              );
            })}
          </div>
        </div>

        {/* Bottom tagline, status, and actions */}
        <div className="grid grid-cols-1 gap-8 border-t border-[var(--hairline)] pt-8 md:grid-cols-12 md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-7"
          >
            <p className="font-display text-[clamp(1.75rem,3.6vw,3.15rem)] leading-[1.08] font-semibold tracking-[-0.02em] text-[var(--ink)]">
              {siteConfig.tagline.prefix}{' '}
              <span className="display-serif-accent font-normal text-[var(--accent)]">
                {siteConfig.tagline.accent}
              </span>{' '}
              {siteConfig.tagline.suffix}
            </p>
            <p className="mt-3 max-w-xl text-base text-[var(--muted)] md:text-lg">
              {siteConfig.heroSupporting}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start gap-5 md:col-span-5 md:items-end"
          >
            {/* Status line with pulsing green dot */}
            {!statusIsPlaceholder || isDev ? (
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                  <span
                    className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                    style={{ backgroundColor: 'var(--live)' }}
                  />
                  <span
                    className="relative inline-flex h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: 'var(--live)' }}
                  />
                </span>
                {statusIsPlaceholder ? (
                  <PlaceholderText value={siteConfig.heroStatus} isDev={isDev} />
                ) : (
                  <span className="mono-label text-[var(--ink)]">{siteConfig.heroStatus}</span>
                )}
              </div>
            ) : null}

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#work"
                data-cursor="Explore"
                className="btn-primary-orange px-5 py-3"
              >
                Explore my work ↓
              </a>
              <a
                href="#contact"
                data-cursor="Connect"
                className="btn-secondary-outline px-5 py-3"
              >
                Let&apos;s connect
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
