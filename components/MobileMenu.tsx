'use client';

import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { useEffect, useRef } from 'react';

export interface NavItem {
  id: string;
  label: string;
  href: string;
  waypoint: string;
}

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  items: NavItem[];
  activeId: string;
}

export function MobileMenu({ open, onClose, items, activeId }: MobileMenuProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && containerRef.current) {
        const focusables = containerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0]!;
        const last = focusables[focusables.length - 1]!;

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={containerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--bg)] px-5 py-6 text-[var(--ink)] md:hidden"
        >
          <div className="flex items-center justify-between border-b border-[var(--hairline)] pb-4">
            <span className="mono-label text-[var(--muted)]">NAVIGATION // THE ROUTE</span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="mono-label inline-flex min-h-11 min-w-11 items-center justify-center border border-[var(--hairline)] bg-[var(--surface)] px-4 py-2 text-[var(--ink)]"
            >
              Close
            </button>
          </div>

          <nav aria-label="Primary mobile">
            <ul className="flex flex-col divide-y divide-[var(--hairline)]">
              {items.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: 0.04 * idx,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="flex min-h-14 items-baseline justify-between py-3 transition-colors"
                    >
                      <span
                        className={`font-display text-4xl font-semibold tracking-tight ${
                          isActive ? 'text-[var(--accent)]' : 'text-[var(--ink)]'
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="mono-label text-[var(--muted)]">{item.waypoint}</span>
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          <div className="border-t border-[var(--hairline)] pt-4">
            <p className="mono-label text-[var(--muted)]">ESC TO CLOSE · TAB TO MOVE FOCUS</p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
