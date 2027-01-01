export type Language = 'english' | 'hindi' | 'marathi';
export type Difficulty = 'easy' | 'medium' | 'difficult';
export type PracticeLevel = 'beginner' | 'intermediate' | 'advanced';
export type SessionMode = 'practice' | 'exam' | 'lesson';
export type NavView =
  | 'dashboard'
  | 'practice'
  | 'exam'
  | 'lessons'
  | 'library'
  | 'history'
  | 'profiles'
  | 'settings';

export type ThemeMode = 'light' | 'dark';

export interface Passage {
  id: string;
  title: string;
  language: Language;
  difficulty: Difficulty;
  level: PracticeLevel;
  category: string;
  text: string;
  isCustom?: boolean;
  createdAt?: string;
}

export interface Lesson {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  language: Language;
  difficulty: Difficulty;
  category: string;
  targetWpm: number;
  targetAccuracy: number;
  fingerTip: string;
  focusKeys: string[];
  text: string;
}

export type CharStatus = 'pending' | 'correct' | 'incorrect' | 'extra';

export interface EvaluatedChar {
  expected: string;
  typed: string;
  status: CharStatus;
  index: number;
}

export interface MistakeEntry {
  expected: string;
  typed: string;
  count: number;
}

export interface TypingMetrics {
  wpm: number;
  rawWpm: number;
  cpm: number;
  accuracy: number;
  correctChars: number;
  incorrectChars: number;
  extraChars: number;
  totalTypedChars: number;
  totalTargetChars: number;
  totalTypedWords: number;
  consistency: number;
  elapsedSeconds: number;
  progressPercent: number;
}

export interface SessionResult {
  id: string;
  profileId: string;
  mode: SessionMode;
  language: Language;
  difficulty: Difficulty;
  title: string;
  lessonId?: string;
  durationMinutes?: number;
  wpm: number;
  rawWpm: number;
  cpm: number;
  accuracy: number;
  consistency: number;
  correctChars: number;
  incorrectChars: number;
  extraChars: number;
  totalTypedChars: number;
  totalTypedWords: number;
  elapsedSeconds: number;
  mistakes: MistakeEntry[];
  completedAt: string;
  passed?: boolean;
}

export interface ProfilePreferences {
  theme: ThemeMode;
  fontSize: number;
  soundEnabled: boolean;
  ambientMusicEnabled: boolean;
  defaultLanguage: Language;
  showVisualKeyboard: boolean;
  smoothCaret: boolean;
  strictBackspace: boolean;
  devanagariPhoneticHelper: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  avatarColor: string;
  createdAt: string;
  preferences: ProfilePreferences;
}

export interface DatabaseSnapshot {
  schemaVersion: number;
  activeProfileId: string;
  profiles: UserProfile[];
  sessions: SessionResult[];
  customPassages: Passage[];
}

export interface ProfileStats {
  totalTests: number;
  examCount: number;
  practiceCount: number;
  lessonCount: number;
  averageWpm: number;
  averageAccuracy: number;
  bestWpm: number;
  totalWordsTyped: number;
  totalTimeMinutes: number;
}

export interface GameHandle {
  state: {
    screen: 'title' | 'playing' | 'gameover';
    score: number;
    lives: number;
    view: NavView;
    activeProfile: string;
    wpm: number;
    accuracy: number;
    isTypingActive: boolean;
    player: {
      name: string;
      bestWpm: number;
      totalTests: number;
    };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  navigate(view: NavView): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
