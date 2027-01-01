import type {
  EvaluatedChar,
  MistakeEntry,
  TypingMetrics,
} from '../types';

/**
 * Splits a string into user-perceived Unicode grapheme clusters so
 * English characters, punctuation, spaces, and Devanagari (Hindi / Marathi)
 * consonants + matras + halant conjuncts are handled accurately.
 */
export function splitGraphemes(text: string): string[] {
  if (!text) return [];
  const normalized = text.normalize('NFC');
  const IntlAny = Intl as unknown as {
    Segmenter?: new (
      locale?: string,
      options?: { granularity: 'grapheme' | 'word' | 'sentence' }
    ) => { segment(input: string): Iterable<{ segment: string }> };
  };

  if (typeof IntlAny.Segmenter === 'function') {
    const segmenter = new IntlAny.Segmenter('en', { granularity: 'grapheme' });
    const out: string[] = [];
    for (const seg of segmenter.segment(normalized)) {
      out.push(seg.segment);
    }
    return out;
  }

  // Fallback for environments without Intl.Segmenter: group combining marks & Devanagari matras
  const chars = Array.from(normalized);
  const clusters: string[] = [];
  const combiningRegex = /[\u0300-\u036f\u0900-\u0903\u093a-\u094f\u0951-\u0957\u0962-\u0963\u200d]/;
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (clusters.length > 0 && combiningRegex.test(ch)) {
      clusters[clusters.length - 1] += ch;
      // If Devanagari virama/halant (\u094d) followed by another consonant, join conjunct
      if (ch === '\u094d' && i + 1 < chars.length) {
        clusters[clusters.length - 1] += chars[++i];
      }
    } else {
      clusters.push(ch);
    }
  }
  return clusters;
}

/**
 * Standard 5-character word WPM formula:
 *   WPM = (Correct Characters / 5) / Time in Minutes
 *
 * Returns 0 when elapsedSeconds <= 0 or correctChars <= 0.
 */
export function calculateWpm(correctChars: number, elapsedSeconds: number): number {
  if (!Number.isFinite(correctChars) || !Number.isFinite(elapsedSeconds)) return 0;
  if (correctChars <= 0 || elapsedSeconds <= 0) return 0;
  const minutes = elapsedSeconds / 60;
  const wpm = (correctChars / 5) / minutes;
  return Math.round(wpm * 10) / 10;
}

/**
 * Gross / Raw WPM based on total typed characters:
 *   Raw WPM = (Total Typed Characters / 5) / Time in Minutes
 */
export function calculateRawWpm(totalTypedChars: number, elapsedSeconds: number): number {
  if (!Number.isFinite(totalTypedChars) || !Number.isFinite(elapsedSeconds)) return 0;
  if (totalTypedChars <= 0 || elapsedSeconds <= 0) return 0;
  const minutes = elapsedSeconds / 60;
  const wpm = (totalTypedChars / 5) / minutes;
  return Math.round(wpm * 10) / 10;
}

/**
 * Characters Per Minute (CPM) based on correct characters:
 *   CPM = Correct Characters / Time in Minutes
 */
export function calculateCpm(correctChars: number, elapsedSeconds: number): number {
  if (!Number.isFinite(correctChars) || !Number.isFinite(elapsedSeconds)) return 0;
  if (correctChars <= 0 || elapsedSeconds <= 0) return 0;
  const minutes = elapsedSeconds / 60;
  return Math.round(correctChars / minutes);
}

/**
 * Accuracy percentage:
 *   Accuracy = (Correct Characters / Total Typed Characters) * 100
 *
 * Returns 0 when totalTypedChars <= 0. Clamped to [0, 100].
 */
export function calculateAccuracy(correctChars: number, totalTypedChars: number): number {
  if (!Number.isFinite(correctChars) || !Number.isFinite(totalTypedChars)) return 0;
  if (totalTypedChars <= 0) return 0;
  const clampedCorrect = Math.max(0, Math.min(correctChars, totalTypedChars));
  const pct = (clampedCorrect / totalTypedChars) * 100;
  return Math.round(pct * 10) / 10;
}

/**
 * Typing consistency (0-100%) derived from periodic WPM samples using
 * coefficient of variation: max(0, round(100 * (1 - stdDev / mean))).
 */
export function calculateConsistency(wpmSamples: number[]): number {
  const valid = wpmSamples.filter((v) => Number.isFinite(v) && v >= 0);
  if (valid.length < 2) return 100;
  const mean = valid.reduce((sum, v) => sum + v, 0) / valid.length;
  if (mean <= 0) return 0;
  const variance =
    valid.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) / valid.length;
  const stdDev = Math.sqrt(variance);
  const score = Math.max(0, Math.min(100, (1 - stdDev / mean) * 100));
  return Math.round(score * 10) / 10;
}

/**
 * Counts words typed by splitting on Unicode whitespace.
 */
export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export interface EvaluationResult {
  chars: EvaluatedChar[];
  correctChars: number;
  incorrectChars: number;
  extraChars: number;
  totalTypedChars: number;
  totalTargetChars: number;
  mistakes: MistakeEntry[];
  isComplete: boolean;
}

/**
 * Evaluates typed text against target text at Unicode grapheme granularity.
 * Handles empty input, extra trailing characters, spaces, punctuation,
 * and Devanagari / Unicode clusters.
 */
export function evaluateTyping(targetText: string, typedText: string): EvaluationResult {
  const targetUnits = splitGraphemes(targetText);
  const typedUnits = splitGraphemes(typedText);

  const chars: EvaluatedChar[] = [];
  let correctChars = 0;
  let incorrectChars = 0;
  let extraChars = 0;

  const mistakeMap = new Map<string, MistakeEntry>();

  const recordMistake = (expected: string, typed: string): void => {
    const key = `${expected}\u0000${typed}`;
    const existing = mistakeMap.get(key);
    if (existing) {
      existing.count += 1;
    } else {
      mistakeMap.set(key, { expected, typed, count: 1 });
    }
  };

  for (let i = 0; i < targetUnits.length; i++) {
    const expected = targetUnits[i];
    if (i < typedUnits.length) {
      const typed = typedUnits[i];
      if (typed === expected) {
        correctChars += 1;
        chars.push({ expected, typed, status: 'correct', index: i });
      } else {
        incorrectChars += 1;
        recordMistake(expected, typed);
        chars.push({ expected, typed, status: 'incorrect', index: i });
      }
    } else {
      chars.push({ expected, typed: '', status: 'pending', index: i });
    }
  }

  // Handle extra characters typed beyond target length
  if (typedUnits.length > targetUnits.length) {
    for (let i = targetUnits.length; i < typedUnits.length; i++) {
      const typed = typedUnits[i];
      extraChars += 1;
      incorrectChars += 1;
      recordMistake('[end]', typed);
      chars.push({ expected: '', typed, status: 'extra', index: i });
    }
  }

  const mistakes = Array.from(mistakeMap.values()).sort((a, b) => b.count - a.count);
  const isComplete = targetUnits.length > 0 && typedUnits.length >= targetUnits.length;

  return {
    chars,
    correctChars,
    incorrectChars,
    extraChars,
    totalTypedChars: typedUnits.length,
    totalTargetChars: targetUnits.length,
    mistakes,
    isComplete,
  };
}

/**
 * Computes full TypingMetrics snapshot from target, typed input, elapsed seconds,
 * and optional WPM interval samples.
 */
export function computeTypingMetrics(
  targetText: string,
  typedText: string,
  elapsedSeconds: number,
  wpmSamples: number[] = []
): TypingMetrics {
  const evalResult = evaluateTyping(targetText, typedText);
  const safeElapsed = Math.max(0, Number.isFinite(elapsedSeconds) ? elapsedSeconds : 0);
  const wpm = calculateWpm(evalResult.correctChars, safeElapsed);
  const rawWpm = calculateRawWpm(evalResult.totalTypedChars, safeElapsed);
  const cpm = calculateCpm(evalResult.correctChars, safeElapsed);
  const accuracy = calculateAccuracy(evalResult.correctChars, evalResult.totalTypedChars);
  const consistency = calculateConsistency(wpmSamples);
  const progressPercent =
    evalResult.totalTargetChars > 0
      ? Math.min(100, Math.round((evalResult.totalTypedChars / evalResult.totalTargetChars) * 100))
      : 0;

  return {
    wpm,
    rawWpm,
    cpm,
    accuracy,
    correctChars: evalResult.correctChars,
    incorrectChars: evalResult.incorrectChars,
    extraChars: evalResult.extraChars,
    totalTypedChars: evalResult.totalTypedChars,
    totalTargetChars: evalResult.totalTargetChars,
    totalTypedWords: countWords(typedText),
    consistency,
    elapsedSeconds: Math.round(safeElapsed * 10) / 10,
    progressPercent,
  };
}

/**
 * Deterministic timer supporting both elapsed (practice/lesson) and
 * countdown (exam) modes with pause, resume, and expiry callback.
 */
export class SessionTimer {
  private mode: 'elapsed' | 'countdown';
  private durationMs: number;
  private elapsedMs = 0;
  private running = false;
  private paused = false;
  private expired = false;
  private onExpire?: () => void;

  constructor(options: {
    mode: 'elapsed' | 'countdown';
    durationSeconds?: number;
    onExpire?: () => void;
  }) {
    this.mode = options.mode;
    this.durationMs = Math.max(0, (options.durationSeconds ?? 0) * 1000);
    this.onExpire = options.onExpire;
  }

  start(): void {
    if (this.expired) return;
    this.running = true;
    this.paused = false;
  }

  pause(): void {
    if (!this.running) return;
    this.paused = true;
  }

  resume(): void {
    if (!this.running || this.expired) return;
    this.paused = false;
  }

  stop(): void {
    this.running = false;
    this.paused = false;
  }

  reset(newDurationSeconds?: number): void {
    if (typeof newDurationSeconds === 'number') {
      this.durationMs = Math.max(0, newDurationSeconds * 1000);
    }
    this.elapsedMs = 0;
    this.running = false;
    this.paused = false;
    this.expired = false;
  }

  tick(deltaMs: number): void {
    if (!this.running || this.paused || this.expired) return;
    if (!Number.isFinite(deltaMs) || deltaMs <= 0) return;

    this.elapsedMs += deltaMs;

    if (this.mode === 'countdown' && this.durationMs > 0 && this.elapsedMs >= this.durationMs) {
      this.elapsedMs = this.durationMs;
      this.expired = true;
      this.running = false;
      this.onExpire?.();
    }
  }

  get isRunning(): boolean {
    return this.running && !this.paused;
  }

  get isPaused(): boolean {
    return this.paused;
  }

  get isExpired(): boolean {
    return this.expired;
  }

  get elapsedSeconds(): number {
    return this.elapsedMs / 1000;
  }

  get remainingSeconds(): number {
    if (this.mode !== 'countdown') return 0;
    return Math.max(0, (this.durationMs - this.elapsedMs) / 1000);
  }

  formatTime(): string {
    const secs =
      this.mode === 'countdown'
        ? Math.ceil(this.remainingSeconds)
        : Math.floor(this.elapsedSeconds);
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }
}
