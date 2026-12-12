'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import { useTheme } from '@/components/Providers';
import { THEME_PALETTES, type Theme } from '@/lib/theme';
import styles from './ThemeToggle.module.css';

const LIGHT_COUNT = 5;
const LIGHT_STEP_MS = 80;
const WIPE_MS = 250;
const WIPE_DIAMETER_VMAX = 300;
const LIGHT_SIZE_PX = 10;
const LIGHTS_TOP_PX = 12;
const LIGHTS_GAP_PX = 9;
const LAMP_GAP_PX = 4;
const LIGHT_FADE_MS = 60;
const LIGHT_COLOR = '#F04438';
const LIGHTS_PILL_COLOR = '#0B0B0C';
const LIGHTS_TEXT_COLOR = '#E9E3D6';
const LIGHTS_BORDER_COLOR = 'rgb(255 255 255 / 18%)';
const LIGHTS_LABEL = 'LIGHTS OUT';

interface Wipe {
  x: number;
  y: number;
  background: string;
}

type LightsStyle = CSSProperties & {
  '--lights-background': string;
  '--lights-text': string;
  '--lights-border': string;
  '--lights-top': string;
  '--lights-gap': string;
  '--light-color': string;
  '--light-size': string;
  '--lamp-gap': string;
  '--light-fade-duration': string;
};

type WipeStyle = CSSProperties & {
  '--wipe-diameter': string;
  '--wipe-duration': string;
};

const LIGHTS_STYLE: LightsStyle = {
  '--lights-background': LIGHTS_PILL_COLOR,
  '--lights-text': LIGHTS_TEXT_COLOR,
  '--lights-border': LIGHTS_BORDER_COLOR,
  '--lights-top': `${LIGHTS_TOP_PX}px`,
  '--lights-gap': `${LIGHTS_GAP_PX}px`,
  '--light-color': LIGHT_COLOR,
  '--light-size': `${LIGHT_SIZE_PX}px`,
  '--lamp-gap': `${LAMP_GAP_PX}px`,
  '--light-fade-duration': `${LIGHT_FADE_MS}ms`,
};

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const buttonRefs = useRef<Record<Theme, HTMLButtonElement | null>>({
    light: null,
    dark: null,
  });
  const timers = useRef<number[]>([]);
  const sequenceActive = useRef(false);
  const [litCount, setLitCount] = useState(0);
  const [lightsVisible, setLightsVisible] = useState(false);
  const [wipe, setWipe] = useState<Wipe | null>(null);

  const clearSequence = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  };

  const selectTheme = (next: Theme, button: HTMLButtonElement) => {
    if (sequenceActive.current) {
      clearSequence();
      sequenceActive.current = false;
      setLitCount(0);
      setLightsVisible(false);
      setWipe(null);
      setTheme(next);
      return;
    }

    if (next === theme) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTheme(next);
      return;
    }

    const bounds = button.getBoundingClientRect();
    const wipeState: Wipe = {
      x: bounds.left + bounds.width / 2,
      y: bounds.top + bounds.height / 2,
      background: THEME_PALETTES[next].background,
    };

    sequenceActive.current = true;
    setLightsVisible(true);
    setLitCount(1);
    setWipe(null);

    for (let count = 2; count <= LIGHT_COUNT; count += 1) {
      timers.current.push(window.setTimeout(() => setLitCount(count), (count - 1) * LIGHT_STEP_MS));
    }

    const lightsOutAt = LIGHT_COUNT * LIGHT_STEP_MS;
    timers.current.push(
      window.setTimeout(() => {
        setLitCount(0);
        setTheme(next);
        setWipe(wipeState);
      }, lightsOutAt)
    );
    timers.current.push(
      window.setTimeout(() => {
        sequenceActive.current = false;
        setLightsVisible(false);
        setWipe(null);
        timers.current = [];
      }, lightsOutAt + WIPE_MS)
    );
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, current: Theme) => {
    let next: Theme | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      next = current === 'light' ? 'dark' : 'light';
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      next = current === 'light' ? 'dark' : 'light';
    } else if (event.key === 'Home') {
      next = 'light';
    } else if (event.key === 'End') {
      next = 'dark';
    }

    if (!next) return;
    event.preventDefault();
    const target = buttonRefs.current[next];
    target?.focus();
    if (target) selectTheme(next, target);
  };

  useEffect(
    () => () => {
      timers.current.forEach((timer) => window.clearTimeout(timer));
      timers.current = [];
    },
    []
  );

  return (
    <>
      <div role="radiogroup" aria-label="Color theme" className={styles.switch}>
        {(['light', 'dark'] as const).map((option) => {
          const selected = theme === option;
          const isLight = option === 'light';
          return (
            <button
              key={option}
              ref={(element) => {
                buttonRefs.current[option] = element;
              }}
              type="button"
              role="radio"
              aria-label={isLight ? 'Light theme' : 'Dark theme'}
              aria-checked={selected}
              tabIndex={selected ? 0 : -1}
              onClick={(event) => selectTheme(option, event.currentTarget)}
              onKeyDown={(event) => handleKeyDown(event, option)}
              className={styles.option}
            >
              {isLight ? (
                <svg aria-hidden="true" className={styles.icon} viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.4" />
                  <path
                    d="M8 1.5v1.3M8 13.2v1.3M14.5 8h-1.3M2.8 8H1.5m11.1-4.6-.9.9m-7.4 7.4-.9.9m9.2 0-.9-.9M3.3 3.3l.9.9"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="1.4"
                  />
                </svg>
              ) : (
                <svg aria-hidden="true" className={styles.icon} viewBox="0 0 16 16" fill="none">
                  <path
                    d="M13.2 10.1A5.7 5.7 0 0 1 5.9 2.8 5.8 5.8 0 1 0 13.2 10Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.4"
                  />
                </svg>
              )}
              <span>{isLight ? 'BONE' : 'PIT LANE'}</span>
            </button>
          );
        })}
      </div>

      {lightsVisible ? (
        <div aria-hidden="true" className={styles.lights} style={LIGHTS_STYLE}>
          <div className={styles.lamps}>
            {Array.from({ length: LIGHT_COUNT }, (_, index) => (
              <span
                key={index}
                className={`${styles.lamp} ${index < litCount ? styles.lit : ''}`}
              />
            ))}
          </div>
          <span className={styles.lightsLabel}>{LIGHTS_LABEL}</span>
        </div>
      ) : null}

      {wipe ? (
        <div
          aria-hidden="true"
          className={styles.wipe}
          style={
            {
              left: `${wipe.x}px`,
              top: `${wipe.y}px`,
              backgroundColor: wipe.background,
              '--wipe-diameter': `${WIPE_DIAMETER_VMAX}vmax`,
              '--wipe-duration': `${WIPE_MS}ms`,
            } as WipeStyle
          }
        />
      ) : null}
    </>
  );
}
