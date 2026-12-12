'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import styles from './ComicFinale.module.css';

const ACTIVATION_WORD = 'VROOM';
const EFFECT_DURATION_MS = 1_560;
const STATIC_DURATION_MS = 1_200;
const PANEL_ANIMATION_MS = 460;
const PANEL_STAGGER_MS = 90;
const EXIT_DELAY_MS = 1_320;
const EXIT_ANIMATION_MS = 180;
const PANEL_WIDTH_PX = 560;
const PANEL_HEIGHT_PX = 112;
const MOBILE_PANEL_HEIGHT_PX = 92;

const COLORS = {
  paper: '#E9E3D6',
  orange: '#FF4D00',
  ink: '#11110F',
} as const;

const PANELS = [
  { index: '01', label: 'LIGHTS OUT', title: 'VROOM!', note: 'FULL SEND' },
  { index: '02', label: 'LATE BRAKES', title: 'ZOOM!', note: 'NO LIFT' },
  { index: '03', label: 'FINISH LINE', title: 'P1!', note: 'CHECKERED!' },
] as const;

type ComicStyle = CSSProperties & {
  '--comic-paper': string;
  '--comic-orange': string;
  '--comic-ink': string;
  '--comic-width': string;
  '--comic-height': string;
  '--comic-mobile-height': string;
  '--comic-exit-delay': string;
  '--comic-exit-duration': string;
};

type PanelStyle = CSSProperties & {
  '--panel-delay': string;
  '--panel-duration': string;
};

const COMIC_STYLE: ComicStyle = {
  '--comic-paper': COLORS.paper,
  '--comic-orange': COLORS.orange,
  '--comic-ink': COLORS.ink,
  '--comic-width': `${PANEL_WIDTH_PX}px`,
  '--comic-height': `${PANEL_HEIGHT_PX}px`,
  '--comic-mobile-height': `${MOBILE_PANEL_HEIGHT_PX}px`,
  '--comic-exit-delay': `${EXIT_DELAY_MS}ms`,
  '--comic-exit-duration': `${EXIT_ANIMATION_MS}ms`,
};

export function ComicFinale() {
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const active = useRef(false);
  const typedKeys = useRef('');
  const timeout = useRef<number | null>(null);

  useEffect(() => {
    const clearFinale = () => {
      active.current = false;
      if (timeout.current !== null) {
        window.clearTimeout(timeout.current);
        timeout.current = null;
      }
      setVisible(false);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && active.current) {
        clearFinale();
        return;
      }

      if (active.current) return;
      if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;

      const target = event.target instanceof HTMLElement ? event.target : null;
      if (
        target?.closest(
          'input, textarea, select, [contenteditable="true"], [role="dialog"]'
        )
      ) {
        typedKeys.current = '';
        return;
      }

      if (event.key.length !== 1) return;

      typedKeys.current = `${typedKeys.current}${event.key.toUpperCase()}`.slice(
        -ACTIVATION_WORD.length
      );
      if (typedKeys.current !== ACTIVATION_WORD) return;

      typedKeys.current = '';
      const staticOnly = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      active.current = true;
      setReducedMotion(staticOnly);
      setVisible(true);

      if (timeout.current !== null) window.clearTimeout(timeout.current);
      timeout.current = window.setTimeout(
        clearFinale,
        staticOnly ? STATIC_DURATION_MS : EFFECT_DURATION_MS
      );
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (timeout.current !== null) window.clearTimeout(timeout.current);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`${styles.stage} ${reducedMotion ? styles.static : styles.animated}`}
      style={COMIC_STYLE}
    >
      <div className={styles.strip}>
        {PANELS.map((panel, index) => {
          const panelStyle: PanelStyle = {
            '--panel-delay': `${index * PANEL_STAGGER_MS}ms`,
            '--panel-duration': `${PANEL_ANIMATION_MS}ms`,
          };

          return (
            <div className={styles.panel} key={panel.index} style={panelStyle}>
              <span className={styles.index}>
                {panel.index} {'//'} {panel.label}
              </span>
              <span className={styles.burst} />
              <span className={`${styles.title} ${index === 2 ? styles.finishTitle : ''}`}>
                {panel.title}
              </span>
              <span className={styles.note}>{panel.note}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
