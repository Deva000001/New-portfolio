'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { createPortal } from 'react-dom';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties, MouseEvent } from 'react';
import { siteConfig } from '@/content/site';
import styles from './PitBoard.module.css';

const PANEL_WIDTH_PX = 440;
const PANEL_MAX_HEIGHT_PX = 680;
const VIEWPORT_GUTTER_PX = 18;
const PANEL_PADDING_PX = 22;
const TRIGGER_MIN_HEIGHT_PX = 48;
const ROUTE_ROW_MIN_HEIGHT_PX = 64;
const PANEL_ENTER_OFFSET_PX = 16;
const OPEN_DURATION_MS = 220;
const SCRIM_COLOR = 'rgb(11 11 12 / 48%)';
const MOTION_EASE = [0.22, 1, 0.36, 1] as const;
const DIALOG_ID = 'pit-board-dialog';

const THEME_COLORS = {
  background: 'var(--bg)',
  surface: 'var(--surface)',
  ink: 'var(--ink)',
  muted: 'var(--muted)',
  accent: 'var(--accent)',
  accentInk: 'var(--accent-ink)',
  hairline: 'var(--hairline)',
} as const;

type PitBoardStyle = CSSProperties & {
  '--pit-panel-width': string;
  '--pit-panel-max-height': string;
  '--pit-edge-gutter': string;
  '--pit-panel-padding': string;
  '--pit-trigger-height': string;
  '--pit-route-row-height': string;
  '--pit-scrim': string;
  '--pit-background': string;
  '--pit-surface': string;
  '--pit-ink': string;
  '--pit-muted': string;
  '--pit-accent': string;
  '--pit-accent-ink': string;
  '--pit-hairline': string;
};

const BOARD_STYLE: PitBoardStyle = {
  '--pit-panel-width': `min(${PANEL_WIDTH_PX}px, calc(100vw - ${VIEWPORT_GUTTER_PX * 2}px))`,
  '--pit-panel-max-height': `min(${PANEL_MAX_HEIGHT_PX}px, calc(100dvh - ${VIEWPORT_GUTTER_PX * 2}px))`,
  '--pit-edge-gutter': `${VIEWPORT_GUTTER_PX}px`,
  '--pit-panel-padding': `${PANEL_PADDING_PX}px`,
  '--pit-trigger-height': `${TRIGGER_MIN_HEIGHT_PX}px`,
  '--pit-route-row-height': `${ROUTE_ROW_MIN_HEIGHT_PX}px`,
  '--pit-scrim': SCRIM_COLOR,
  '--pit-background': THEME_COLORS.background,
  '--pit-surface': THEME_COLORS.surface,
  '--pit-ink': THEME_COLORS.ink,
  '--pit-muted': THEME_COLORS.muted,
  '--pit-accent': THEME_COLORS.accent,
  '--pit-accent-ink': THEME_COLORS.accentInk,
  '--pit-hairline': THEME_COLORS.hairline,
};

type Audience = 'recruiter' | 'collaborator' | 'curious';

interface RouteStop {
  code: string;
  title: string;
  detail: string;
  href: string;
}

interface VisitorRoute {
  label: string;
  kicker: string;
  summary: string;
  stops: RouteStop[];
}

const AUDIENCES: Array<{ id: Audience; label: string }> = [
  { id: 'recruiter', label: 'Hiring' },
  { id: 'collaborator', label: 'Building' },
  { id: 'curious', label: 'Curious' },
];

const VISITOR_ROUTES: Record<Audience, VisitorRoute> = {
  recruiter: {
    label: 'Hiring',
    kicker: 'HIRING // FASTEST READ',
    summary: 'A quick look at my focus, selected work, and next direction.',
    stops: [
      {
        code: '01',
        title: 'About',
        detail: 'Focus areas and what I am looking for.',
        href: '#about',
      },
      {
        code: '02',
        title: 'Selected work',
        detail: 'ORBIT and shipped Android projects.',
        href: '#work',
      },
      {
        code: '03',
        title: 'Contact',
        detail: 'Start a conversation about a role.',
        href: '#contact',
      },
    ],
  },
  collaborator: {
    label: 'Building',
    kicker: 'BUILDING // TECH ROUTE',
    summary: 'Follow the work from current build to the tools behind it.',
    stops: [
      {
        code: '01',
        title: 'ORBIT & projects',
        detail: 'Current local-AI work and built apps.',
        href: '#work',
      },
      {
        code: '02',
        title: 'Technical index',
        detail: 'Languages, platforms, and areas in progress.',
        href: '#skills',
      },
      {
        code: '03',
        title: 'Contact',
        detail: 'Compare notes or propose a collaboration.',
        href: '#contact',
      },
    ],
  },
  curious: {
    label: 'Curious',
    kicker: 'CURIOUS // THE LONGER LAP',
    summary: 'The person behind the projects, beyond the screen.',
    stops: [
      {
        code: '01',
        title: 'About',
        detail: 'What I care about and how I approach building.',
        href: '#about',
      },
      {
        code: '02',
        title: 'Beyond the screen',
        detail: 'Travel, motorsport, and community.',
        href: '#beyond',
      },
      {
        code: '03',
        title: 'The route so far',
        detail: 'Milestones and the next chapter.',
        href: '#journey',
      },
    ],
  },
};

interface PitBoardProps {
  resumeExists: boolean;
}

export function PitBoard({ resumeExists }: PitBoardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [audience, setAudience] = useState<Audience>('recruiter');
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const route = VISITOR_ROUTES[audience];
  const transition = {
    duration: prefersReducedMotion ? 0 : OPEN_DURATION_MS / 1000,
    ease: MOTION_EASE,
  };

  const closeBoard = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;

    const trigger = triggerRef.current;
    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeBoard();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      const first = focusable.item(0);
      const last = focusable.item(focusable.length - 1);
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocus?.isConnected) previousFocus.focus();
      else trigger?.focus();
    };
  }, [closeBoard, isOpen]);

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) closeBoard();
  };

  return (
    <>
      <div className={styles.host} style={BOARD_STYLE}>
        <button
          ref={triggerRef}
          type="button"
          className={styles.launcher}
          aria-label="Open Pit Wall quick routes"
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          aria-controls={isOpen ? DIALOG_ID : undefined}
          onClick={() => setIsOpen(true)}
        >
          <span className={styles.liveDot} aria-hidden="true" />
          <span className={styles.fullLabel}>PIT BOARD</span>
          <span className={styles.compactLabel}>PIT</span>
          <span className={styles.launcherArrow} aria-hidden="true">
            ↗
          </span>
        </button>
      </div>

      {typeof document !== 'undefined'
        ? createPortal(
            <AnimatePresence>
              {isOpen ? (
                <motion.div
                  className={styles.backdrop}
                  style={BOARD_STYLE}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={transition}
                  onClick={handleBackdropClick}
                >
                  <motion.div
                    ref={dialogRef}
                    id={DIALOG_ID}
                    className={styles.panel}
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="pit-board-title"
                    initial={{ opacity: 0, y: prefersReducedMotion ? 0 : PANEL_ENTER_OFFSET_PX }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: prefersReducedMotion ? 0 : PANEL_ENTER_OFFSET_PX }}
                    transition={transition}
                  >
                    <div className={styles.panelHeader}>
                      <div>
                        <p className={styles.eyebrow}>PIT WALL // QUICK ROUTE</p>
                        <h2 className={styles.title} id="pit-board-title">
                          Choose your lane.
                        </h2>
                        <p className={styles.intro}>A faster read for how you arrived.</p>
                      </div>
                      <button
                        ref={closeButtonRef}
                        type="button"
                        className={styles.closeButton}
                        aria-label="Close Pit Wall quick routes"
                        onClick={closeBoard}
                      >
                        <span aria-hidden="true">×</span>
                      </button>
                    </div>

                    <div
                      className={styles.audienceChoices}
                      role="group"
                      aria-label="Choose a visitor route"
                    >
                      {AUDIENCES.map((option) => (
                        <button
                          key={option.id}
                          type="button"
                          className={`${styles.audienceChoice} ${
                            audience === option.id ? styles.audienceChoiceSelected : ''
                          }`}
                          aria-pressed={audience === option.id}
                          onClick={() => setAudience(option.id)}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>

                    <div className={styles.routeIntro} aria-live="polite" aria-atomic="true">
                      <p className={styles.eyebrow}>{route.kicker}</p>
                      <p className={styles.routeSummary}>{route.summary}</p>
                    </div>

                    <nav aria-label={`${route.label} portfolio route`}>
                      <ol className={styles.stops}>
                        {route.stops.map((stop) => (
                          <li key={stop.code}>
                            <a href={stop.href} className={styles.stop} onClick={closeBoard}>
                              <span className={styles.stopCode}>{stop.code}</span>
                              <span className={styles.stopCopy}>
                                <span className={styles.stopTitle}>{stop.title}</span>
                                <span className={styles.stopDetail}>{stop.detail}</span>
                              </span>
                              <span className={styles.stopArrow} aria-hidden="true">
                                ↗
                              </span>
                            </a>
                          </li>
                        ))}
                      </ol>
                    </nav>

                    <div className={styles.actions}>
                      {resumeExists ? (
                        <a className={styles.primaryAction} href={siteConfig.resume.path} download>
                          Résumé ↓
                        </a>
                      ) : null}
                      <a
                        className={styles.secondaryAction}
                        href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(siteConfig.emailSubject)}`}
                      >
                        Email Dev ↗
                      </a>
                    </div>

                    <p className={styles.routeFootnote}>
                      {String(route.stops.length).padStart(2, '0')} STOPS // FASTEST ROUTE
                    </p>
                  </motion.div>
                </motion.div>
              ) : null}
            </AnimatePresence>,
            document.body
          )
        : null}
    </>
  );
}
