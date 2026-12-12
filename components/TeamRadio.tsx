'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { CSSProperties } from 'react';
import styles from './TeamRadio.module.css';

const RADIO_SOUND = true;
const SQUELCH_NOISE_MS = 60;
const CLICK_VOLUME = 0.025;
const BEEP_VOLUME = 0.018;
const BEEP_FREQ = 1200;
const BEEP_MS = 80;
const SQUELCH_FILTER_FREQ = 1700;
const SQUELCH_FILTER_Q = 0.8;
const MILLISECONDS_PER_SECOND = 1000;
const RADIO_CRACKLE_DURATION_MS = 300;
const RADIO_TRIGGER_HEIGHT_PX = 30;
const RADIO_PANEL_WIDTH_PX = 360;
const RADIO_PANEL_MAX_HEIGHT_PX = 440;
const RADIO_EDGE_GUTTER_PX = 8;
const RADIO_LAUNCHER_CLEARANCE_PX = 42;
const RADIO_PANEL_GAP_PX = 16;
const RADIO_MOTION_DURATION_MS = 240;
const RADIO_DOT_DURATION_MS = 1300;
const RADIO_WAVE_DURATION_MS = 620;
const RADIO_TRIGGER_LABEL = 'RADIO';
const RADIO_TRIGGER_ARIA_LABEL = 'Toggle Team Radio panel';
const RADIO_COLORS = {
  black: '#0B0B0C',
  surface: '#141416',
  beige: '#E9E3D6',
  orange: '#FF4D00',
  muted: '#A8A69E',
  border: 'rgb(255 77 0 / 62%)',
  shadow: 'rgb(0 0 0 / 18%)',
  panelShadow: 'rgb(0 0 0 / 28%)',
  divider: 'rgb(255 255 255 / 9%)',
} as const;
const RADIO_PANEL_ID = 'team-radio-panel';
const VOICE_PREFERENCE_KEY = 'team-radio-voice-enabled';

interface ActiveRadioSound {
  source: AudioScheduledSourceNode;
  nodes: AudioNode[];
}

type RadioStyle = CSSProperties & {
  '--radio-black': string;
  '--radio-surface': string;
  '--radio-beige': string;
  '--radio-orange': string;
  '--radio-muted': string;
  '--radio-border': string;
  '--radio-shadow': string;
  '--radio-panel-shadow': string;
  '--radio-divider': string;
  '--radio-trigger-height': string;
  '--radio-panel-width': string;
  '--radio-panel-max-height': string;
  '--radio-edge-gutter': string;
  '--radio-launcher-bottom': string;
  '--radio-panel-gap': string;
  '--radio-motion-duration': string;
  '--radio-dot-duration': string;
  '--radio-wave-duration': string;
  '--radio-crackle-duration': string;
};

const RADIO_STYLE: RadioStyle = {
  '--radio-black': RADIO_COLORS.black,
  '--radio-surface': RADIO_COLORS.surface,
  '--radio-beige': RADIO_COLORS.beige,
  '--radio-orange': RADIO_COLORS.orange,
  '--radio-muted': RADIO_COLORS.muted,
  '--radio-border': RADIO_COLORS.border,
  '--radio-shadow': RADIO_COLORS.shadow,
  '--radio-panel-shadow': RADIO_COLORS.panelShadow,
  '--radio-divider': RADIO_COLORS.divider,
  '--radio-trigger-height': `${RADIO_TRIGGER_HEIGHT_PX}px`,
  '--radio-panel-width': `${RADIO_PANEL_WIDTH_PX}px`,
  '--radio-panel-max-height': `${RADIO_PANEL_MAX_HEIGHT_PX}px`,
  '--radio-edge-gutter': `${RADIO_EDGE_GUTTER_PX}px`,
  '--radio-launcher-bottom': `max(${RADIO_LAUNCHER_CLEARANCE_PX}px, calc(${RADIO_EDGE_GUTTER_PX}px + env(safe-area-inset-bottom)))`,
  '--radio-panel-gap': `${RADIO_PANEL_GAP_PX}px`,
  '--radio-motion-duration': `${RADIO_MOTION_DURATION_MS}ms`,
  '--radio-dot-duration': `${RADIO_DOT_DURATION_MS}ms`,
  '--radio-wave-duration': `${RADIO_WAVE_DURATION_MS}ms`,
  '--radio-crackle-duration': `${RADIO_CRACKLE_DURATION_MS}ms`,
};

const TeamRadioPanel = dynamic(() => import('./TeamRadioPanel'), {
  ssr: false,
  loading: () => null,
});

function subscribeIntroState(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-zip-intro'],
  });
  return () => observer.disconnect();
}

function getIntroFinished() {
  return document.documentElement.dataset.zipIntro === 'skip';
}

function getVoicePreference() {
  try {
    return window.sessionStorage.getItem(VOICE_PREFERENCE_KEY) !== 'false';
  } catch {
    return true;
  }
}

export function TeamRadio() {
  const introFinished = useSyncExternalStore(subscribeIntroState, getIntroFinished, () => false);
  const [isOpen, setIsOpen] = useState(false);
  const [panelRequested, setPanelRequested] = useState(false);
  const hostRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const isOpenRef = useRef(false);
  const speechCancellationRef = useRef<(() => void) | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const activeRadioSoundsRef = useRef<ActiveRadioSound[]>([]);

  const disconnectRadioSound = useCallback((sound: ActiveRadioSound) => {
    activeRadioSoundsRef.current = activeRadioSoundsRef.current.filter(
      (activeSound) => activeSound !== sound
    );
    sound.source.disconnect();
    sound.nodes.forEach((node) => node.disconnect());
  }, []);

  const registerRadioSound = useCallback(
    (source: AudioScheduledSourceNode, nodes: AudioNode[]) => {
      const sound = { source, nodes };
      activeRadioSoundsRef.current.push(sound);
      source.addEventListener('ended', () => disconnectRadioSound(sound), { once: true });
    },
    [disconnectRadioSound]
  );

  const stopRadioEffects = useCallback(() => {
    const activeSounds = activeRadioSoundsRef.current.splice(0);
    activeSounds.forEach((sound) => {
      try {
        sound.source.stop();
      } catch {
        // A scheduled sound may already have ended.
      }
      sound.source.disconnect();
      sound.nodes.forEach((node) => node.disconnect());
    });
  }, []);

  const ensureAudioContext = useCallback(() => {
    if (
      !RADIO_SOUND ||
      typeof window.AudioContext === 'undefined' ||
      !('speechSynthesis' in window) ||
      !getVoicePreference()
    ) {
      return;
    }

    try {
      let context = audioContextRef.current;
      if (!context || context.state === 'closed') {
        context = new window.AudioContext();
        audioContextRef.current = context;
      }
      if (context.state === 'suspended') {
        void context.resume().catch(() => {});
      }
    } catch {
      audioContextRef.current = null;
    }
  }, []);

  const playBeep = useCallback(
    (durationMs: number) => {
      const context = audioContextRef.current;
      if (!RADIO_SOUND || !context || context.state === 'closed') return;

      try {
        const startAt = context.currentTime;
        const stopAt = startAt + durationMs / MILLISECONDS_PER_SECOND;
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(BEEP_FREQ, startAt);
        gain.gain.setValueAtTime(0, startAt);
        gain.gain.linearRampToValueAtTime(BEEP_VOLUME, startAt + 0.006);
        gain.gain.linearRampToValueAtTime(0, stopAt);
        oscillator.connect(gain);
        gain.connect(context.destination);
        registerRadioSound(oscillator, [gain]);
        oscillator.start(startAt);
        oscillator.stop(stopAt);
      } catch {
        stopRadioEffects();
      }
    },
    [registerRadioSound, stopRadioEffects]
  );

  const playSquelch = useCallback(() => {
    const context = audioContextRef.current;
    if (!RADIO_SOUND || !context || context.state === 'closed') return;

    stopRadioEffects();
    try {
      const startAt = context.currentTime;
      const duration = SQUELCH_NOISE_MS / MILLISECONDS_PER_SECOND;
      const sampleCount = Math.max(1, Math.floor(context.sampleRate * duration));
      const buffer = context.createBuffer(1, sampleCount, context.sampleRate);
      const samples = buffer.getChannelData(0);
      for (let index = 0; index < samples.length; index += 1) {
        const fade = Math.min(1, index / 48, (samples.length - index) / 48);
        samples[index] = (Math.random() * 2 - 1) * Math.max(0, fade);
      }

      const source = context.createBufferSource();
      const filter = context.createBiquadFilter();
      const gain = context.createGain();
      source.buffer = buffer;
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(SQUELCH_FILTER_FREQ, startAt);
      filter.Q.setValueAtTime(SQUELCH_FILTER_Q, startAt);
      gain.gain.setValueAtTime(CLICK_VOLUME, startAt);
      gain.gain.linearRampToValueAtTime(0, startAt + duration);
      source.connect(filter);
      filter.connect(gain);
      gain.connect(context.destination);
      registerRadioSound(source, [filter, gain]);
      source.start(startAt);
      source.stop(startAt + duration);
      playBeep(BEEP_MS);
    } catch {
      stopRadioEffects();
    }
  }, [playBeep, registerRadioSound, stopRadioEffects]);

  const playRogerBeep = useCallback(() => playBeep(BEEP_MS), [playBeep]);

  const openRadio = useCallback(() => {
    if (isOpenRef.current) return;
    isOpenRef.current = true;
    setPanelRequested(true);
    setIsOpen(true);
    ensureAudioContext();
  }, [ensureAudioContext]);

  const closeRadio = useCallback(() => {
    if (!isOpenRef.current) return;
    isOpenRef.current = false;
    speechCancellationRef.current?.();
    setIsOpen(false);
    stopRadioEffects();
    triggerRef.current?.focus();
  }, [stopRadioEffects]);

  const registerSpeechCancellation = useCallback((cancel: (() => void) | null) => {
    speechCancellationRef.current = cancel;
  }, []);

  const toggleRadio = useCallback(() => {
    if (isOpenRef.current) closeRadio();
    else openRadio();
  }, [closeRadio, openRadio]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpenRef.current) {
        event.preventDefault();
        closeRadio();
        return;
      }

      if (
        !introFinished ||
        event.key.toLowerCase() !== 'r' ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.shiftKey ||
        event.repeat
      ) {
        return;
      }

      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest('input, textarea, select, [contenteditable]')) return;
      if (!isOpenRef.current && target?.closest('[role="dialog"]')) return;

      event.preventDefault();
      toggleRadio();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [closeRadio, introFinished, toggleRadio]);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target instanceof Node ? event.target : null;
      if (target && !hostRef.current?.contains(target)) closeRadio();
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [closeRadio, isOpen]);

  useEffect(
    () => () => {
      stopRadioEffects();
      const context = audioContextRef.current;
      audioContextRef.current = null;
      if (context && context.state !== 'closed') {
        void context.close().catch(() => {});
      }
    },
    [stopRadioEffects]
  );

  return (
    <div ref={hostRef} className={styles.host} style={RADIO_STYLE}>
      <button
        ref={triggerRef}
        type="button"
        className={styles.launcher}
        aria-label={RADIO_TRIGGER_ARIA_LABEL}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={panelRequested ? RADIO_PANEL_ID : undefined}
        hidden={!introFinished}
        onClick={toggleRadio}
      >
        <span className={styles.liveDot} aria-hidden="true" />
        {RADIO_TRIGGER_LABEL}
      </button>
      {panelRequested ? (
        <TeamRadioPanel
          isOpen={isOpen}
          onClose={closeRadio}
          onUserGesture={ensureAudioContext}
          onPlaySquelch={playSquelch}
          onPlayRogerBeep={playRogerBeep}
          onStopRadioEffects={stopRadioEffects}
          onRegisterSpeechCancellation={registerSpeechCancellation}
        />
      ) : null}
    </div>
  );
}
