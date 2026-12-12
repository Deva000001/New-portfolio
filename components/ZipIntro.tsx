'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './ZipIntro.module.css';

const SESSION_KEY = 'dev-zip-intro-seen';

const PAUSE_DURATION_MS = 300;
const DRIVE_DURATION_MS = 2500;
const TOTAL_DURATION_MS = PAUSE_DURATION_MS + DRIVE_DURATION_MS;
const SKIP_FADE_DURATION_MS = 200;
const ENABLE_SOUND = true;
const SOUND_VOLUME = 0.06;
const FREQ_START = 70;
const FREQ_END = 900;
const SOUND_FADE_OUT_MS = 200;
const SOUND_END_FADE_OUT_MS = 100;
const SOUND_ATTACK_MS = 60;
const MILLISECONDS_PER_SECOND = 1000;
const SOUND_AUTOMATION_SECONDS = 0.035;
const SOUND_SECONDARY_GAIN = 0.12;
const SOUND_DETUNE_CENTS = 7;
const FILTER_START_HZ = 420;
const FILTER_END_HZ = 1800;
const FILTER_RESONANCE = 0.7;
const ALPHA_MIN = (10 * Math.PI) / 180;
const ALPHA_MAX = (100 * Math.PI) / 180;
const MARGIN = 120;
const START_OUTSIDE_PX = 36;
const CAR_AHEAD_DISTANCE_PX = 24;
const PANEL_RETREAT_DISTANCE_PX = 400;
const TOOTH_SPACING = 18;
const TOOTH_H = 8;
const EDGE_TOLERANCE_PX = 0.5;
const CAR_WOBBLE_AMPLITUDE_PX = 1.5;
const CAR_WOBBLE_PERIOD_MS = 700;
const CAR_WOBBLE_ANGULAR_FACTOR = 2 * Math.PI;
const CAR_WIDTH_DESKTOP_PX = 38;
const CAR_HEIGHT_DESKTOP_PX = 70;
const CAR_WIDTH_MOBILE_PX = 30;
const CAR_HEIGHT_MOBILE_PX = 54;
const CAR_NOSE_ANGLE_OFFSET = Math.PI / 2;
const ZIP_DIRECTION: 'top-right-to-bottom-left' | 'bottom-left-to-top-right' =
  'top-right-to-bottom-left';

const PANEL_COLOR = '#E9E3D6';
const TOOTH_COLOR = '#CFC6B2';
const CAR_ORANGE = '#FF4D00';
const CAR_BLACK = '#151515';
const CAR_HELMET = '#F5F0E7';

type Point = { x: number; y: number };
type Polygon = Point[];
type EngineSound = {
  context: AudioContext;
  oscillators: [OscillatorNode, OscillatorNode];
  secondaryGain: GainNode;
  filter: BiquadFilterNode;
  outputGain: GainNode;
  stopping: boolean;
  closed: boolean;
  endedOscillators: number;
  startedAt: number;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function easeDriveProgress(progress: number) {
  return progress * progress * (1.6 - 0.6 * progress);
}

function dot(a: Point, b: Point) {
  return a.x * b.x + a.y * b.y;
}

function cross(a: Point, b: Point) {
  return a.x * b.y - a.y * b.x;
}

function subtract(a: Point, b: Point): Point {
  return { x: a.x - b.x, y: a.y - b.y };
}

function add(a: Point, b: Point): Point {
  return { x: a.x + b.x, y: a.y + b.y };
}

function scale(point: Point, amount: number): Point {
  return { x: point.x * amount, y: point.y * amount };
}

function rotate(point: Point, angle: number): Point {
  const cosine = Math.cos(angle);
  const sine = Math.sin(angle);
  return {
    x: point.x * cosine - point.y * sine,
    y: point.x * sine + point.y * cosine,
  };
}

function clipPolygon(
  polygon: Polygon,
  signedDistance: (point: Point) => number,
  keepSign: 1 | -1
): Polygon {
  if (polygon.length === 0) return [];

  const clipped: Polygon = [];
  let previous = polygon[polygon.length - 1];
  if (!previous) return [];
  let previousDistance = signedDistance(previous) * keepSign;

  for (let index = 0; index < polygon.length; index += 1) {
    const current = polygon[index];
    if (!current) continue;
    const currentDistance = signedDistance(current) * keepSign;
    const previousInside = previousDistance >= 0;
    const currentInside = currentDistance >= 0;

    if (previousInside !== currentInside) {
      const ratio = previousDistance / (previousDistance - currentDistance);
      clipped.push({
        x: previous.x + (current.x - previous.x) * ratio,
        y: previous.y + (current.y - previous.y) * ratio,
      });
    }

    if (currentInside) clipped.push(current);
    previous = current;
    previousDistance = currentDistance;
  }

  return clipped;
}

function polygonArea(polygon: Polygon) {
  let area = 0;
  for (let index = 0; index < polygon.length; index += 1) {
    const current = polygon[index];
    const next = polygon[(index + 1) % polygon.length];
    if (!current || !next) continue;
    area += current.x * next.y - next.x * current.y;
  }
  return Math.abs(area) / 2;
}

function transformedPolygon(polygon: Polygon, origin: Point, amount: number): Polygon {
  return polygon.map((point) => add(origin, scale(subtract(point, origin), amount)));
}

function fillPolygon(context: CanvasRenderingContext2D, polygon: Polygon, color: string) {
  if (polygon.length < 3 || polygonArea(polygon) < 0.5) return;
  const first = polygon[0];
  if (!first) return;
  context.beginPath();
  context.moveTo(first.x, first.y);
  for (let index = 1; index < polygon.length; index += 1) {
    const point = polygon[index];
    if (point) context.lineTo(point.x, point.y);
  }
  context.closePath();
  context.fillStyle = color;
  context.fill();
}

function lineSegmentOnEdge(
  polygon: Polygon,
  origin: Point,
  direction: Point
): [Point, Point] | null {
  const points: Point[] = [];

  for (const point of polygon) {
    if (Math.abs(cross(direction, subtract(point, origin))) > EDGE_TOLERANCE_PX) {
      continue;
    }
    if (points.every((existing) => Math.hypot(existing.x - point.x, existing.y - point.y) > 0.1)) {
      points.push(point);
    }
  }

  if (points.length < 2) return null;
  points.sort((a, b) => dot(subtract(a, origin), direction) - dot(subtract(b, origin), direction));
  const first = points[0];
  const last = points[points.length - 1];
  return first && last ? [first, last] : null;
}

function drawOrientedTooth(
  context: CanvasRenderingContext2D,
  center: Point,
  tangent: Point,
  normal: Point,
  length: number,
  width: number
) {
  const along = scale(tangent, length / 2);
  const across = scale(normal, width / 2);
  const corners = [
    add(add(center, along), across),
    add(subtract(center, along), across),
    subtract(subtract(center, along), across),
    add(subtract(center, across), along),
  ];
  const first = corners[0];
  if (!first) return;
  context.beginPath();
  context.moveTo(first.x, first.y);
  for (let index = 1; index < corners.length; index += 1) {
    const point = corners[index];
    if (point) context.lineTo(point.x, point.y);
  }
  context.closePath();
  context.fillStyle = TOOTH_COLOR;
  context.fill();
}

function drawSeamTeeth(
  context: CanvasRenderingContext2D,
  start: Point,
  direction: Point,
  normal: Point,
  startDistance: number,
  seamLength: number
) {
  const firstDistance = Math.max(0, startDistance);
  const alignedDistance = Math.ceil(firstDistance / TOOTH_SPACING) * TOOTH_SPACING;

  for (let distance = alignedDistance; distance < seamLength; distance += TOOTH_SPACING) {
    const toothPoint = add(start, scale(direction, distance));
    const side = Math.floor(distance / TOOTH_SPACING) % 2 === 0 ? 1 : -1;
    const center = add(toothPoint, scale(normal, side * TOOTH_H * 0.25));
    drawOrientedTooth(context, center, direction, normal, TOOTH_H, TOOTH_H / 2);
  }
}

function drawPanelEdgeTeeth(
  context: CanvasRenderingContext2D,
  polygon: Polygon,
  origin: Point,
  direction: Point
) {
  const segment = lineSegmentOnEdge(polygon, origin, direction);
  if (!segment) return;

  let [start, end] = segment;
  if (
    Math.hypot(start.x - origin.x, start.y - origin.y) >
    Math.hypot(end.x - origin.x, end.y - origin.y)
  ) {
    [start, end] = [end, start];
  }

  const vector = subtract(end, start);
  const length = Math.hypot(vector.x, vector.y);
  if (length < TOOTH_H) return;

  const tangent = scale(vector, 1 / length);
  let inward = { x: -tangent.y, y: tangent.x };
  const centroid = polygon.reduce((sum, point) => add(sum, scale(point, 1 / polygon.length)), {
    x: 0,
    y: 0,
  });
  const midpoint = add(start, scale(vector, 0.5));
  if (dot(subtract(centroid, midpoint), inward) < 0) {
    inward = scale(inward, -1);
  }

  for (
    let distance = TOOTH_SPACING / 2;
    distance + TOOTH_H / 2 < length;
    distance += TOOTH_SPACING
  ) {
    const edgePoint = add(start, scale(tangent, distance));
    const center = add(edgePoint, scale(inward, TOOTH_H / 4));
    drawOrientedTooth(context, center, tangent, inward, TOOTH_H, TOOTH_H / 2);
  }
}

function drawSlider(context: CanvasRenderingContext2D, point: Point, angle: number) {
  context.save();
  context.translate(point.x, point.y);
  context.rotate(angle);
  context.fillStyle = CAR_BLACK;
  context.fillRect(-4, -5, 8, 10);
  context.fillRect(-1.5, -16, 3, 12);
  context.restore();
}

function drawCar(
  context: CanvasRenderingContext2D,
  point: Point,
  angle: number,
  width: number,
  height: number
) {
  context.save();
  context.translate(point.x, point.y);
  context.rotate(angle);
  context.scale(width / 48, height / 100);
  context.translate(-24, -50);

  context.fillStyle = CAR_BLACK;
  context.fillRect(3, 7, 42, 6);
  context.fillRect(1, 13, 7, 17);
  context.fillRect(40, 13, 7, 17);
  context.fillRect(3, 76, 8, 17);
  context.fillRect(37, 76, 8, 17);
  context.fillRect(0, 91, 48, 6);
  context.fillRect(8, 72, 32, 4);

  context.fillStyle = CAR_ORANGE;
  context.beginPath();
  context.moveTo(20, 11);
  context.lineTo(28, 11);
  context.lineTo(33, 35);
  context.lineTo(35, 66);
  context.lineTo(30, 86);
  context.lineTo(18, 86);
  context.lineTo(13, 66);
  context.lineTo(15, 35);
  context.closePath();
  context.fill();

  context.fillStyle = CAR_BLACK;
  context.beginPath();
  context.moveTo(18, 39);
  context.quadraticCurveTo(24, 33, 30, 39);
  context.lineTo(31, 57);
  context.quadraticCurveTo(24, 62, 17, 57);
  context.closePath();
  context.fill();

  context.strokeStyle = CAR_BLACK;
  context.lineWidth = 3;
  context.beginPath();
  context.moveTo(16, 36);
  context.quadraticCurveTo(24, 28, 32, 36);
  context.lineTo(35, 59);
  context.quadraticCurveTo(24, 67, 13, 59);
  context.closePath();
  context.stroke();

  context.fillStyle = CAR_HELMET;
  context.beginPath();
  context.ellipse(24, 46, 4, 5, 0, 0, CAR_WOBBLE_ANGULAR_FACTOR);
  context.fill();
  context.fillStyle = CAR_BLACK;
  context.fillRect(21, 44, 6, 2);

  context.restore();
}

function drawZipFrame(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  progress: number,
  elapsed: number
) {
  context.clearRect(0, 0, width, height);

  const topRight = { x: width, y: 0 };
  const bottomLeft = { x: 0, y: height };
  const start = ZIP_DIRECTION === 'top-right-to-bottom-left' ? topRight : bottomLeft;
  const end = ZIP_DIRECTION === 'top-right-to-bottom-left' ? bottomLeft : topRight;
  const seam = subtract(end, start);
  const seamLength = Math.hypot(seam.x, seam.y);
  const direction = scale(seam, 1 / seamLength);
  const candidateNormal = { x: direction.y, y: -direction.x };
  const towardUpperLeft = { x: -width / 2, y: -height / 2 };
  const normal =
    dot(candidateNormal, towardUpperLeft) < 0 ? scale(candidateNormal, -1) : candidateNormal;
  const backward = scale(direction, -1);
  const turnSign = Math.sign(cross(backward, normal)) || 1;
  const easedProgress = easeDriveProgress(progress);
  const travelDistance = seamLength + MARGIN;
  const sliderDistance = easedProgress * travelDistance - START_OUTSIDE_PX;
  const slider = add(start, scale(direction, sliderDistance));
  const alpha = ALPHA_MIN + (ALPHA_MAX - ALPHA_MIN) * easedProgress;
  const upperEdge = rotate(backward, turnSign * alpha);
  const lowerEdge = rotate(backward, -turnSign * alpha);
  const upperLeftTriangle: Polygon = [{ x: 0, y: 0 }, topRight, bottomLeft];
  const lowerRightTriangle: Polygon = [topRight, { x: width, y: height }, bottomLeft];
  const signedProgressDistance = (point: Point) =>
    dot(subtract(point, start), direction) - sliderDistance;
  const frontUpper = clipPolygon(upperLeftTriangle, signedProgressDistance, 1);
  const frontLower = clipPolygon(lowerRightTriangle, signedProgressDistance, 1);
  let backUpper = clipPolygon(upperLeftTriangle, signedProgressDistance, -1);
  let backLower = clipPolygon(lowerRightTriangle, signedProgressDistance, -1);
  const endSide = (edge: Point, point: Point) => cross(edge, subtract(point, slider));
  const upperKeepSign = (Math.sign(endSide(upperEdge, end)) || 1) as 1 | -1;
  const lowerKeepSign = (Math.sign(endSide(lowerEdge, end)) || 1) as 1 | -1;
  backUpper = clipPolygon(backUpper, (point) => endSide(upperEdge, point), upperKeepSign);
  backLower = clipPolygon(backLower, (point) => endSide(lowerEdge, point), lowerKeepSign);

  const retreat = clamp((seamLength - sliderDistance) / PANEL_RETREAT_DISTANCE_PX, 0, 1);
  const retreatUpper = transformedPolygon(backUpper, slider, retreat);
  const retreatLower = transformedPolygon(backLower, slider, retreat);

  fillPolygon(context, frontUpper, PANEL_COLOR);
  fillPolygon(context, frontLower, PANEL_COLOR);
  fillPolygon(context, retreatUpper, PANEL_COLOR);
  fillPolygon(context, retreatLower, PANEL_COLOR);

  drawSeamTeeth(context, start, direction, normal, sliderDistance, seamLength);
  drawPanelEdgeTeeth(context, retreatUpper, slider, upperEdge);
  drawPanelEdgeTeeth(context, retreatLower, slider, lowerEdge);

  const carAngle = Math.atan2(direction.y, direction.x) + CAR_NOSE_ANGLE_OFFSET;
  const wobble =
    Math.sin((elapsed / CAR_WOBBLE_PERIOD_MS) * CAR_WOBBLE_ANGULAR_FACTOR) *
    CAR_WOBBLE_AMPLITUDE_PX;
  const carPoint = add(add(slider, scale(direction, CAR_AHEAD_DISTANCE_PX)), scale(normal, wobble));
  drawSlider(context, slider, carAngle);
  const isMobile = width < 600;
  drawCar(
    context,
    carPoint,
    carAngle,
    isMobile ? CAR_WIDTH_MOBILE_PX : CAR_WIDTH_DESKTOP_PX,
    isMobile ? CAR_HEIGHT_MOBILE_PX : CAR_HEIGHT_DESKTOP_PX
  );
}

export function ZipIntro() {
  const [mounted, setMounted] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const html = document.documentElement;
    if (!root || !canvas || html.dataset.zipIntro !== 'play') return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      html.dataset.zipIntro = 'skip';
      return;
    }

    try {
      if (window.sessionStorage.getItem(SESSION_KEY)) {
        html.dataset.zipIntro = 'skip';
        return;
      }
    } catch (error) {
      console.error('Unable to access session storage for the intro.', error);
    }

    const context = canvas.getContext('2d');
    if (!context) {
      console.error('Unable to create the ZipIntro canvas context.');
      html.dataset.zipIntro = 'skip';
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let frameId = 0;
    let skipTimer = 0;
    let startTime = 0;
    let sessionMarked = false;
    let disposed = false;
    let fading = false;
    let soundAttempted = false;
    let preserveSoundFade = false;
    let audioGestureListenersAttached = false;
    let sound: EngineSound | null = null;

    const removeAudioGestureListeners = () => {
      if (!audioGestureListenersAttached) return;
      window.removeEventListener('pointerdown', handleAudioGesture);
      window.removeEventListener('keydown', handleAudioGesture);
      audioGestureListenersAttached = false;
    };

    const closeSoundContext = () => {
      if (!sound || sound.closed) return;
      const engine = sound;
      engine.closed = true;
      engine.stopping = true;
      preserveSoundFade = false;
      removeAudioGestureListeners();
      engine.context.onstatechange = null;
      engine.oscillators.forEach((oscillator) => {
        oscillator.onended = null;
        oscillator.disconnect();
      });
      engine.secondaryGain.disconnect();
      engine.filter.disconnect();
      engine.outputGain.disconnect();
      if (engine.context.state !== 'closed') {
        void engine.context.close().catch(() => {});
      }
    };

    const handleAudioGesture = () => {
      if (!sound || sound.closed || sound.stopping) {
        removeAudioGestureListeners();
        return;
      }
      if (sound.context.state === 'running') {
        removeAudioGestureListeners();
        return;
      }
      if (sound.context.state !== 'suspended') return;

      void sound.context
        .resume()
        .then(() => {
          if (sound?.context.state === 'running') removeAudioGestureListeners();
        })
        .catch(() => {
          // Autoplay restrictions can keep audio silent until a user gesture.
        });
    };

    const startSound = () => {
      if (!ENABLE_SOUND || soundAttempted) return;
      soundAttempted = true;
      if (typeof window.AudioContext === 'undefined') return;

      const audioContext = new window.AudioContext();
      const primaryOscillator = audioContext.createOscillator();
      const secondaryOscillator = audioContext.createOscillator();
      const secondaryGain = audioContext.createGain();
      const filter = audioContext.createBiquadFilter();
      const outputGain = audioContext.createGain();
      const startedAt = audioContext.currentTime;

      primaryOscillator.type = 'sawtooth';
      secondaryOscillator.type = 'square';
      primaryOscillator.frequency.setValueAtTime(FREQ_START, startedAt);
      secondaryOscillator.frequency.setValueAtTime(FREQ_START, startedAt);
      secondaryOscillator.detune.setValueAtTime(SOUND_DETUNE_CENTS, startedAt);
      secondaryGain.gain.setValueAtTime(SOUND_SECONDARY_GAIN, startedAt);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(FILTER_START_HZ, startedAt);
      filter.Q.setValueAtTime(FILTER_RESONANCE, startedAt);
      outputGain.gain.setValueAtTime(0, startedAt);
      outputGain.gain.linearRampToValueAtTime(
        SOUND_VOLUME,
        startedAt + SOUND_ATTACK_MS / MILLISECONDS_PER_SECOND
      );

      primaryOscillator.connect(filter);
      secondaryOscillator.connect(secondaryGain);
      secondaryGain.connect(filter);
      filter.connect(outputGain);
      outputGain.connect(audioContext.destination);

      sound = {
        context: audioContext,
        oscillators: [primaryOscillator, secondaryOscillator],
        secondaryGain,
        filter,
        outputGain,
        stopping: false,
        closed: false,
        endedOscillators: 0,
        startedAt,
      };

      const engine = sound;
      const handleOscillatorEnded = () => {
        engine.endedOscillators += 1;
        if (engine.endedOscillators === engine.oscillators.length) closeSoundContext();
      };
      engine.oscillators.forEach((oscillator) => {
        oscillator.onended = handleOscillatorEnded;
      });
      audioContext.onstatechange = () => {
        if (engine.stopping && audioContext.state !== 'running') closeSoundContext();
      };
      engine.oscillators.forEach((oscillator) => oscillator.start());

      if (audioContext.state === 'suspended') {
        window.addEventListener('pointerdown', handleAudioGesture);
        window.addEventListener('keydown', handleAudioGesture);
        audioGestureListenersAttached = true;
      }
    };

    const updateSound = (progress: number) => {
      if (!sound || sound.closed || sound.stopping) return;
      const time = sound.context.currentTime;
      const frequency = FREQ_START + (FREQ_END - FREQ_START) * progress;
      const filterFrequency = FILTER_START_HZ + (FILTER_END_HZ - FILTER_START_HZ) * progress;
      sound.oscillators.forEach((oscillator) => {
        oscillator.frequency.setTargetAtTime(frequency, time, SOUND_AUTOMATION_SECONDS);
      });
      sound.filter.frequency.setTargetAtTime(
        filterFrequency,
        time,
        SOUND_AUTOMATION_SECONDS
      );
    };

    const stopSound = (fadeDurationMs: number) => {
      if (!sound || sound.closed || sound.stopping) return;
      const engine = sound;
      engine.stopping = true;
      removeAudioGestureListeners();

      if (engine.context.state !== 'running') {
        closeSoundContext();
        return;
      }

      const now = engine.context.currentTime;
      const attackProgress = clamp(
        (now - engine.startedAt) / (SOUND_ATTACK_MS / MILLISECONDS_PER_SECOND),
        0,
        1
      );
      const fadeEnd = now + fadeDurationMs / MILLISECONDS_PER_SECOND;
      engine.outputGain.gain.cancelScheduledValues(now);
      engine.outputGain.gain.setValueAtTime(SOUND_VOLUME * attackProgress, now);
      engine.outputGain.gain.linearRampToValueAtTime(0, fadeEnd);
      engine.oscillators.forEach((oscillator) => oscillator.stop(fadeEnd));
      preserveSoundFade = true;
    };

    const resizeCanvas = () => {
      const bounds = canvas.getBoundingClientRect();
      const pixelRatio = window.devicePixelRatio || 1;
      canvas.width = Math.round(bounds.width * pixelRatio);
      canvas.height = Math.round(bounds.height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const removeIntro = () => {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(skipTimer);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('keydown', handleKeyDown);
      root.removeEventListener('pointerdown', handlePointerDown);
      removeAudioGestureListeners();
      document.body.style.overflow = originalOverflow;
      html.dataset.zipIntro = 'skip';
      setMounted(false);
    };

    const skipIntro = () => {
      if (disposed || fading) return;
      fading = true;
      stopSound(SOUND_FADE_OUT_MS);
      cancelAnimationFrame(frameId);
      root.style.transition = `opacity ${SKIP_FADE_DURATION_MS}ms ease-out`;
      root.style.opacity = '0';
      skipTimer = window.setTimeout(removeIntro, SKIP_FADE_DURATION_MS);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        skipIntro();
      }
    };

    const handlePointerDown = () => skipIntro();

    const renderFrame = (timestamp: number) => {
      if (disposed || fading) return;
      if (startTime === 0) startTime = timestamp;
      if (!sessionMarked) {
        try {
          window.sessionStorage.setItem(SESSION_KEY, '1');
        } catch (error) {
          console.error('Unable to save the intro session flag.', error);
        }
        sessionMarked = true;
      }
      const elapsed = timestamp - startTime;
      const timedProgress = clamp((elapsed - PAUSE_DURATION_MS) / DRIVE_DURATION_MS, 0, 1);
      const easedProgress = easeDriveProgress(timedProgress);
      startSound();
      updateSound(easedProgress);
      const bounds = canvas.getBoundingClientRect();
      drawZipFrame(context, bounds.width, bounds.height, timedProgress, elapsed);
      root.style.backgroundColor = 'transparent';

      if (elapsed >= TOTAL_DURATION_MS) {
        stopSound(SOUND_END_FADE_OUT_MS);
        removeIntro();
        return;
      }

      frameId = requestAnimationFrame(renderFrame);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('keydown', handleKeyDown);
    root.addEventListener('pointerdown', handlePointerDown);
    frameId = requestAnimationFrame(renderFrame);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(skipTimer);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('keydown', handleKeyDown);
      root.removeEventListener('pointerdown', handlePointerDown);
      removeAudioGestureListeners();
      if (!preserveSoundFade) closeSoundContext();
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  if (!mounted) return null;

  return (
    <div ref={rootRef} className={styles.root} aria-hidden="true">
      <canvas ref={canvasRef} className={styles.canvas} />
      <span className={styles.skip}>SKIP</span>
    </div>
  );
}
