import type { SessionResult } from '../types';

export const DAILY_PRACTICE_GOAL_SECONDS = 5 * 60;
export const STREAK_MILESTONES = [3, 7, 14, 30, 60, 100] as const;

export interface PracticeDay {
  dateKey: string;
  label: string;
  minutes: number;
  completed: boolean;
  isToday: boolean;
}

export interface PracticeStreakSummary {
  currentStreak: number;
  longestStreak: number;
  todayMinutes: number;
  goalMinutes: number;
  todayCompleted: boolean;
  week: PracticeDay[];
  nextMilestone: number | null;
  achievedMilestones: number[];
}

function localDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function dateFromKey(key: string): Date {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year, month - 1, day, 12, 0, 0, 0);
}

function shiftDate(date: Date, amount: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return next;
}

/** A qualifying day requires five accumulated minutes from real saved sessions.
 * Sessions shorter than one minute or with fewer than 30 correct characters
 * are ignored so opening/instantly finishing a test cannot farm a streak.
 */
export function calculatePracticeStreak(
  sessions: SessionResult[],
  now = new Date(),
): PracticeStreakSummary {
  const secondsByDay = new Map<string, number>();
  for (const session of sessions) {
    if (!Number.isFinite(session.elapsedSeconds) || session.elapsedSeconds < 60) continue;
    if (!Number.isFinite(session.correctChars) || session.correctChars < 30) continue;
    const completedAt = new Date(session.completedAt);
    if (Number.isNaN(completedAt.getTime())) continue;
    const key = localDateKey(completedAt);
    secondsByDay.set(key, (secondsByDay.get(key) ?? 0) + session.elapsedSeconds);
  }

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12);
  const todayKey = localDateKey(today);
  const goalSeconds = DAILY_PRACTICE_GOAL_SECONDS;
  const todaySeconds = secondsByDay.get(todayKey) ?? 0;
  const todayCompleted = todaySeconds >= goalSeconds;

  let currentStreak = 0;
  const firstDay = todayCompleted ? 0 : -1;
  for (let offset = firstDay; ; offset--) {
    const key = localDateKey(shiftDate(today, offset));
    if ((secondsByDay.get(key) ?? 0) < goalSeconds) break;
    currentStreak++;
  }

  const completedKeys = [...secondsByDay.entries()]
    .filter(([, seconds]) => seconds >= goalSeconds)
    .map(([key]) => key)
    .sort();
  let longestStreak = 0;
  let run = 0;
  let previous: Date | null = null;
  for (const key of completedKeys) {
    const date = dateFromKey(key);
    if (previous && localDateKey(shiftDate(previous, 1)) === key) run++;
    else run = 1;
    longestStreak = Math.max(longestStreak, run);
    previous = date;
  }

  const week: PracticeDay[] = Array.from({ length: 7 }, (_, index) => {
    const date = shiftDate(today, index - 6);
    const key = localDateKey(date);
    const seconds = secondsByDay.get(key) ?? 0;
    return {
      dateKey: key,
      label: date.toLocaleDateString('en-IN', { weekday: 'short' }),
      minutes: Math.floor(seconds / 60),
      completed: seconds >= goalSeconds,
      isToday: key === todayKey,
    };
  });

  const achievedMilestones = STREAK_MILESTONES.filter((milestone) => longestStreak >= milestone);
  const nextMilestone = STREAK_MILESTONES.find((milestone) => currentStreak < milestone) ?? null;
  return {
    currentStreak,
    longestStreak,
    todayMinutes: Math.floor(todaySeconds / 60),
    goalMinutes: goalSeconds / 60,
    todayCompleted,
    week,
    nextMilestone,
    achievedMilestones: [...achievedMilestones],
  };
}
