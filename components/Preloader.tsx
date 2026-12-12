'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';

const SESSION_KEY = 'dev-route-preloader-seen';
const LETTERS = ['D', 'E', 'V'];

export function Preloader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const seen = window.sessionStorage.getItem(SESSION_KEY) === '1';
    if (reduced || seen) return;

    window.sessionStorage.setItem(SESSION_KEY, '1');
    const showTimer = window.setTimeout(() => setVisible(true), 0);
    const hideTimer = window.setTimeout(() => setVisible(false), 1050);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
          className="pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--bg)]"
        >
          <div className="flex items-baseline gap-1 overflow-hidden">
            {LETTERS.map((char, idx) => (
              <motion.span
                key={char}
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-display text-[clamp(4rem,16vw,9rem)] font-bold tracking-[-0.04em] text-[var(--ink)]"
              >
                {char}
              </motion.span>
            ))}
          </div>
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mono-label mt-3 text-[var(--muted)]"
          >
            WAYPOINT 00 {'//'} THE ROUTE
          </motion.span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
