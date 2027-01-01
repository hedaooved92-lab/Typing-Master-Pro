import { describe, it, expect, vi } from 'vitest';
import {
  calculateAccuracy,
  calculateConsistency,
  calculateCpm,
  calculateRawWpm,
  calculateWpm,
  computeTypingMetrics,
  countWords,
  evaluateTyping,
  SessionTimer,
  splitGraphemes,
} from '../src/engine/typingEngine';
import { mapKeyToDevanagari } from '../src/engine/devanagari';
import {
  createMemoryStorageAdapter,
  DB_STORAGE_KEY,
  hydrateSnapshot,
  TypingDatabase,
} from '../src/storage/database';

describe('Typing Engine — WPM, Accuracy, CPM & Consistency', () => {
  it('calculates standard 5-character word WPM accurately', () => {
    // 250 correct chars in 60s -> (250 / 5) / 1 min = 50 WPM
    expect(calculateWpm(250, 60)).toBe(50);
    // 100 correct chars in 30s -> (100 / 5) / 0.5 min = 40 WPM
    expect(calculateWpm(100, 30)).toBe(40);
    // 0 chars or 0 seconds -> 0 WPM (no NaN / Infinity)
    expect(calculateWpm(0, 60)).toBe(0);
    expect(calculateWpm(50, 0)).toBe(0);
    expect(calculateWpm(-5, 30)).toBe(0);
  });

  it('calculates raw WPM and CPM accurately', () => {
    expect(calculateRawWpm(300, 60)).toBe(60);
    expect(calculateCpm(240, 60)).toBe(240);
    expect(calculateCpm(120, 30)).toBe(240);
    expect(calculateCpm(0, 30)).toBe(0);
  });

  it('calculates accuracy with empty input, errors, and clamping', () => {
    expect(calculateAccuracy(0, 0)).toBe(0);
    expect(calculateAccuracy(50, 50)).toBe(100);
    expect(calculateAccuracy(45, 50)).toBe(90);
    expect(calculateAccuracy(2, 3)).toBe(66.7);
    expect(calculateAccuracy(60, 50)).toBe(100);
  });

  it('calculates typing consistency from WPM interval samples', () => {
    expect(calculateConsistency([40, 40, 40, 40])).toBe(100);
    expect(calculateConsistency([40])).toBe(100);
    expect(calculateConsistency([20, 60])).toBe(50);
  });

  it('handles empty input, spaces, punctuation, and extra trailing characters', () => {
    const empty = computeTypingMetrics('Hello, world!', '', 10);
    expect(empty.wpm).toBe(0);
    expect(empty.accuracy).toBe(0);
    expect(empty.totalTypedChars).toBe(0);
    expect(empty.totalTypedWords).toBe(0);

    const evalExtra = evaluateTyping('Hi!', 'Hi!xyz');
    expect(evalExtra.correctChars).toBe(3);
    expect(evalExtra.extraChars).toBe(3);
    expect(evalExtra.incorrectChars).toBe(3);
    expect(evalExtra.totalTypedChars).toBe(6);
    expect(evalExtra.isComplete).toBe(true);
    expect(calculateAccuracy(evalExtra.correctChars, evalExtra.totalTypedChars)).toBe(50);
    expect(countWords('Hello, world! 2026')).toBe(3);
  });
});

describe('Unicode & Devanagari (Hindi / Marathi) Typing Support', () => {
  it('segments and evaluates Hindi Devanagari with matras and conjuncts properly', () => {
    const target = 'हिन्दी टाइपिंग अभ्यास।';
    const graphemes = splitGraphemes(target);
    expect(graphemes.length).toBeGreaterThan(10);

    const exact = evaluateTyping(target, target);
    expect(exact.correctChars).toBe(graphemes.length);
    expect(exact.incorrectChars).toBe(0);
    expect(exact.isComplete).toBe(true);

    const metrics = computeTypingMetrics(target, target, 30);
    expect(metrics.accuracy).toBe(100);
    expect(metrics.wpm).toBeGreaterThan(0);
    expect(metrics.totalTypedWords).toBe(3);
  });

  it('evaluates Marathi Devanagari and detects character mistakes accurately', () => {
    const target = 'मराठी सराव उत्तम आहे.';
    const typed = 'मराठी सराव उततम आहे.';
    const res = evaluateTyping(target, typed);
    expect(res.incorrectChars).toBeGreaterThan(0);
    expect(res.mistakes.length).toBeGreaterThan(0);
  });

  it('maps QWERTY keys to Devanagari characters via InScript helper', () => {
    expect(mapKeyToDevanagari('k')).toBe('क');
    expect(mapKeyToDevanagari('j')).toBe('र');
    expect(mapKeyToDevanagari('e')).toBe('ा');
    expect(mapKeyToDevanagari('Enter')).toBeNull();
  });
});

describe('Timer Functionality & Exam Completion', () => {
  it('tracks elapsed time with pause and resume', () => {
    const timer = new SessionTimer({ mode: 'elapsed' });
    timer.start();
    timer.tick(5000);
    expect(timer.elapsedSeconds).toBe(5);
    expect(timer.formatTime()).toBe('00:05');

    timer.pause();
    timer.tick(10000);
    expect(timer.elapsedSeconds).toBe(5);

    timer.resume();
    timer.tick(65000);
    expect(timer.elapsedSeconds).toBe(70);
    expect(timer.formatTime()).toBe('01:10');
  });

  it('counts down and auto-triggers exam submission callback on expiry', () => {
    const onExpire = vi.fn();
    const examTimer = new SessionTimer({
      mode: 'countdown',
      durationSeconds: 300, // 5-minute exam
      onExpire,
    });
    examTimer.start();
    examTimer.tick(120_000);
    expect(examTimer.remainingSeconds).toBe(180);
    expect(examTimer.formatTime()).toBe('03:00');
    expect(onExpire).not.toHaveBeenCalled();

    examTimer.tick(180_000);
    expect(examTimer.remainingSeconds).toBe(0);
    expect(examTimer.isExpired).toBe(true);
    expect(onExpire).toHaveBeenCalledTimes(1);
  });
});

describe('Database Operations, Profiles, Result Saving & Recovery', () => {
  it('persists profiles, separates history per profile, and computes stats', async () => {
    const adapter = createMemoryStorageAdapter();
    const db = new TypingDatabase(adapter);
    await db.init(false);

    const p1 = db.getActiveProfile();
    await db.saveSession({
      mode: 'practice',
      language: 'english',
      difficulty: 'easy',
      title: 'Morning Focus',
      wpm: 48,
      rawWpm: 50,
      cpm: 240,
      accuracy: 96,
      consistency: 92,
      correctChars: 240,
      incorrectChars: 10,
      extraChars: 0,
      totalTypedChars: 250,
      totalTypedWords: 45,
      elapsedSeconds: 60,
      mistakes: [{ expected: 'e', typed: 'r', count: 2 }],
    });

    const p2 = await db.createProfile('Ananya');
    expect(db.getActiveProfile().id).toBe(p2.id);
    expect(db.getSessionsForProfile(p2.id)).toHaveLength(0);

    await db.saveSession({
      mode: 'exam',
      language: 'hindi',
      difficulty: 'medium',
      title: '5-Min Hindi Exam',
      durationMinutes: 5,
      wpm: 36,
      rawWpm: 38,
      cpm: 180,
      accuracy: 94.5,
      consistency: 89,
      correctChars: 900,
      incorrectChars: 52,
      extraChars: 0,
      totalTypedChars: 952,
      totalTypedWords: 170,
      elapsedSeconds: 300,
      mistakes: [],
      passed: true,
    });

    // Reload from same storage adapter to verify persistence across restarts
    const dbReloaded = new TypingDatabase(adapter);
    await dbReloaded.init(false);
    expect(dbReloaded.getProfiles()).toHaveLength(2);
    expect(dbReloaded.getProfileStats(p1.id).bestWpm).toBe(48);
    expect(dbReloaded.getProfileStats(p2.id).examCount).toBe(1);
    expect(dbReloaded.getProfileStats(p2.id).averageAccuracy).toBe(94.5);

    // Deleting a profile works, but deleting the last profile is blocked
    await dbReloaded.deleteProfile(p2.id);
    expect(dbReloaded.getProfiles()).toHaveLength(1);
    await expect(dbReloaded.deleteProfile(p1.id)).rejects.toThrow();
  });

  it('supports custom passages, JSON backup/restore, and recovers from corrupted data', async () => {
    const adapter = createMemoryStorageAdapter();
    await adapter.save(DB_STORAGE_KEY, { corrupted: true, profiles: 'bad' });

    // Corrupted data safely recovers to default snapshot
    const hydrated = hydrateSnapshot({ corrupted: true, profiles: 'bad' });
    expect(hydrated.profiles).toHaveLength(1);

    const db = new TypingDatabase(adapter);
    await db.init(false);
    const custom = await db.addCustomPassage({
      title: 'Marathi Custom Drill',
      language: 'marathi',
      difficulty: 'medium',
      text: 'मराठी टायपिंगचा नियमित सराव केल्याने अचूकता वाढते.',
    });
    expect(db.getCustomPassages()).toHaveLength(1);

    const backup = db.exportBackupJson();
    await db.deleteCustomPassage(custom.id);
    expect(db.getCustomPassages()).toHaveLength(0);

    await db.importBackupJson(backup);
    expect(db.getCustomPassages()).toHaveLength(1);
    expect(db.getCustomPassages()[0].title).toBe('Marathi Custom Drill');
  });
});
