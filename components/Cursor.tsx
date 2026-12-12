'use client';

import { motion, useMotionValue, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';

export function Cursor() {
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [interactive, setInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.5 });

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    document.documentElement.classList.add('has-custom-cursor');

    const updateTargetState = (target: EventTarget | null) => {
      const el = target instanceof HTMLElement ? target : null;
      const interactiveEl = el?.closest<HTMLElement>(
        'a[href], button:not([disabled]), [role="button"]'
      );
      const cursorHost = el?.closest<HTMLElement>('[data-cursor]');

      if (interactiveEl) {
        const nextLabel = cursorHost?.dataset.cursor || interactiveEl.dataset.cursor || null;
        setLabel(nextLabel);
        setInteractive(true);
      } else {
        setLabel(null);
        setInteractive(false);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
      updateTargetState(e.target);
    };

    const onScroll = () => {
      setLabel(null);
      setInteractive(false);
    };

    const onLeave = () => {
      setVisible(false);
      setLabel(null);
      setInteractive(false);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        document.documentElement.classList.remove('has-custom-cursor');
        setVisible(false);
        setLabel(null);
        setInteractive(false);
      }
    };

    const onMouseDown = () => {
      document.documentElement.classList.add('has-custom-cursor');
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onMouseDown);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onMouseDown);
    };
  }, [mouseX, mouseY]);

  if (!visible) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70]">
      {/* Precision dot */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2"
      >
        <span
          className={`block rounded-full bg-[var(--accent)] transition-transform duration-150 ${
            interactive ? 'h-2.5 w-2.5 scale-110' : 'h-1.5 w-1.5'
          }`}
        />
      </motion.div>

      {/* Lagging ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2"
      >
        <div
          className={`rounded-full border transition-[width,height,border-color] duration-200 ease-out ${
            interactive
              ? 'h-9 w-9 border-[var(--accent)] bg-transparent'
              : 'h-7 w-7 border-[var(--ink)]/35 bg-transparent'
          }`}
        />
      </motion.div>

      {/* Offset action pill — only shown while hovering a real interactive target, never over text */}
      {label && interactive ? (
        <motion.div
          style={{ x: ringX, y: ringY }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-0 left-0 translate-x-4 translate-y-4"
        >
          <span className="mono-label inline-flex items-center rounded-full border border-[var(--accent)] bg-[var(--accent)] px-2.5 py-1 text-[10px] font-semibold text-[var(--accent-ink)] shadow-xs">
            {label}
          </span>
        </motion.div>
      ) : null}
    </div>
  );
}
