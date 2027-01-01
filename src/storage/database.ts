import {
  loadState,
  saveState,
  registerAutoSave,
} from '@pillowfort/web-kit/platform';
import type {
  DatabaseSnapshot,
  Difficulty,
  Language,
  Passage,
  PracticeLevel,
  ProfilePreferences,
  ProfileStats,
  SessionResult,
  UserProfile,
} from '../types';

export const DB_STORAGE_KEY = 'typing_master_pro_db_v1';
export const DB_SCHEMA_VERSION = 1;

export const DEFAULT_PREFERENCES: ProfilePreferences = {
  theme: 'light',
  fontSize: 22,
  soundEnabled: true,
  ambientMusicEnabled: false,
  defaultLanguage: 'english',
  showVisualKeyboard: true,
  smoothCaret: true,
  strictBackspace: false,
  devanagariPhoneticHelper: true,
};

const AVATAR_PALETTE = [
  '#2563eb',
  '#0d9488',
  '#7c3aed',
  '#db2777',
  '#ea580c',
  '#16a34a',
];

export interface StorageAdapter {
  load<T>(key: string, fallback: T): Promise<T>;
  save<T>(key: string, value: T): Promise<void>;
}

const platformStorageAdapter: StorageAdapter = {
  load: <T>(key: string, fallback: T) => loadState<T>(key, fallback),
  save: async <T>(key: string, value: T): Promise<void> => {
    await saveState<T>(key, value);
  },
};

export function createMemoryStorageAdapter(): StorageAdapter {
  const store = new Map<string, string>();
  return {
    async load<T>(key: string, fallback: T): Promise<T> {
      const raw = store.get(key);
      if (raw === undefined) return structuredClone(fallback);
      try {
        return JSON.parse(raw) as T;
      } catch {
        return structuredClone(fallback);
      }
    },
    async save<T>(key: string, value: T): Promise<void> {
      store.set(key, JSON.stringify(value));
    },
  };
}

function makeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${Date.now().toString(36)}_${rand}`;
}

export function createDefaultProfile(name = 'Default Typist'): UserProfile {
  return {
    id: 'profile_default',
    name,
    avatarColor: AVATAR_PALETTE[0],
    createdAt: new Date().toISOString(),
    preferences: { ...DEFAULT_PREFERENCES },
  };
}

export function createDefaultSnapshot(): DatabaseSnapshot {
  const defaultProfile = createDefaultProfile();
  return {
    schemaVersion: DB_SCHEMA_VERSION,
    activeProfileId: defaultProfile.id,
    profiles: [defaultProfile],
    sessions: [],
    customPassages: [],
  };
}

function sanitizePreferences(raw: unknown): ProfilePreferences {
  const obj = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  const validLanguages: Language[] = ['english', 'hindi', 'marathi'];
  return {
    theme: obj.theme === 'dark' ? 'dark' : 'light',
    fontSize:
      typeof obj.fontSize === 'number' && Number.isFinite(obj.fontSize)
        ? Math.max(16, Math.min(32, Math.round(obj.fontSize)))
        : DEFAULT_PREFERENCES.fontSize,
    soundEnabled:
      typeof obj.soundEnabled === 'boolean'
        ? obj.soundEnabled
        : DEFAULT_PREFERENCES.soundEnabled,
    ambientMusicEnabled:
      typeof obj.ambientMusicEnabled === 'boolean'
        ? obj.ambientMusicEnabled
        : DEFAULT_PREFERENCES.ambientMusicEnabled,
    defaultLanguage: validLanguages.includes(obj.defaultLanguage as Language)
      ? (obj.defaultLanguage as Language)
      : DEFAULT_PREFERENCES.defaultLanguage,
    showVisualKeyboard:
      typeof obj.showVisualKeyboard === 'boolean'
        ? obj.showVisualKeyboard
        : DEFAULT_PREFERENCES.showVisualKeyboard,
    smoothCaret:
      typeof obj.smoothCaret === 'boolean'
        ? obj.smoothCaret
        : DEFAULT_PREFERENCES.smoothCaret,
    strictBackspace:
      typeof obj.strictBackspace === 'boolean'
        ? obj.strictBackspace
        : DEFAULT_PREFERENCES.strictBackspace,
    devanagariPhoneticHelper:
      typeof obj.devanagariPhoneticHelper === 'boolean'
        ? obj.devanagariPhoneticHelper
        : DEFAULT_PREFERENCES.devanagariPhoneticHelper,
  };
}

export function hydrateSnapshot(raw: unknown): DatabaseSnapshot {
  if (!raw || typeof raw !== 'object') {
    return createDefaultSnapshot();
  }
  const data = raw as Record<string, unknown>;

  const rawProfiles = Array.isArray(data.profiles) ? data.profiles : [];
  const profiles: UserProfile[] = rawProfiles
    .filter((p): p is Record<string, unknown> => Boolean(p && typeof p === 'object'))
    .map((p, idx) => ({
      id: typeof p.id === 'string' && p.id.trim() ? p.id : makeId('profile'),
      name:
        typeof p.name === 'string' && p.name.trim()
          ? p.name.trim().slice(0, 40)
          : `Typist ${idx + 1}`,
      avatarColor:
        typeof p.avatarColor === 'string' && /^#[0-9a-fA-F]{6}$/.test(p.avatarColor)
          ? p.avatarColor
          : AVATAR_PALETTE[idx % AVATAR_PALETTE.length],
      createdAt:
        typeof p.createdAt === 'string' ? p.createdAt : new Date().toISOString(),
      preferences: sanitizePreferences(p.preferences),
    }));

  if (profiles.length === 0) {
    profiles.push(createDefaultProfile());
  }

  const validProfileIds = new Set(profiles.map((p) => p.id));
  const activeProfileId =
    typeof data.activeProfileId === 'string' && validProfileIds.has(data.activeProfileId)
      ? data.activeProfileId
      : profiles[0].id;

  const rawSessions = Array.isArray(data.sessions) ? data.sessions : [];
  const sessions: SessionResult[] = rawSessions
    .filter((s): s is Record<string, unknown> => Boolean(s && typeof s === 'object'))
    .map((s) => ({
      id: typeof s.id === 'string' ? s.id : makeId('sess'),
      profileId:
        typeof s.profileId === 'string' && validProfileIds.has(s.profileId)
          ? s.profileId
          : activeProfileId,
      mode: (
        s.mode === 'exam' || s.mode === 'lesson' || s.mode === 'practice'
          ? s.mode
          : 'practice'
      ) as SessionResult['mode'],
      language: (
        s.language === 'hindi' || s.language === 'marathi' || s.language === 'english'
          ? s.language
          : 'english'
      ) as Language,
      difficulty: (
        s.difficulty === 'medium' || s.difficulty === 'difficult' || s.difficulty === 'easy'
          ? s.difficulty
          : 'easy'
      ) as Difficulty,
      title: typeof s.title === 'string' ? s.title : 'Typing Session',
      lessonId: typeof s.lessonId === 'string' ? s.lessonId : undefined,
      durationMinutes:
        typeof s.durationMinutes === 'number' && Number.isFinite(s.durationMinutes)
          ? s.durationMinutes
          : undefined,
      wpm: Number.isFinite(s.wpm) ? Number(s.wpm) : 0,
      rawWpm: Number.isFinite(s.rawWpm) ? Number(s.rawWpm) : 0,
      cpm: Number.isFinite(s.cpm) ? Number(s.cpm) : 0,
      accuracy: Number.isFinite(s.accuracy) ? Number(s.accuracy) : 0,
      consistency: Number.isFinite(s.consistency) ? Number(s.consistency) : 100,
      correctChars: Number.isFinite(s.correctChars) ? Number(s.correctChars) : 0,
      incorrectChars: Number.isFinite(s.incorrectChars) ? Number(s.incorrectChars) : 0,
      extraChars: Number.isFinite(s.extraChars) ? Number(s.extraChars) : 0,
      totalTypedChars: Number.isFinite(s.totalTypedChars) ? Number(s.totalTypedChars) : 0,
      totalTypedWords: Number.isFinite(s.totalTypedWords) ? Number(s.totalTypedWords) : 0,
      elapsedSeconds: Number.isFinite(s.elapsedSeconds) ? Number(s.elapsedSeconds) : 0,
      mistakes: Array.isArray(s.mistakes)
        ? s.mistakes
            .filter((m): m is Record<string, unknown> => Boolean(m && typeof m === 'object'))
            .slice(0, 30)
            .map((m) => ({
              expected: String(m.expected ?? ''),
              typed: String(m.typed ?? ''),
              count: Number.isFinite(m.count) ? Number(m.count) : 1,
            }))
        : [],
      completedAt:
        typeof s.completedAt === 'string' ? s.completedAt : new Date().toISOString(),
      passed: typeof s.passed === 'boolean' ? s.passed : undefined,
    }))
    .slice(0, 200);

  const rawPassages = Array.isArray(data.customPassages) ? data.customPassages : [];
  const customPassages: Passage[] = rawPassages
    .filter((p): p is Record<string, unknown> => Boolean(p && typeof p === 'object'))
    .filter((p) => typeof p.text === 'string' && p.text.trim().length > 0)
    .map((p) => ({
      id: typeof p.id === 'string' ? p.id : makeId('custom'),
      title: typeof p.title === 'string' && p.title.trim() ? p.title.trim() : 'Custom Passage',
      language:
        p.language === 'hindi' || p.language === 'marathi' || p.language === 'english'
          ? p.language
          : 'english',
      difficulty:
        p.difficulty === 'medium' || p.difficulty === 'difficult' || p.difficulty === 'easy'
          ? p.difficulty
          : 'medium',
      level:
        p.level === 'beginner' || p.level === 'intermediate' || p.level === 'advanced'
          ? p.level
          : 'intermediate',
      category: typeof p.category === 'string' && p.category.trim() ? p.category.trim() : 'Custom',
      text: String(p.text).trim(),
      isCustom: true,
      createdAt: typeof p.createdAt === 'string' ? p.createdAt : new Date().toISOString(),
    }));

  return {
    schemaVersion: DB_SCHEMA_VERSION,
    activeProfileId,
    profiles,
    sessions,
    customPassages,
  };
}

/**
 * Local SQLite-style relational data store persisted via Pillowfort Platform Storage
 * (with localStorage fallback and injectable test adapter).
 */
export class TypingDatabase {
  private adapter: StorageAdapter;
  private state: DatabaseSnapshot = createDefaultSnapshot();
  private unsubscribeAutoSave?: () => void;

  constructor(adapter: StorageAdapter = platformStorageAdapter) {
    this.adapter = adapter;
  }

  async init(enableAutoSave = true): Promise<void> {
    const raw = await this.adapter.load<unknown>(DB_STORAGE_KEY, null);
    this.state = hydrateSnapshot(raw);
    if (enableAutoSave && this.adapter === platformStorageAdapter) {
      this.unsubscribeAutoSave?.();
      this.unsubscribeAutoSave = registerAutoSave(
        () => ({ [DB_STORAGE_KEY]: this.state }),
        { intervalMs: 15000 }
      );
    }
  }

  async persist(): Promise<void> {
    // Keep payload safely under the 64 KB per-key quota by capping session history
    if (this.state.sessions.length > 150) {
      this.state.sessions = this.state.sessions.slice(0, 150);
    }
    await this.adapter.save(DB_STORAGE_KEY, this.state);
  }

  dispose(): void {
    this.unsubscribeAutoSave?.();
  }

  getSnapshot(): DatabaseSnapshot {
    return structuredClone(this.state);
  }

  // ===================== PROFILES =====================
  getProfiles(): UserProfile[] {
    return this.state.profiles.map((p) => structuredClone(p));
  }

  getActiveProfile(): UserProfile {
    const found = this.state.profiles.find((p) => p.id === this.state.activeProfileId);
    return structuredClone(found ?? this.state.profiles[0]);
  }

  async createProfile(name: string): Promise<UserProfile> {
    const clean = name.trim().slice(0, 40);
    if (!clean) {
      throw new Error('Profile name cannot be empty.');
    }
    const profile: UserProfile = {
      id: makeId('profile'),
      name: clean,
      avatarColor: AVATAR_PALETTE[this.state.profiles.length % AVATAR_PALETTE.length],
      createdAt: new Date().toISOString(),
      preferences: { ...DEFAULT_PREFERENCES },
    };
    this.state.profiles.push(profile);
    this.state.activeProfileId = profile.id;
    await this.persist();
    return structuredClone(profile);
  }

  async switchProfile(profileId: string): Promise<UserProfile> {
    const target = this.state.profiles.find((p) => p.id === profileId);
    if (!target) {
      throw new Error(`Profile not found: ${profileId}`);
    }
    this.state.activeProfileId = target.id;
    await this.persist();
    return structuredClone(target);
  }

  async renameProfile(profileId: string, newName: string): Promise<UserProfile> {
    const clean = newName.trim().slice(0, 40);
    if (!clean) throw new Error('Profile name cannot be empty.');
    const target = this.state.profiles.find((p) => p.id === profileId);
    if (!target) throw new Error(`Profile not found: ${profileId}`);
    target.name = clean;
    await this.persist();
    return structuredClone(target);
  }

  async deleteProfile(profileId: string): Promise<void> {
    if (this.state.profiles.length <= 1) {
      throw new Error('Cannot delete the last remaining profile.');
    }
    this.state.profiles = this.state.profiles.filter((p) => p.id !== profileId);
    this.state.sessions = this.state.sessions.filter((s) => s.profileId !== profileId);
    if (this.state.activeProfileId === profileId) {
      this.state.activeProfileId = this.state.profiles[0].id;
    }
    await this.persist();
  }

  async updatePreferences(partial: Partial<ProfilePreferences>): Promise<ProfilePreferences> {
    const profile = this.state.profiles.find((p) => p.id === this.state.activeProfileId);
    if (!profile) throw new Error('Active profile missing.');
    profile.preferences = sanitizePreferences({ ...profile.preferences, ...partial });
    await this.persist();
    return structuredClone(profile.preferences);
  }

  // ===================== SESSIONS & RESULTS =====================
  async saveSession(
    input: Omit<SessionResult, 'id' | 'profileId' | 'completedAt'> & {
      profileId?: string;
      completedAt?: string;
    }
  ): Promise<SessionResult> {
    const record: SessionResult = {
      ...input,
      id: makeId('sess'),
      profileId: input.profileId ?? this.state.activeProfileId,
      completedAt: input.completedAt ?? new Date().toISOString(),
      mistakes: (input.mistakes ?? []).slice(0, 20),
    };
    this.state.sessions.unshift(record);
    await this.persist();
    return structuredClone(record);
  }

  getSessionsForProfile(profileId = this.state.activeProfileId): SessionResult[] {
    return this.state.sessions
      .filter((s) => s.profileId === profileId)
      .map((s) => structuredClone(s));
  }

  getCompletedLessonIds(profileId = this.state.activeProfileId): Set<string> {
    const ids = new Set<string>();
    for (const s of this.state.sessions) {
      if (s.profileId === profileId && s.mode === 'lesson' && s.lessonId && s.passed) {
        ids.add(s.lessonId);
      }
    }
    return ids;
  }

  getProfileStats(profileId = this.state.activeProfileId): ProfileStats {
    const list = this.state.sessions.filter((s) => s.profileId === profileId);
    if (list.length === 0) {
      return {
        totalTests: 0,
        examCount: 0,
        practiceCount: 0,
        lessonCount: 0,
        averageWpm: 0,
        averageAccuracy: 0,
        bestWpm: 0,
        totalWordsTyped: 0,
        totalTimeMinutes: 0,
      };
    }

    let wpmSum = 0;
    let accSum = 0;
    let bestWpm = 0;
    let totalWords = 0;
    let totalSeconds = 0;
    let examCount = 0;
    let practiceCount = 0;
    let lessonCount = 0;

    for (const s of list) {
      wpmSum += s.wpm;
      accSum += s.accuracy;
      if (s.wpm > bestWpm) bestWpm = s.wpm;
      totalWords += s.totalTypedWords;
      totalSeconds += s.elapsedSeconds;
      if (s.mode === 'exam') examCount++;
      else if (s.mode === 'lesson') lessonCount++;
      else practiceCount++;
    }

    return {
      totalTests: list.length,
      examCount,
      practiceCount,
      lessonCount,
      averageWpm: Math.round((wpmSum / list.length) * 10) / 10,
      averageAccuracy: Math.round((accSum / list.length) * 10) / 10,
      bestWpm: Math.round(bestWpm * 10) / 10,
      totalWordsTyped: totalWords,
      totalTimeMinutes: Math.round((totalSeconds / 60) * 10) / 10,
    };
  }

  async clearProfileHistory(profileId = this.state.activeProfileId): Promise<void> {
    this.state.sessions = this.state.sessions.filter((s) => s.profileId !== profileId);
    await this.persist();
  }

  // ===================== CUSTOM PASSAGES =====================
  getCustomPassages(): Passage[] {
    return this.state.customPassages.map((p) => structuredClone(p));
  }

  async addCustomPassage(input: {
    title: string;
    language: Language;
    difficulty: Difficulty;
    category?: string;
    text: string;
  }): Promise<Passage> {
    const cleanTitle = input.title.trim();
    const cleanText = input.text.trim();
    if (!cleanTitle || cleanText.length < 10) {
      throw new Error('Passage requires a title and at least 10 characters of text.');
    }
    const levelMap: Record<Difficulty, PracticeLevel> = {
      easy: 'beginner',
      medium: 'intermediate',
      difficult: 'advanced',
    };
    const passage: Passage = {
      id: makeId('custom'),
      title: cleanTitle.slice(0, 80),
      language: input.language,
      difficulty: input.difficulty,
      level: levelMap[input.difficulty],
      category: input.category?.trim() || 'Custom',
      text: cleanText,
      isCustom: true,
      createdAt: new Date().toISOString(),
    };
    this.state.customPassages.unshift(passage);
    await this.persist();
    return structuredClone(passage);
  }

  async deleteCustomPassage(passageId: string): Promise<void> {
    this.state.customPassages = this.state.customPassages.filter((p) => p.id !== passageId);
    await this.persist();
  }

  // ===================== BACKUP & RESTORE =====================
  exportBackupJson(): string {
    return JSON.stringify(this.state, null, 2);
  }

  async importBackupJson(jsonText: string): Promise<DatabaseSnapshot> {
    let parsed: unknown;
    try {
      parsed = JSON.parse(jsonText);
    } catch {
      throw new Error('Invalid JSON backup file.');
    }
    if (!parsed || typeof parsed !== 'object' || !Array.isArray((parsed as Record<string, unknown>).profiles)) {
      throw new Error('Backup file is missing required Typing Master Pro data.');
    }
    this.state = hydrateSnapshot(parsed);
    await this.persist();
    return this.getSnapshot();
  }
}
