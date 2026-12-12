'use client';

import { motion, useScroll, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';

const WAYPOINTS = [
  { id: 'hero', code: '01', label: 'Start' },
  { id: 'about', code: '02', label: 'About' },
  { id: 'work', code: '03', label: 'Work' },
  { id: 'skills', code: '04', label: 'Skills' },
  { id: 'beyond', code: '05', label: 'Beyond' },
  { id: 'journey', code: '06', label: 'Route' },
];

export function RouteLine() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const sections = WAYPOINTS.map((wp) => document.getElementById(wp.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const updateActive = () => {
      const triggerY = window.innerHeight * 0.42;
      let current = 0;
      sections.forEach((el, idx) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = idx;
        }
      });
      setActiveIndex(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    return () => window.removeEventListener('scroll', updateActive);
  }, []);

  return (
    <>
      {/* Desktop continuous SVG route rail in left margin */}
      <aside
        aria-label="Route progress"
        className="pointer-events-none fixed top-20 bottom-8 left-4 z-30 hidden w-8 flex-col items-center justify-between lg:flex"
      >
        <div className="relative h-full w-full">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 600"
            preserveAspectRatio="none"
            className="h-full w-6 overflow-visible"
          >
            {/* Track hairline */}
            <path
              d="M12 8 L12 180 C12 200 18 210 18 230 L18 360 C18 380 12 390 12 410 L12 592"
              fill="none"
              stroke="var(--hairline)"
              strokeWidth="1.25"
            />
            {/* Active scroll-drawn route */}
            <motion.path
              d="M12 8 L12 180 C12 200 18 210 18 230 L18 360 C18 380 12 390 12 410 L12 592"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="1.75"
              strokeLinecap="round"
              style={{ pathLength: smoothProgress }}
            />
          </svg>

          {/* Waypoint markers along the rail */}
          <ol className="pointer-events-auto absolute inset-0 flex flex-col justify-between py-1">
            {WAYPOINTS.map((wp, idx) => {
              const reached = idx <= activeIndex;
              const isCurrent = idx === activeIndex;
              return (
                <li key={wp.id} className="group relative flex items-center">
                  <a
                    href={`#${wp.id}`}
                    aria-label={`Jump to Waypoint ${wp.code}: ${wp.label}`}
                    className="flex h-6 w-6 items-center justify-center"
                  >
                    <span
                      className={`block rounded-full border transition-all duration-300 ${
                        isCurrent
                          ? 'h-3 w-3 border-[var(--accent)] bg-[var(--accent)] ring-4 ring-[var(--accent)]/15'
                          : reached
                            ? 'h-2.5 w-2.5 border-[var(--accent)] bg-[var(--accent)]'
                            : 'h-2 w-2 border-[var(--muted)] bg-[var(--bg)] group-hover:border-[var(--ink)]'
                      }`}
                    />
                  </a>
                  <span className="mono-label pointer-events-none ml-1 rounded bg-[var(--surface)] px-1.5 py-0.5 text-[10px] text-[var(--ink)] opacity-0 shadow-xs transition-opacity duration-150 group-hover:opacity-100">
                    {wp.code} {wp.label}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </aside>

      {/* Mobile simplified progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-16 right-0 left-0 z-30 h-[2px] bg-transparent lg:hidden"
      >
        <motion.div
          className="h-full origin-left bg-[var(--accent)]"
          style={{ scaleX: smoothProgress }}
        />
      </div>
    </>
  );
}
