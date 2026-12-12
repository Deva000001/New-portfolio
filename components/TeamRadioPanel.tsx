'use client';

import { useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import styles from './TeamRadio.module.css';

const TYPE_INTERVAL_MS = 25;
const CRACKLE_DURATION_MS = 300;
const MESSAGE_COOLDOWN_MS = 4000;
const FOCUS_DELAY_MS = 60;
const VOICE_RATE = 1.05;
const VOICE_PITCH = 0.8;
const VOICE_VOLUME = 1;
const VOICE_WAIT_TIMEOUT_MS = 1200;
const VOICE_PREFERENCE_KEY = 'team-radio-voice-enabled';
const CRACKLE_TEXT = '...KSSHH...';
const HEADER_TEXT = 'TEAM RADIO · CH 01';
const DIALOG_LABEL = 'Team Radio race engineer messages';
const CLOSE_LABEL = 'Close Team Radio';
const VOICE_ON_LABEL = 'VOICE ON';
const VOICE_OFF_LABEL = 'VOICE OFF';
const VOICE_TOGGLE_LABEL = 'Toggle Team Radio voice';
const ON_AIR_LABEL = 'ON AIR';
const ENGINEER_LABEL = 'ENGINEER:';
const MESSAGE_LABEL = 'MSG';
const SECTOR_CHANGE_LABEL = 'SECTOR CHANGE';
const QUICK_REPLIES_LABEL = 'Quick replies';
const WAVEFORM_SCALES = [0.6, 0.82, 0.48, 1, 0.68, 0.9, 0.55] as const;
const QUICK_REPLY_LABELS = {
  projects: 'SHOW PROJECTS',
  resume: 'VIEW RÉSUMÉ',
  contact: 'CONTACT ME',
  next: 'NEXT MESSAGE',
} as const;
const PREFERRED_VOICE_LANGUAGES = ['en-gb', 'en-us', 'en-in'] as const;
const PREFERRED_MALE_VOICE_NAMES =
  /\bmale\b|daniel|george|oliver|arthur|ryan|fred|david|james|tom/i;

const RADIO_MESSAGES = {
  default: [
    { text: 'Radio check. Loud and clear?' },
    { text: 'Green flag. Pick a sector and keep rolling.' },
    { text: 'Need the short route? Projects, résumé, or a quick hello.' },
  ],
  hero: [
    { text: 'Standing start. Pick a lane and take the first corner.' },
    { text: 'Welcome to the circuit. The useful bits are one tap away.' },
    { text: 'Good launch. Projects are ahead when you are ready.' },
  ],
  about: [
    { text: 'Driver profile loaded: curious by default, builder by habit.' },
    { text: 'No pit-lane jargon here. Just the person behind the builds.' },
    { text: 'Current telemetry looks focused. Check the work sector next.' },
  ],
  work: [
    { text: 'Box, box. Projects sector ahead; tyres are fresh.' },
    { text: 'ORBIT is on the board. Have a look at the build notes.' },
    { text: 'That was a clean lap. Want the technical index next?' },
  ],
  skills: [
    { text: 'Telemetry says the toolkit is always evolving.' },
    { text: 'Technical index ahead. Plenty of room to keep learning.' },
    { text: 'A balanced setup: tools in use and a few still in testing.' },
  ],
  beyond: [
    { text: 'Off-duty sector: travel, motorsport, guitar, and community.' },
    { text: 'Radio from the paddock: the best ideas need a change of scene.' },
    { text: 'Fuel for the next build comes from outside the garage too.' },
  ],
  journey: [
    { text: 'Pace is steady. Milestones and the next route are coming up.' },
    { text: 'No shortcuts on this lap; the journey is part of the build.' },
    { text: 'Good progress. Check the résumé for the compact version.' },
  ],
  resume: [
    { text: 'Recruiter detected. Résumé sector is open.' },
    { text: 'Deploying the short-form telemetry. Download or view it here.' },
    { text: 'Clear track to the CV. Contact is one stop beyond.' },
  ],
  contact: [
    { text: 'Green flag. Contact sector is open; send a message when ready.' },
    { text: 'Pit wall is listening. Let’s talk about what you are building.' },
    { text: 'Final sector. A good conversation is the best finish.' },
  ],
} as const;

type RadioSection = keyof typeof RADIO_MESSAGES;
type RadioMessage = (typeof RADIO_MESSAGES)[RadioSection][number];
type MessageIndex = 0 | 1 | 2;

interface Transmission {
  section: RadioSection;
  index: MessageIndex;
  message: RadioMessage;
  sectorChange: boolean;
  id: number;
}

interface PendingRequest {
  section: RadioSection;
  index: MessageIndex;
  sectorChange: boolean;
  id: number;
}

interface TeamRadioPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onUserGesture: () => void;
  onPlaySquelch: () => void;
  onPlayRogerBeep: () => void;
  onStopRadioEffects: () => void;
  onRegisterSpeechCancellation: (cancel: (() => void) | null) => void;
}

interface WaveformStyle extends CSSProperties {
  '--wave-height': string;
  '--wave-delay': string;
}

const SECTION_IDS: RadioSection[] = [
  'hero',
  'about',
  'work',
  'skills',
  'beyond',
  'journey',
  'resume',
  'contact',
];

const QUICK_REPLY_TARGETS = {
  projects: 'work',
  resume: 'resume',
  contact: 'contact',
} as const;

function getNextMessageIndex(currentIndex: number): MessageIndex {
  if (currentIndex === 0) return 1;
  if (currentIndex === 1) return 2;
  return 0;
}

function getRadioMessage(section: RadioSection, index: MessageIndex): RadioMessage {
  switch (index) {
    case 0:
      return RADIO_MESSAGES[section][0];
    case 1:
      return RADIO_MESSAGES[section][1];
    case 2:
      return RADIO_MESSAGES[section][2];
  }
}

function getInitialVoicePreference() {
  if (typeof window === 'undefined') return true;
  try {
    return window.sessionStorage.getItem(VOICE_PREFERENCE_KEY) !== 'false';
  } catch {
    return true;
  }
}

function getSpeechSynthesis() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  return window.speechSynthesis;
}

function getVoices(synthesis: SpeechSynthesis) {
  try {
    return synthesis.getVoices();
  } catch {
    return [];
  }
}

function chooseVoice(voices: SpeechSynthesisVoice[]) {
  const englishVoices = voices.filter((voice) =>
    PREFERRED_VOICE_LANGUAGES.some((language) => voice.lang.toLowerCase().startsWith(language))
  );
  const englishMaleVoice = englishVoices.find((voice) =>
    PREFERRED_MALE_VOICE_NAMES.test(voice.name)
  );
  if (englishMaleVoice) return englishMaleVoice;

  for (const language of PREFERRED_VOICE_LANGUAGES) {
    const voice = englishVoices.find((candidate) =>
      candidate.lang.toLowerCase().startsWith(language)
    );
    if (voice) return voice;
  }
  return undefined;
}

const INITIAL_TRANSMISSION: Transmission = {
  section: 'default',
  index: 0,
  message: RADIO_MESSAGES.default[0],
  sectorChange: false,
  id: 0,
};

export default function TeamRadioPanel({
  isOpen,
  onClose,
  onUserGesture,
  onPlaySquelch,
  onPlayRogerBeep,
  onStopRadioEffects,
  onRegisterSpeechCancellation,
}: TeamRadioPanelProps) {
  const reducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const activeSectionRef = useRef<RadioSection>('default');
  const messageIndexesRef = useRef<Partial<Record<RadioSection, MessageIndex>>>({ default: 0 });
  const lastMessageAtRef = useRef<number | null>(null);
  const requestIdRef = useRef(0);
  const transmissionIdRef = useRef(0);
  const hasUserGestureRef = useRef(false);
  const speechRequestIdRef = useRef(0);
  const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const clearVoiceWaitRef = useRef<(() => void) | null>(null);
  const [entered, setEntered] = useState(false);
  const [activeSection, setActiveSection] = useState<RadioSection>('default');
  const [transmission, setTransmission] = useState(INITIAL_TRANSMISSION);
  const [pendingRequests, setPendingRequests] = useState<PendingRequest[]>([]);
  const [voiceEnabled, setVoiceEnabled] = useState(getInitialVoicePreference);
  const voiceEnabledRef = useRef(voiceEnabled);
  const [speechAvailable] = useState(() => getSpeechSynthesis() !== null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSpeechPending, setIsSpeechPending] = useState(false);
  const [typedText, setTypedText] = useState(
    reducedMotion ? INITIAL_TRANSMISSION.message.text : ''
  );
  const [isCrackling, setIsCrackling] = useState(!reducedMotion);
  const [isTransmitting, setIsTransmitting] = useState(!reducedMotion);

  const stopSpeechResources = useCallback(() => {
    speechRequestIdRef.current += 1;
    clearVoiceWaitRef.current?.();
    clearVoiceWaitRef.current = null;
    activeUtteranceRef.current = null;
    const synthesis = getSpeechSynthesis();
    if (synthesis) {
      try {
        synthesis.cancel();
      } catch {
        // Speech may already have been canceled by the browser.
      }
    }
    onStopRadioEffects();
  }, [onStopRadioEffects]);

  const cancelSpeech = useCallback(() => {
    stopSpeechResources();
    setIsSpeaking(false);
    setIsSpeechPending(false);
  }, [stopSpeechResources]);

  const speakMessage = useCallback(
    (text: string) => {
      setIsSpeaking(false);
      setIsSpeechPending(false);
      const synthesis = getSpeechSynthesis();
      if (!synthesis || !voiceEnabledRef.current || !isOpen || !hasUserGestureRef.current) return;

      const requestId = ++speechRequestIdRef.current;
      setIsSpeechPending(true);
      const beginSpeech = (voices: SpeechSynthesisVoice[]) => {
        if (requestId !== speechRequestIdRef.current || !voiceEnabledRef.current || !isOpen) {
          setIsSpeechPending(false);
          return;
        }

        clearVoiceWaitRef.current?.();
        clearVoiceWaitRef.current = null;
        const utterance = new SpeechSynthesisUtterance(text);
        const voice = chooseVoice(voices);
        if (voice) utterance.voice = voice;
        utterance.rate = VOICE_RATE;
        utterance.pitch = VOICE_PITCH;
        utterance.volume = VOICE_VOLUME;
        utterance.onstart = () => {
          if (activeUtteranceRef.current === utterance) setIsSpeaking(true);
        };
        utterance.onend = () => {
          if (activeUtteranceRef.current !== utterance) return;
          activeUtteranceRef.current = null;
          setIsSpeaking(false);
          setIsSpeechPending(false);
          if (voiceEnabledRef.current && isOpen) onPlayRogerBeep();
        };
        utterance.onerror = () => {
          if (activeUtteranceRef.current !== utterance) return;
          activeUtteranceRef.current = null;
          setIsSpeaking(false);
          setIsSpeechPending(false);
          onStopRadioEffects();
        };

        activeUtteranceRef.current = utterance;
        onStopRadioEffects();
        onPlaySquelch();
        try {
          synthesis.speak(utterance);
        } catch {
          activeUtteranceRef.current = null;
          setIsSpeaking(false);
          setIsSpeechPending(false);
          onStopRadioEffects();
        }
      };

      const voices = getVoices(synthesis);
      if (voices.length > 0) {
        beginSpeech(voices);
        return;
      }

      let finishedWaiting = false;
      const finishWaiting = () => {
        if (finishedWaiting) return;
        finishedWaiting = true;
        synthesis.removeEventListener('voiceschanged', handleVoicesChanged);
        window.clearTimeout(waitTimer);
        if (clearVoiceWaitRef.current === finishWaiting) clearVoiceWaitRef.current = null;
      };
      const handleVoicesChanged = () => {
        const availableVoices = getVoices(synthesis);
        if (availableVoices.length === 0) return;
        finishWaiting();
        beginSpeech(availableVoices);
      };
      const waitTimer = window.setTimeout(() => {
        finishWaiting();
        beginSpeech(getVoices(synthesis));
      }, VOICE_WAIT_TIMEOUT_MS);
      clearVoiceWaitRef.current = finishWaiting;
      synthesis.addEventListener('voiceschanged', handleVoicesChanged);
    },
    [isOpen, onPlayRogerBeep, onPlaySquelch, onStopRadioEffects]
  );

  const toggleVoice = useCallback(() => {
    const nextVoiceEnabled = !voiceEnabledRef.current;
    voiceEnabledRef.current = nextVoiceEnabled;
    setVoiceEnabled(nextVoiceEnabled);
    try {
      window.sessionStorage.setItem(VOICE_PREFERENCE_KEY, String(nextVoiceEnabled));
    } catch {
      // The preference remains available for this component instance.
    }

    if (nextVoiceEnabled) {
      hasUserGestureRef.current = true;
      onUserGesture();
    } else {
      cancelSpeech();
    }
  }, [cancelSpeech, onUserGesture]);

  useEffect(() => {
    onRegisterSpeechCancellation(cancelSpeech);
    return () => onRegisterSpeechCancellation(null);
  }, [cancelSpeech, onRegisterSpeechCancellation]);

  useEffect(() => {
    if (isOpen) hasUserGestureRef.current = true;
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key.toLowerCase() !== 'm' ||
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
      event.preventDefault();
      toggleVoice();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, toggleVoice]);

  useEffect(() => {
    const handlePageHide = () => cancelSpeech();
    window.addEventListener('pagehide', handlePageHide);
    return () => {
      window.removeEventListener('pagehide', handlePageHide);
      stopSpeechResources();
    };
  }, [cancelSpeech, stopSpeechResources]);

  useEffect(() => {
    if (!isOpen) return;

    const revealFrame = requestAnimationFrame(() => {
      setEntered(true);
    });
    const focusTimer = window.setTimeout(() => dialogRef.current?.focus(), FOCUS_DELAY_MS);

    return () => {
      cancelAnimationFrame(revealFrame);
      window.clearTimeout(focusTimer);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const sections = SECTION_IDS.map((id) => ({
      id,
      element: document.getElementById(id),
    })).filter(
      (section): section is { id: RadioSection; element: HTMLElement } =>
        section.element instanceof HTMLElement
    );
    if (sections.length === 0) return;

    const visibleRatios = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        const mostVisible = sections
          .map((section) => ({
            id: section.id,
            ratio: visibleRatios.get(section.id) ?? 0,
          }))
          .sort((first, second) => second.ratio - first.ratio)[0];

        if (!mostVisible || mostVisible.ratio <= 0 || mostVisible.id === activeSectionRef.current) {
          return;
        }

        activeSectionRef.current = mostVisible.id;
        setActiveSection(mostVisible.id);
        const request: PendingRequest = {
          section: mostVisible.id,
          index: getNextMessageIndex(messageIndexesRef.current[mostVisible.id] ?? -1),
          sectorChange: true,
          id: ++requestIdRef.current,
        };
        setPendingRequests((queued) =>
          queued.some((item) => item.section === request.section && item.sectorChange)
            ? queued
            : [...queued, request]
        );
      },
      {
        rootMargin: '-15% 0px -55% 0px',
        threshold: [0, 0.2, 0.4, 0.6, 0.8],
      }
    );

    sections.forEach((section) => observer.observe(section.element));
    return () => observer.disconnect();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      stopSpeechResources();
      return;
    }

    if (transmission.id === 0 && lastMessageAtRef.current === null) {
      lastMessageAtRef.current = Date.now();
    }

    if (reducedMotion) {
      const finishImmediately = window.setTimeout(() => {
        setTypedText(transmission.message.text);
        setIsCrackling(false);
        setIsTransmitting(false);
        speakMessage(transmission.message.text);
      }, 0);
      return () => {
        window.clearTimeout(finishImmediately);
        stopSpeechResources();
      };
    }

    let characterIndex = 0;
    let typeTimer = 0;
    const crackleTimer = window.setTimeout(() => {
      setIsCrackling(false);
      speakMessage(transmission.message.text);
      const typeNextCharacter = () => {
        characterIndex += 1;
        setTypedText(transmission.message.text.slice(0, characterIndex));
        if (characterIndex >= transmission.message.text.length) {
          setIsTransmitting(false);
          return;
        }
        typeTimer = window.setTimeout(typeNextCharacter, TYPE_INTERVAL_MS);
      };
      typeTimer = window.setTimeout(typeNextCharacter, TYPE_INTERVAL_MS);
    }, CRACKLE_DURATION_MS);

    return () => {
      window.clearTimeout(crackleTimer);
      window.clearTimeout(typeTimer);
      stopSpeechResources();
    };
  }, [
    isOpen,
    reducedMotion,
    speakMessage,
    stopSpeechResources,
    transmission.id,
    transmission.message.text,
  ]);

  useEffect(() => {
    const pendingRequest = pendingRequests[0];
    if (!isOpen || !pendingRequest || isTransmitting || isSpeechPending) return;

    const lastMessageAt = lastMessageAtRef.current ?? Date.now();
    const delay = Math.max(0, MESSAGE_COOLDOWN_MS - (Date.now() - lastMessageAt));
    const timer = window.setTimeout(() => {
      const message = getRadioMessage(pendingRequest.section, pendingRequest.index);
      setTransmission({
        section: pendingRequest.section,
        index: pendingRequest.index,
        message,
        sectorChange: pendingRequest.sectorChange,
        id: ++transmissionIdRef.current,
      });
      messageIndexesRef.current[pendingRequest.section] = pendingRequest.index;
      lastMessageAtRef.current = Date.now();
      setTypedText(reducedMotion ? message.text : '');
      setIsCrackling(!reducedMotion);
      setIsTransmitting(!reducedMotion);
      setPendingRequests((queued) =>
        queued[0]?.id === pendingRequest.id ? queued.slice(1) : queued
      );
    }, delay);

    return () => window.clearTimeout(timer);
  }, [isOpen, isSpeechPending, isTransmitting, pendingRequests, reducedMotion]);

  const requestNextMessage = () => {
    if (isTransmitting || pendingRequests.length > 0) return;
    hasUserGestureRef.current = true;
    onUserGesture();
    const section = activeSectionRef.current;
    const lastIndex =
      messageIndexesRef.current[section] ??
      (transmission.section === section ? transmission.index : -1);
    setPendingRequests([
      {
        section,
        index: getNextMessageIndex(lastIndex),
        sectorChange: false,
        id: ++requestIdRef.current,
      },
    ]);
  };

  const navigateTo = (targetId: string) => {
    const target = document.getElementById(targetId);
    if (!target) return;
    hasUserGestureRef.current = true;
    onUserGesture();
    target.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
    onClose();
  };

  const messageCount = RADIO_MESSAGES[transmission.section].length;
  const isResumeSection = activeSection === 'resume';

  return (
    <div
      ref={dialogRef}
      id="team-radio-panel"
      className={`${styles.panel} ${isOpen && entered ? styles.panelOpen : ''}`}
      role="dialog"
      aria-label={DIALOG_LABEL}
      aria-hidden={!isOpen}
      inert={!isOpen}
      tabIndex={-1}
    >
      <header className={styles.header}>
        <div className={styles.headerTitle}>
          <p className={styles.channel}>{HEADER_TEXT}</p>
          <span className={styles.onAir}>
            <span className={styles.onAirDot} aria-hidden="true" />
            {ON_AIR_LABEL}
          </span>
        </div>
        <div className={styles.headerActions}>
          {speechAvailable ? (
            <button
              type="button"
              className={styles.voiceButton}
              aria-label={VOICE_TOGGLE_LABEL}
              aria-pressed={voiceEnabled}
              onClick={toggleVoice}
            >
              {voiceEnabled ? VOICE_ON_LABEL : VOICE_OFF_LABEL}
            </button>
          ) : null}
          <button
            type="button"
            className={styles.closeButton}
            aria-label={CLOSE_LABEL}
            onClick={onClose}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
      </header>

      <div className={styles.transmissionMeta}>
        <span className={styles.engineerLabel}>{ENGINEER_LABEL}</span>
        <span className={styles.messageCount}>
          {MESSAGE_LABEL} {String(transmission.index + 1).padStart(2, '0')}/
          {String(messageCount).padStart(2, '0')}
        </span>
        {transmission.sectorChange ? (
          <span className={styles.sectorChange}>{SECTOR_CHANGE_LABEL}</span>
        ) : null}
      </div>

      <div className={styles.messageArea}>
        {isCrackling ? (
          <span className={styles.crackle} aria-hidden="true">
            {CRACKLE_TEXT}
          </span>
        ) : null}
        <div className={styles.messageText} aria-live="polite" aria-atomic="true">
          <span className="sr-only">{transmission.message.text}</span>
          <p aria-hidden="true">{typedText}</p>
        </div>
        <div className={styles.waveform} data-active={isSpeaking} aria-hidden="true">
          {WAVEFORM_SCALES.map((scale, index) => {
            const barStyle: WaveformStyle = {
              '--wave-height': String(scale),
              '--wave-delay': `${index * 65}ms`,
            };
            return <span key={index} className={styles.waveBar} style={barStyle} />;
          })}
        </div>
      </div>

      <div className={styles.quickReplies} role="group" aria-label={QUICK_REPLIES_LABEL}>
        <button
          type="button"
          className={styles.replyButton}
          onClick={() =>
            navigateTo(
              isResumeSection && document.getElementById(QUICK_REPLY_TARGETS.resume)
                ? QUICK_REPLY_TARGETS.resume
                : QUICK_REPLY_TARGETS.projects
            )
          }
        >
          {isResumeSection ? QUICK_REPLY_LABELS.resume : QUICK_REPLY_LABELS.projects}
        </button>
        <button
          type="button"
          className={styles.replyButton}
          onClick={() => navigateTo(QUICK_REPLY_TARGETS.contact)}
        >
          {QUICK_REPLY_LABELS.contact}
        </button>
        <button
          type="button"
          className={`${styles.replyButton} ${styles.nextReply}`}
          onClick={requestNextMessage}
          disabled={isTransmitting || pendingRequests.length > 0}
        >
          {QUICK_REPLY_LABELS.next}
        </button>
      </div>
    </div>
  );
}
