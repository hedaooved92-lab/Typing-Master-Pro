import { describe, expect, it } from 'vitest';
import { calculatePracticeStreak } from '../src/engine/streak';
import type { SessionResult } from '../src/types';

function session(date: Date, elapsedSeconds = 300, correctChars = 150): SessionResult {
  return {
    id: `session-${date.toISOString()}`,
    profileId: 'profile_default',
    mode: 'practice',
    language: 'english',
    difficulty: 'easy',
    title: 'Test practice',
    wpm: 30,
    rawWpm: 30,
    cpm: 150,
    accuracy: 98,
    consistency: 90,
    correctChars,
    incorrectChars: 2,
    extraChars: 0,
    totalTypedChars: correctChars + 2,
    totalTypedWords: Math.floor(correctChars / 5),
    elapsedSeconds,
    mistakes: [],
    completedAt: date.toISOString(),
  };
}

describe('Daily practice streak', () => {
  it('does not count an app visit or a short session as a practice day', () => {
    const now = new Date(2026, 11, 31, 12);
    const result = calculatePracticeStreak([session(now, 45, 20)], now);
    expect(result.currentStreak).toBe(0);
    expect(result.todayCompleted).toBe(false);
  });

  it('adds separate qualifying sessions toward the five-minute daily goal', () => {
    const now = new Date(2026, 11, 31, 12);
    const result = calculatePracticeStreak([
      session(new Date(2026, 11, 31, 10), 180, 90),
      session(new Date(2026, 11, 31, 11), 120, 60),
    ], now);
    expect(result.todayCompleted).toBe(true);
    expect(result.todayMinutes).toBe(5);
    expect(result.currentStreak).toBe(1);
  });

  it('continues a streak from yesterday when today is not complete yet', () => {
    const now = new Date(2026, 11, 31, 12);
    const result = calculatePracticeStreak([
      session(new Date(2026, 11, 30, 11), 300, 150),
      session(new Date(2026, 11, 29, 11), 300, 150),
    ], now);
    expect(result.currentStreak).toBe(2);
    expect(result.todayCompleted).toBe(false);
  });

  it('calculates the longest historical run and milestone progress', () => {
    const now = new Date(2026, 11, 31, 12);
    const days = [25, 26, 27, 28, 29, 30].map((day) => session(new Date(2026, 11, day, 11)));
    const result = calculatePracticeStreak(days, now);
    expect(result.longestStreak).toBe(6);
    expect(result.nextMilestone).toBe(7);
    expect(result.week.filter((day) => day.completed)).toHaveLength(6);
  });
});
