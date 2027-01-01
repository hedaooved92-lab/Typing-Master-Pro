import { BUILTIN_PASSAGES } from './data/passages';
import { BUILTIN_LESSONS } from './data/lessons';
import {
  computeTypingMetrics,
  evaluateTyping,
  SessionTimer,
  splitGraphemes,
} from './engine/typingEngine';
import { mapKeyToDevanagari } from './engine/devanagari';
import { TypingDatabase } from './storage/database';
import { SoundManager } from './audio/soundManager';
import { renderProgressChart } from './ui/charts';
import { renderVisualKeyboard } from './ui/keyboard';
import { calculatePracticeStreak } from './engine/streak';
import type {
  Difficulty,
  Language,
  Lesson,
  NavView,
  Passage,
  PracticeLevel,
  SessionResult,
} from './types';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatDateShort(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

function langLabel(lang: Language): string {
  if (lang === 'hindi') return 'हिन्दी (Hindi)';
  if (lang === 'marathi') return 'मराठी (Marathi)';
  return 'English (IN)';
}

function levelToDifficulty(level: PracticeLevel): Difficulty {
  if (level === 'beginner') return 'easy';
  if (level === 'advanced') return 'difficult';
  return 'medium';
}

function difficultyToLevel(diff: Difficulty): PracticeLevel {
  if (diff === 'easy') return 'beginner';
  if (diff === 'difficult') return 'advanced';
  return 'intermediate';
}

interface ActiveTypingState {
  mode: 'practice' | 'exam' | 'lesson';
  title: string;
  language: Language;
  difficulty: Difficulty;
  targetText: string;
  typedText: string;
  timer: SessionTimer;
  started: boolean;
  finished: boolean;
  wpmSamples: number[];
  sampleAccumulatorMs: number;
  durationMinutes?: number;
  lesson?: Lesson;
  lastEvalLength: number;
}

export class TypingMasterApp {
  public readonly db = new TypingDatabase();
  public readonly sound = new SoundManager();

  private root: HTMLElement;
  private currentView: NavView = 'dashboard';
  private screen: 'title' | 'playing' | 'gameover' = 'title';
  private mobileMenuOpen = false;

  // Practice selections
  private practiceLanguage: Language = 'english';
  private practiceLevel: PracticeLevel = 'beginner';
  private practiceDifficulty: Difficulty = 'easy';
  private practicePassageId: string = BUILTIN_PASSAGES[0].id;

  // Exam selections
  private examDurationMinutes = 5;
  private examLanguage: Language = 'english';
  private examDifficulty: Difficulty = 'medium';
  private examStage: 'setup' | 'active' | 'result' = 'setup';
  private lastExamResult: SessionResult | null = null;

  // Lesson selections
  private activeLessonId: string = BUILTIN_LESSONS[0].id;

  // Library filters
  private libSearch = '';
  private libLang: Language | 'all' = 'all';
  private libDiff: Difficulty | 'all' = 'all';
  private libSource: 'all' | 'builtin' | 'custom' = 'all';
  private showAddPassageModal = false;

  // History filters & modal
  private historyMode: 'all' | 'practice' | 'exam' | 'lesson' = 'all';
  private historyLang: Language | 'all' = 'all';
  private reviewSession: SessionResult | null = null;

  // Generic modal/toast state
  private sessionResultModal: SessionResult | null = null;
  private streakCelebrationDays: number | null = null;
  private streakCelebrationKey: string | null = null;
  private toastMessage = '';
  private toastType: 'info' | 'success' | 'error' = 'info';
  private toastTimerId: number | null = null;
  private pendingConfirmClear = false;
  private renamingProfileId: string | null = null;

  // Active typing engine state
  private typing: ActiveTypingState | null = null;

  // Loop & animation
  private rafId = 0;
  private lastFrameTime = 0;
  private bgTime = 0;
  private bgCanvas: HTMLCanvasElement | null = null;

  constructor(root: HTMLElement) {
    this.root = root;
  }

  async init(): Promise<void> {
    await this.db.init(true);
    await this.sound.init();

    const prefs = this.db.getActiveProfile().preferences;
    this.practiceLanguage = prefs.defaultLanguage;
    this.examLanguage = prefs.defaultLanguage;
    this.sound.setSfxEnabled(prefs.soundEnabled);
    this.sound.setAmbientEnabled(prefs.ambientMusicEnabled);
    this.applyTheme();

    this.selectMatchingPracticePassage();
    this.render();
    this.registerWindowHandle();
    this.startLoop();

    window.addEventListener('resize', () => this.onResize());
    window.addEventListener('keydown', (e) => {
      if (this.screen !== 'playing') return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (this.currentView === 'dashboard' && (e.code === 'Space' || e.code === 'Enter')) {
        e.preventDefault();
        this.sound.unlock();
        this.navigate('practice');
        this.focusTypingInput();
      }
    });
  }

  private getAllPassages(): Passage[] {
    return [...this.db.getCustomPassages(), ...BUILTIN_PASSAGES];
  }

  private selectMatchingPracticePassage(): void {
    const all = this.getAllPassages();
    const match =
      all.find(
        (p) =>
          p.language === this.practiceLanguage &&
          p.difficulty === this.practiceDifficulty
      ) ??
      all.find((p) => p.language === this.practiceLanguage) ??
      all[0];
    if (match) {
      this.practicePassageId = match.id;
    }
  }

  private applyTheme(): void {
    const prefs = this.db.getActiveProfile().preferences;
    document.documentElement.setAttribute('data-theme', prefs.theme);
    document.documentElement.style.setProperty('--typing-font-size', `${prefs.fontSize}px`);
  }

  private showToast(msg: string, type: 'info' | 'success' | 'error' = 'info'): void {
    this.toastMessage = msg;
    this.toastType = type;
    const toastEl = document.getElementById('app-toast');
    if (toastEl) {
      toastEl.textContent = msg;
      toastEl.className = `toast toast-${type} toast-visible`;
    }
    if (this.toastTimerId !== null) {
      window.clearTimeout(this.toastTimerId);
    }
    this.toastTimerId = window.setTimeout(() => {
      this.toastMessage = '';
      const el = document.getElementById('app-toast');
      if (el) el.className = 'toast';
    }, 3200);
  }

  private registerWindowHandle(): void {
    const app = this;
    window.game = {
      get state() {
        const profile = app.db.getActiveProfile();
        const stats = app.db.getProfileStats(profile.id);
        const liveMetrics = app.typing
          ? computeTypingMetrics(
              app.typing.targetText,
              app.typing.typedText,
              app.typing.timer.elapsedSeconds,
              app.typing.wpmSamples
            )
          : null;
        return {
          screen: app.screen,
          score: Math.round(liveMetrics?.wpm ?? stats.bestWpm),
          lives: 3,
          view: app.currentView,
          activeProfile: profile.name,
          wpm: liveMetrics?.wpm ?? stats.averageWpm,
          accuracy: liveMetrics?.accuracy ?? stats.averageAccuracy,
          isTypingActive: Boolean(app.typing && app.typing.started && !app.typing.finished),
          player: {
            name: profile.name,
            bestWpm: stats.bestWpm,
            totalTests: stats.totalTests,
          },
        };
      },
      sim(seconds: number) {
        const steps = Math.max(1, Math.round(seconds * 10));
        const dtMs = (seconds * 1000) / steps;
        for (let i = 0; i < steps; i++) {
          app.stepSimulation(dtMs);
        }
      },
      pause() {
        if (app.typing && app.typing.started && !app.typing.finished) {
          app.typing.timer.pause();
          app.updateTypingUI();
        }
      },
      resume() {
        if (app.typing && app.typing.started && !app.typing.finished) {
          app.typing.timer.resume();
          app.updateTypingUI();
        }
      },
      navigate(view: NavView) {
        app.screen = 'playing';
        app.navigate(view);
      },
    };
  }

  private startLoop(): void {
    this.lastFrameTime = performance.now();
    const tick = (now: number) => {
      const dtMs = Math.min(100, Math.max(0, now - this.lastFrameTime));
      this.lastFrameTime = now;
      this.stepSimulation(dtMs);
      this.renderAmbientCanvas(dtMs);
      this.rafId = window.requestAnimationFrame(tick);
    };
    this.rafId = window.requestAnimationFrame(tick);
  }

  private stepSimulation(dtMs: number): void {
    this.bgTime += dtMs * 0.001;
    if (!this.typing || !this.typing.started || this.typing.finished) return;
    if (this.typing.timer.isPaused) return;

    this.typing.timer.tick(dtMs);
    this.typing.sampleAccumulatorMs += dtMs;
    if (this.typing.sampleAccumulatorMs >= 2000) {
      this.typing.sampleAccumulatorMs = 0;
      const m = computeTypingMetrics(
        this.typing.targetText,
        this.typing.typedText,
        this.typing.timer.elapsedSeconds
      );
      this.typing.wpmSamples.push(m.wpm);
    }

    this.updateLiveStatsBarOnly();
  }

  private renderAmbientCanvas(_dtMs: number): void {
    const canvas = this.bgCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    if (w === 0 || h === 0) return;

    const isDark = this.db.getActiveProfile().preferences.theme === 'dark';
    ctx.clearRect(0, 0, w, h);

    // Subtle floating geometric accents
    const count = 6;
    for (let i = 0; i < count; i++) {
      const x = ((Math.sin(this.bgTime * 0.18 + i * 1.4) + 1) * 0.5) * w;
      const y = ((Math.cos(this.bgTime * 0.14 + i * 1.9) + 1) * 0.5) * h;
      const r = 90 + (i % 3) * 55;
      const grad = ctx.createRadialGradient(x, y, 4, x, y, r);
      if (isDark) {
        grad.addColorStop(0, i % 2 === 0 ? 'rgba(59,130,246,0.08)' : 'rgba(16,185,129,0.06)');
        grad.addColorStop(1, 'rgba(15,23,42,0)');
      } else {
        grad.addColorStop(0, i % 2 === 0 ? 'rgba(37,99,235,0.06)' : 'rgba(13,148,136,0.05)');
        grad.addColorStop(1, 'rgba(248,250,252,0)');
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  private onResize(): void {
    this.syncAmbientCanvasSize();
    this.drawVisibleCharts();
  }

  private syncAmbientCanvasSize(): void {
    const canvas = this.bgCanvas;
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  private drawVisibleCharts(): void {
    const theme = this.db.getActiveProfile().preferences.theme;
    const sessions = this.db.getSessionsForProfile();
    const dashChart = document.getElementById('dashboard-progress-chart') as HTMLCanvasElement | null;
    if (dashChart) {
      renderProgressChart(dashChart, sessions, theme);
    }
    const histChart = document.getElementById('history-progress-chart') as HTMLCanvasElement | null;
    if (histChart) {
      renderProgressChart(histChart, this.getFilteredHistory(), theme);
    }
  }

  public navigate(view: NavView): void {
    this.currentView = view;
    this.mobileMenuOpen = false;
    this.pendingConfirmClear = false;
    this.renamingProfileId = null;

    if (view === 'practice') {
      this.preparePracticeSession();
    } else if (view === 'lessons') {
      this.prepareLessonSession(this.activeLessonId);
    } else if (view === 'exam') {
      if (this.examStage !== 'active') {
        this.typing = null;
      }
    } else {
      if (this.typing && this.typing.started && !this.typing.finished) {
        this.typing.timer.pause();
      }
    }

    this.render();
  }

  private preparePracticeSession(passage?: Passage): void {
    const chosen =
      passage ??
      this.getAllPassages().find((p) => p.id === this.practicePassageId) ??
      BUILTIN_PASSAGES[0];
    this.practicePassageId = chosen.id;
    this.practiceLanguage = chosen.language;
    this.practiceDifficulty = chosen.difficulty;
    this.practiceLevel = chosen.level;

    this.typing = {
      mode: 'practice',
      title: chosen.title,
      language: chosen.language,
      difficulty: chosen.difficulty,
      targetText: chosen.text,
      typedText: '',
      timer: new SessionTimer({ mode: 'elapsed' }),
      started: false,
      finished: false,
      wpmSamples: [],
      sampleAccumulatorMs: 0,
      lastEvalLength: 0,
    };
  }

  private prepareLessonSession(lessonId: string): void {
    const lesson =
      BUILTIN_LESSONS.find((l) => l.id === lessonId) ?? BUILTIN_LESSONS[0];
    this.activeLessonId = lesson.id;
    this.typing = {
      mode: 'lesson',
      title: `Lesson ${lesson.order}: ${lesson.title}`,
      language: lesson.language,
      difficulty: lesson.difficulty,
      targetText: lesson.text,
      typedText: '',
      timer: new SessionTimer({ mode: 'elapsed' }),
      started: false,
      finished: false,
      wpmSamples: [],
      sampleAccumulatorMs: 0,
      lesson,
      lastEvalLength: 0,
    };
  }

  private startExamSession(): void {
    // Combine passages of the selected language & difficulty so long exams (5-60 min) have rich text
    const all = this.getAllPassages();
    const matching = all.filter(
      (p) => p.language === this.examLanguage && p.difficulty === this.examDifficulty
    );
    const fallback = all.filter((p) => p.language === this.examLanguage);
    const pool = matching.length > 0 ? matching : fallback.length > 0 ? fallback : BUILTIN_PASSAGES;

    // Build an extended exam text (~250 chars per minute target so user never runs out early)
    const minChars = Math.max(400, this.examDurationMinutes * 260);
    const chunks: string[] = [];
    let totalLen = 0;
    let idx = 0;
    while (totalLen < minChars) {
      const text = pool[idx % pool.length].text;
      chunks.push(text);
      totalLen += text.length;
      idx++;
    }
    const combinedText = chunks.join(' ');

    this.examStage = 'active';
    this.lastExamResult = null;
    const timer = new SessionTimer({
      mode: 'countdown',
      durationSeconds: this.examDurationMinutes * 60,
      onExpire: () => {
        void this.finishCurrentTypingSession(true);
      },
    });

    this.typing = {
      mode: 'exam',
      title: `${this.examDurationMinutes}-Min ${langLabel(this.examLanguage)} Exam`,
      language: this.examLanguage,
      difficulty: this.examDifficulty,
      targetText: combinedText,
      typedText: '',
      timer,
      started: true,
      finished: false,
      wpmSamples: [],
      sampleAccumulatorMs: 0,
      durationMinutes: this.examDurationMinutes,
      lastEvalLength: 0,
    };
    this.typing.timer.start();
    this.render();
    this.focusTypingInput();
  }

  private async finishCurrentTypingSession(autoSubmitted = false): Promise<void> {
    if (!this.typing || this.typing.finished) return;
    this.typing.finished = true;
    this.typing.timer.stop();
    this.sound.playComplete();

    const elapsed = Math.max(0.5, this.typing.timer.elapsedSeconds);
    const evalRes = evaluateTyping(this.typing.targetText, this.typing.typedText);
    const metrics = computeTypingMetrics(
      this.typing.targetText,
      this.typing.typedText,
      elapsed,
      this.typing.wpmSamples
    );

    let passed: boolean | undefined;
    if (this.typing.mode === 'lesson' && this.typing.lesson) {
      passed =
        metrics.wpm >= this.typing.lesson.targetWpm &&
        metrics.accuracy >= this.typing.lesson.targetAccuracy;
    } else if (this.typing.mode === 'exam') {
      passed = metrics.wpm >= 25 && metrics.accuracy >= 85;
    }

    const activeProfileId = this.db.getActiveProfile().id;
    const streakBefore = calculatePracticeStreak(this.db.getSessionsForProfile(activeProfileId));

    const saved = await this.db.saveSession({
      mode: this.typing.mode,
      language: this.typing.language,
      difficulty: this.typing.difficulty,
      title: this.typing.title,
      lessonId: this.typing.lesson?.id,
      durationMinutes: this.typing.durationMinutes,
      wpm: metrics.wpm,
      rawWpm: metrics.rawWpm,
      cpm: metrics.cpm,
      accuracy: metrics.accuracy,
      consistency: metrics.consistency,
      correctChars: metrics.correctChars,
      incorrectChars: metrics.incorrectChars,
      extraChars: metrics.extraChars,
      totalTypedChars: metrics.totalTypedChars,
      totalTypedWords: metrics.totalTypedWords,
      elapsedSeconds: metrics.elapsedSeconds,
      mistakes: evalRes.mistakes,
      passed,
    });

    const streakAfter = calculatePracticeStreak(this.db.getSessionsForProfile(activeProfileId));
    const now = new Date();
    const todayKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const celebrationKey = `${activeProfileId}:${todayKey}`;
    if (!streakBefore.todayCompleted && streakAfter.todayCompleted && this.streakCelebrationKey !== celebrationKey) {
      this.streakCelebrationDays = streakAfter.currentStreak;
      this.streakCelebrationKey = celebrationKey;
    }

    if (this.typing.mode === 'exam') {
      this.examStage = 'result';
      this.lastExamResult = saved;
      this.showToast(
        autoSubmitted ? 'Time is up! Exam submitted automatically.' : 'Exam submitted and saved.',
        'success'
      );
      this.render();
    } else {
      this.sessionResultModal = saved;
      this.showToast('Session completed and saved to history!', 'success');
      this.render();
    }
  }

  private handleTypingInput(newValue: string): void {
    if (!this.typing || this.typing.finished || this.typing.timer.isPaused) return;
    this.sound.unlock();

    const prefs = this.db.getActiveProfile().preferences;
    // Strict backspace prevents deleting characters if enabled
    if (prefs.strictBackspace && newValue.length < this.typing.typedText.length) {
      const inputEl = document.getElementById('typing-hidden-input') as HTMLTextAreaElement | null;
      if (inputEl) inputEl.value = this.typing.typedText;
      return;
    }

    if (!this.typing.started && newValue.length > 0) {
      this.typing.started = true;
      this.typing.timer.start();
    }

    const prevLen = splitGraphemes(this.typing.typedText).length;
    this.typing.typedText = newValue;
    const evalRes = evaluateTyping(this.typing.targetText, this.typing.typedText);

    if (evalRes.totalTypedChars > prevLen) {
      const lastIdx = evalRes.totalTypedChars - 1;
      const lastChar = evalRes.chars[lastIdx];
      if (lastChar && (lastChar.status === 'incorrect' || lastChar.status === 'extra')) {
        this.sound.playError();
      } else {
        this.sound.playKeyClick(lastChar?.typed === ' ');
      }
    }

    this.updateTypingUI();

    if (evalRes.isComplete && this.typing.mode !== 'exam') {
      void this.finishCurrentTypingSession(false);
    }
  }

  private handleDevanagariKeydown(e: KeyboardEvent): void {
    if (!this.typing || this.typing.finished || this.typing.timer.isPaused) return;
    const prefs = this.db.getActiveProfile().preferences;
    if (
      this.typing.language === 'english' ||
      !prefs.devanagariPhoneticHelper ||
      e.ctrlKey ||
      e.metaKey ||
      e.altKey
    ) {
      return;
    }
    const mapped = mapKeyToDevanagari(e.key);
    if (!mapped) return;

    e.preventDefault();
    const inputEl = e.target as HTMLTextAreaElement;
    const nextVal = this.typing.typedText + mapped;
    inputEl.value = nextVal;
    this.handleTypingInput(nextVal);
  }

  private focusTypingInput(): void {
    window.requestAnimationFrame(() => {
      const el = document.getElementById('typing-hidden-input') as HTMLTextAreaElement | null;
      if (el) {
        el.focus({ preventScroll: true });
      }
    });
  }

  private updateLiveStatsBarOnly(): void {
    if (!this.typing) return;
    const m = computeTypingMetrics(
      this.typing.targetText,
      this.typing.typedText,
      this.typing.timer.elapsedSeconds,
      this.typing.wpmSamples
    );
    const set = (id: string, val: string) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    set('stat-wpm', `${m.wpm}`);
    set('stat-acc', `${m.totalTypedChars === 0 ? 100 : m.accuracy}%`);
    set('stat-cpm', `${m.cpm}`);
    set('stat-err', `${m.incorrectChars}`);
    set('stat-cons', `${m.consistency}%`);
    set('stat-words', `${m.totalTypedWords}`);
    set('stat-time', this.typing.timer.formatTime());

    const timerBadge = document.getElementById('exam-timer-badge');
    if (timerBadge && this.typing.mode === 'exam') {
      const rem = this.typing.timer.remainingSeconds;
      timerBadge.classList.toggle('timer-warn', rem <= 60 && rem > 15);
      timerBadge.classList.toggle('timer-danger', rem <= 15);
    }

    const bar = document.getElementById('typing-progress-fill');
    if (bar) {
      bar.style.width = `${m.progressPercent}%`;
    }
  }

  private updateTypingUI(): void {
    if (!this.typing) return;
    this.updateLiveStatsBarOnly();

    const displayEl = document.getElementById('typing-passage-display');
    if (!displayEl) return;

    const evalRes = evaluateTyping(this.typing.targetText, this.typing.typedText);
    const cursorIndex = evalRes.totalTypedChars;
    const prefs = this.db.getActiveProfile().preferences;

    const spans = evalRes.chars
      .map((c, idx) => {
        const isCurrent = idx === cursorIndex;
        const charText = c.status === 'extra' ? c.typed : c.expected;
        const displayChar = charText === ' ' ? (c.status === 'incorrect' ? '·' : ' ') : escapeHtml(charText);
        const cls = `t-char t-${c.status}${isCurrent ? ' t-current' : ''}${
          isCurrent && prefs.smoothCaret ? ' t-smooth' : ''
        }`;
        return `<span class="${cls}"${isCurrent ? ' id="active-caret-char"' : ''}>${displayChar}</span>`;
      })
      .join('');

    displayEl.innerHTML = spans;

    // Auto-scroll active caret within the passage box only (without scrolling outer view-container)
    const caretEl = document.getElementById('active-caret-char');
    if (caretEl) {
      const targetTop = caretEl.offsetTop;
      const viewTop = displayEl.scrollTop;
      const viewBottom = viewTop + displayEl.clientHeight;
      if (targetTop + caretEl.offsetHeight > viewBottom - 8 || targetTop < viewTop + 4) {
        displayEl.scrollTop = Math.max(0, targetTop - Math.floor(displayEl.clientHeight * 0.35));
      }
    }

    // Update visual keyboard if present
    const vkEl = document.getElementById('visual-keyboard-container');
    if (vkEl) {
      const nextExpected = evalRes.chars[cursorIndex]?.expected ?? '';
      renderVisualKeyboard(
        vkEl,
        nextExpected,
        this.typing.language,
        this.typing.language !== 'english' && prefs.devanagariPhoneticHelper
      );
    }

    // Update pause overlay visibility
    const pauseBtn = document.getElementById('btn-pause-typing');
    if (pauseBtn) {
      pauseBtn.textContent = this.typing.timer.isPaused ? '▶ Resume' : 'Pause';
    }
    const pauseMask = document.getElementById('typing-paused-mask');
    if (pauseMask) {
      pauseMask.classList.toggle('hidden', !this.typing.timer.isPaused);
    }
  }

  private getFilteredPassages(): Passage[] {
    const q = this.libSearch.trim().toLowerCase();
    return this.getAllPassages().filter((p) => {
      if (this.libLang !== 'all' && p.language !== this.libLang) return false;
      if (this.libDiff !== 'all' && p.difficulty !== this.libDiff) return false;
      if (this.libSource === 'builtin' && p.isCustom) return false;
      if (this.libSource === 'custom' && !p.isCustom) return false;
      if (q) {
        const hay = `${p.title} ${p.category} ${p.text}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  private getFilteredHistory(): SessionResult[] {
    return this.db.getSessionsForProfile().filter((s) => {
      if (this.historyMode !== 'all' && s.mode !== this.historyMode) return false;
      if (this.historyLang !== 'all' && s.language !== this.historyLang) return false;
      return true;
    });
  }

  // ===================== RENDERING =====================
  private render(): void {
    const profile = this.db.getActiveProfile();
    const prefs = profile.preferences;
    const stats = this.db.getProfileStats(profile.id);

    const navItems: { id: NavView; icon: string; label: string }[] = [
      { id: 'dashboard', icon: '⊞', label: 'Dashboard' },
      { id: 'practice', icon: '⌨', label: 'Typing Practice' },
      { id: 'exam', icon: '⏱', label: 'Typing Exam' },
      { id: 'lessons', icon: '▤', label: 'Lessons' },
      { id: 'library', icon: '◫', label: 'Passage Library' },
      { id: 'history', icon: '↗', label: 'Results & History' },
      { id: 'profiles', icon: '◉', label: 'User Profiles' },
      { id: 'settings', icon: '⚙', label: 'Settings' },
    ];

    this.root.innerHTML = `
      <canvas id="ambient-bg-canvas" aria-hidden="true"></canvas>

      ${
        this.screen === 'title'
          ? this.renderWelcomeOverlay()
          : `<div class="app-shell">
        <aside class="sidebar ${this.mobileMenuOpen ? 'sidebar-open' : ''}">
          <div class="sidebar-brand">
            <div class="brand-logo">TM</div>
            <div class="brand-copy">
              <div class="brand-title">Typing Master Pro</div>
              <div class="brand-sub">Desktop Typing Tutor</div>
            </div>
            <button class="mobile-close-btn" id="btn-close-nav" aria-label="Close Menu">✕</button>
          </div>

          <button class="profile-pill" id="btn-sidebar-profile" title="Switch Profile">
            <span class="avatar-badge" style="background:${profile.avatarColor}">${escapeHtml(profile.name.slice(0, 2).toUpperCase())}</span>
            <span class="profile-pill-info">
              <span class="profile-pill-name">${escapeHtml(profile.name)}</span>
              <span class="profile-pill-meta">${stats.totalTests} tests · ${stats.bestWpm} best WPM</span>
            </span>
          </button>

          <nav class="sidebar-nav" aria-label="Main Navigation">
            ${navItems
              .map(
                (item) => `
              <button class="nav-item ${this.currentView === item.id ? 'active' : ''}" data-nav="${item.id}">
                <span class="nav-icon">${item.icon}</span>
                <span class="nav-label">${item.label}</span>
              </button>`
              )
              .join('')}
          </nav>

          <div class="sidebar-footer">
            <button class="icon-toggle-btn" id="btn-quick-theme" title="Toggle Light / Dark Theme">
              ${prefs.theme === 'dark' ? '☀ Light' : '☾ Dark'}
            </button>
            <button class="icon-toggle-btn ${prefs.ambientMusicEnabled ? 'active' : ''}" id="btn-quick-ambient" title="Toggle Ambient Focus Music">
              ${prefs.ambientMusicEnabled ? '♫ Music On' : '♫ Music Off'}
            </button>
          </div>
        </aside>

        <div class="main-column">
          <header class="mobile-topbar">
            <button class="mobile-menu-btn" id="btn-open-nav" aria-label="Open Navigation">☰</button>
            <span class="mobile-topbar-title">Typing Master Pro</span>
            <button class="mobile-theme-btn" id="btn-mobile-theme">${prefs.theme === 'dark' ? '☀' : '☾'}</button>
          </header>

          <main class="view-container">
            ${this.renderCurrentView()}
          </main>
        </div>
      </div>`
      }

      ${this.sessionResultModal ? this.renderSessionModal(this.sessionResultModal) : ''}
      ${this.reviewSession ? this.renderSessionModal(this.reviewSession, true) : ''}
      ${this.showAddPassageModal ? this.renderAddPassageModal() : ''}
      ${this.streakCelebrationDays !== null ? this.renderStreakCelebration() : ''}

      <div id="app-toast" class="toast ${this.toastMessage ? `toast-${this.toastType} toast-visible` : ''}">${escapeHtml(this.toastMessage)}</div>
    `;

    this.bgCanvas = document.getElementById('ambient-bg-canvas') as HTMLCanvasElement | null;
    this.syncAmbientCanvasSize();
    this.bindEvents();
    this.drawVisibleCharts();

    if (this.typing && (this.currentView === 'practice' || this.currentView === 'lessons' || (this.currentView === 'exam' && this.examStage === 'active'))) {
      this.updateTypingUI();
    }
  }

  private renderStreakCelebration(): string {
    const profile = this.db.getActiveProfile();
    const streak = calculatePracticeStreak(this.db.getSessionsForProfile(profile.id));
    const days = this.streakCelebrationDays ?? streak.currentStreak;
    const confetti = Array.from({ length: 28 }, (_, index) => `<i class="streak-confetti-piece piece-${index % 7}" style="--piece:${index};--delay:${index * 18}ms;--x:${(index - 14) * 19}px;--rot:${index * 93}deg;"></i>`).join('');
    return `
      <div class="streak-celebration-backdrop" role="dialog" aria-modal="true" aria-labelledby="streak-celebration-title">
        <div class="streak-confetti" aria-hidden="true">${confetti}</div>
        <section class="streak-celebration-card">
          <div class="streak-celebration-glow" aria-hidden="true"></div>
          <div class="streak-celebration-flame" aria-hidden="true"><svg viewBox="0 0 100 120" role="img"><path d="M53 4C57 27 34 31 39 53 27 43 24 35 27 24 9 43 5 62 12 82c7 22 23 34 41 34 23 0 39-17 39-39 0-21-14-39-39-73Z" fill="#ff8a00"/><path d="M53 55c2 12-9 17-6 29-7-5-10-12-8-20-9 10-10 23-3 32 5 7 12 10 20 8 13-3 19-16 14-28-3-8-10-14-17-21Z" fill="#ffd34e"/></svg></div>
          <div class="streak-celebration-kicker">DAILY GOAL COMPLETED</div>
          <div class="streak-celebration-number">${days}</div>
          <h2 id="streak-celebration-title">Day${days === 1 ? '' : 's'} Streak!</h2>
          <p>Your typing habit is getting stronger. Keep the rhythm going!</p>
          <div class="streak-celebration-week">${streak.week.map((day) => `<div class="${day.completed ? 'is-done' : ''} ${day.isToday ? 'is-today' : ''}"><span>${day.label}</span><i>${day.completed ? '✓' : '·'}</i></div>`).join('')}</div>
          <button class="btn btn-primary streak-celebration-continue" id="btn-close-streak-celebration">Continue practicing</button>
        </section>
      </div>
    `;
  }

  private renderWelcomeOverlay(): string {
    const profile = this.db.getActiveProfile();
    return `
      <div class="welcome-overlay" id="welcome-overlay">
        <div class="welcome-card">
          <div class="welcome-badge">OFFLINE DESKTOP EDITION · EN / हिन्दी / मराठी</div>
          <h1 class="welcome-title">Typing Master Pro</h1>
          <p class="welcome-desc">
            Build effortless speed and precision with real-time WPM telemetry, structured finger-placement lessons, timed examinations, and full Unicode Devanagari support.
          </p>
          <div class="welcome-features">
            <div class="wf-item"><strong>5-Char WPM Engine</strong><span>Live WPM, CPM, Accuracy & Consistency</span></div>
            <div class="wf-item"><strong>3 Languages</strong><span>English (IN), Hindi & Marathi InScript</span></div>
            <div class="wf-item"><strong>6 Exam Modes</strong><span>5 to 60 min auto-submit exams</span></div>
          </div>
          <div class="welcome-actions">
            <button class="btn btn-primary btn-lg" id="start-app-btn">Start Typing</button>
            <span class="welcome-profile-note">Active Profile: <strong>${escapeHtml(profile.name)}</strong></span>
          </div>
        </div>
      </div>
    `;
  }

  private renderCurrentView(): string {
    switch (this.currentView) {
      case 'dashboard':
        return this.renderDashboardView();
      case 'practice':
        return this.renderPracticeView();
      case 'exam':
        return this.renderExamView();
      case 'lessons':
        return this.renderLessonsView();
      case 'library':
        return this.renderLibraryView();
      case 'history':
        return this.renderHistoryView();
      case 'profiles':
        return this.renderProfilesView();
      case 'settings':
        return this.renderSettingsView();
    }
  }

  private renderDashboardView(): string {
    const profile = this.db.getActiveProfile();
    const stats = this.db.getProfileStats(profile.id);
    const recent = this.db.getSessionsForProfile(profile.id).slice(0, 5);
    const completedLessons = this.db.getCompletedLessonIds(profile.id).size;
    const streak = calculatePracticeStreak(this.db.getSessionsForProfile(profile.id));
    const streakProgress = (streak.todayCompleted ? 100 : Math.min(99, Math.round((streak.todayMinutes / streak.goalMinutes) * 100)));
    const nextMilestoneText = streak.nextMilestone
      ? `${Math.max(0, streak.nextMilestone - streak.currentStreak)} days to ${streak.nextMilestone}-day badge`
      : 'All streak milestones unlocked';

    return `
      <div class="view-header">
        <div>
          <h1 class="page-title">Welcome back, ${escapeHtml(profile.name)}</h1>
          <p class="page-subtitle">Track your typing accuracy, speed milestones, and daily practice streaks.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-primary" data-quick-nav="practice">⌨ Start Practice</button>
          <button class="btn btn-accent" data-quick-nav="exam">⏱ Take Exam</button>
        </div>
      </div>

      <section class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">Tests Completed</div>
          <div class="kpi-value">${stats.totalTests}</div>
          <div class="kpi-sub">${stats.practiceCount} practice · ${stats.examCount} exams · ${stats.lessonCount} lessons</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Average WPM</div>
          <div class="kpi-value accent-text">${stats.averageWpm}</div>
          <div class="kpi-sub">Standard 5-char word formula</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Average Accuracy</div>
          <div class="kpi-value success-text">${stats.averageAccuracy}%</div>
          <div class="kpi-sub">${stats.totalWordsTyped} total words typed</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Best WPM</div>
          <div class="kpi-value">${stats.bestWpm}</div>
          <div class="kpi-sub">${completedLessons}/${BUILTIN_LESSONS.length} lessons passed</div>
        </div>
      </section>

      <section class="card streak-card" aria-label="Daily practice streak">
        <div class="streak-topline">
          <div>
            <div class="streak-eyebrow">YOUR PRACTICE RHYTHM</div>
            <h2 class="streak-heading">${streak.currentStreak > 0 ? '🔥' : '🌱'} ${streak.currentStreak} day${streak.currentStreak === 1 ? '' : 's'} in a row</h2>
            <p class="streak-caption">A day counts after ${streak.goalMinutes} minutes of meaningful typing practice.</p>
          </div>
          <div class="streak-best"><span>PERSONAL BEST</span><strong>🏆 ${streak.longestStreak} days</strong></div>
        </div>
        <div class="streak-goal-row">
          <div class="streak-goal-copy"><strong>${streak.todayCompleted ? 'Daily goal complete' : `${Math.min(streak.todayMinutes, streak.goalMinutes)} / ${streak.goalMinutes} min today`}</strong><span>${streak.todayCompleted ? 'Nice work. Your practice day is secured.' : `${Math.max(0, streak.goalMinutes - streak.todayMinutes)} min left to complete today’s goal`}</span></div>
          <span class="streak-percent">${streakProgress}%</span>
        </div>
        <div class="streak-progress-track"><div class="streak-progress-fill ${streak.todayCompleted ? 'is-complete' : ''}" style="width:${streakProgress}%"></div></div>
        <div class="streak-week" aria-label="Last seven days practice activity">
          ${streak.week.map((day) => `<div class="streak-day ${day.completed ? 'is-done' : ''} ${day.isToday ? 'is-today' : ''}"><span>${day.label}</span><i title="${day.minutes} practice minutes">${day.completed ? '✓' : day.minutes > 0 ? '·' : '—'}</i></div>`).join('')}
        </div>
        <div class="streak-footer"><span>🏅 ${nextMilestoneText}</span><span>Longest streak: ${streak.longestStreak} days</span></div>
      </section>

      <div class="dashboard-split">
        <section class="card">
          <div class="card-header">
            <h2>Progress Overview</h2>
            <button class="btn btn-ghost btn-sm" data-quick-nav="history">Full Analytics →</button>
          </div>
          <div class="chart-wrap">
            <canvas id="dashboard-progress-chart"></canvas>
          </div>
        </section>

        <section class="card">
          <div class="card-header">
            <h2>Recent Activity</h2>
            <button class="btn btn-ghost btn-sm" data-quick-nav="lessons">Lessons →</button>
          </div>
          ${
            recent.length === 0
              ? `<div class="empty-state">
                  <p>No completed sessions yet.</p>
                  <button class="btn btn-primary btn-sm" data-quick-nav="practice">Start Your First Session</button>
                </div>`
              : `<div class="activity-list">
                  ${recent
                    .map(
                      (s) => `
                    <div class="activity-row" data-review-session="${s.id}">
                      <div class="activity-main">
                        <span class="badge badge-${s.mode}">${s.mode}</span>
                        <div>
                          <div class="activity-title">${escapeHtml(s.title)}</div>
                          <div class="activity-meta">${langLabel(s.language)} · ${formatDateShort(s.completedAt)}</div>
                        </div>
                      </div>
                      <div class="activity-metrics">
                        <strong>${s.wpm} WPM</strong>
                        <span>${s.accuracy}% acc</span>
                      </div>
                    </div>`
                    )
                    .join('')}
                </div>`
          }
        </section>
      </div>
    `;
  }

  private renderPracticeView(): string {
    const prefs = this.db.getActiveProfile().preferences;
    const allPassages = this.getAllPassages().filter(
      (p) => p.language === this.practiceLanguage
    );
    const activePassage =
      allPassages.find((p) => p.id === this.practicePassageId) ?? allPassages[0];

    return `
      <div class="view-header">
        <div>
          <h1 class="page-title">Typing Practice</h1>
          <p class="page-subtitle">Practice in English, Hindi, or Marathi with live accuracy and WPM telemetry.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-ghost" id="btn-pause-typing">⏸ Pause</button>
          <button class="btn btn-secondary" id="btn-restart-typing">↻ Restart</button>
          <button class="btn btn-primary" id="btn-finish-typing">✓ Finish</button>
        </div>
      </div>

      <section class="card controls-bar">
        <div class="control-group">
          <label for="sel-practice-lang">Language</label>
          <select id="sel-practice-lang">
            <option value="english" ${this.practiceLanguage === 'english' ? 'selected' : ''}>English (India)</option>
            <option value="hindi" ${this.practiceLanguage === 'hindi' ? 'selected' : ''}>हिन्दी (Hindi)</option>
            <option value="marathi" ${this.practiceLanguage === 'marathi' ? 'selected' : ''}>मराठी (Marathi)</option>
          </select>
        </div>

        <div class="control-group">
          <label for="sel-practice-level">Level</label>
          <select id="sel-practice-level">
            <option value="beginner" ${this.practiceLevel === 'beginner' ? 'selected' : ''}>Beginner</option>
            <option value="intermediate" ${this.practiceLevel === 'intermediate' ? 'selected' : ''}>Intermediate</option>
            <option value="advanced" ${this.practiceLevel === 'advanced' ? 'selected' : ''}>Advanced</option>
          </select>
        </div>

        <div class="control-group">
          <label for="sel-practice-diff">Difficulty</label>
          <select id="sel-practice-diff">
            <option value="easy" ${this.practiceDifficulty === 'easy' ? 'selected' : ''}>Easy</option>
            <option value="medium" ${this.practiceDifficulty === 'medium' ? 'selected' : ''}>Medium</option>
            <option value="difficult" ${this.practiceDifficulty === 'difficult' ? 'selected' : ''}>Difficult</option>
          </select>
        </div>

        <div class="control-group control-grow">
          <label for="sel-practice-passage">Passage</label>
          <select id="sel-practice-passage">
            ${allPassages
              .map(
                (p) =>
                  `<option value="${p.id}" ${p.id === activePassage?.id ? 'selected' : ''}>${escapeHtml(p.title)} (${p.difficulty})</option>`
              )
              .join('')}
          </select>
        </div>

        ${
          this.practiceLanguage !== 'english'
            ? `<label class="inline-check">
                <input type="checkbox" id="chk-devanagari-helper" ${prefs.devanagariPhoneticHelper ? 'checked' : ''} />
                <span>InScript Key Helper</span>
              </label>`
            : ''
        }
      </section>

      ${this.renderTypingWorkspace(prefs.showVisualKeyboard)}
    `;
  }

  private renderTypingWorkspace(showKeyboard: boolean, isExam = false): string {
    return `
      <section class="stats-strip">
        <div class="stat-pill"><span>WPM</span><strong id="stat-wpm">0</strong></div>
        <div class="stat-pill"><span>Accuracy</span><strong id="stat-acc">100%</strong></div>
        <div class="stat-pill"><span>CPM</span><strong id="stat-cpm">0</strong></div>
        <div class="stat-pill"><span>Errors</span><strong id="stat-err">0</strong></div>
        <div class="stat-pill"><span>Consistency</span><strong id="stat-cons">100%</strong></div>
        <div class="stat-pill ${isExam ? 'stat-pill-timer' : ''}" id="exam-timer-badge">
          <span>${isExam ? 'Remaining' : 'Elapsed'}</span>
          <strong id="stat-time">${this.typing?.timer.formatTime() ?? '00:00'}</strong>
        </div>
      </section>

      <div class="progress-track"><div class="progress-fill" id="typing-progress-fill" style="width:0%"></div></div>

      <section class="card typing-stage" id="typing-stage-box" tabindex="0">
        <div class="typing-stage-hint">
          <span>Click anywhere in the text box and start typing.</span>
          <span class="mono-meta">Words: <strong id="stat-words">0</strong></span>
        </div>
        <div class="typing-passage ${this.typing?.language !== 'english' ? 'devanagari-text' : ''}" id="typing-passage-display"></div>
        <textarea
          id="typing-hidden-input"
          class="typing-hidden-input"
          autocomplete="off"
          autocorrect="off"
          autocapitalize="off"
          spellcheck="false"
          aria-label="Typing input area"
        >${escapeHtml(this.typing?.typedText ?? '')}</textarea>
        <div class="typing-paused-mask hidden" id="typing-paused-mask">
          <div class="paused-box">
            <h3>Session Paused</h3>
            <button class="btn btn-primary" id="btn-resume-overlay">▶ Resume Typing</button>
          </div>
        </div>
      </section>

      ${
        showKeyboard
          ? `<section class="card keyboard-card" id="visual-keyboard-container"></section>`
          : ''
      }
    `;
  }

  private renderExamView(): string {
    if (this.examStage === 'active' && this.typing) {
      return `
        <div class="view-header">
          <div>
            <h1 class="page-title">${escapeHtml(this.typing.title)}</h1>
            <p class="page-subtitle">Examination in progress — timer will automatically submit when time expires.</p>
          </div>
          <div class="header-actions">
            <button class="btn btn-ghost" id="btn-pause-typing">⏸ Pause</button>
            <button class="btn btn-danger" id="btn-submit-exam-now">Submit Exam Now</button>
          </div>
        </div>
        ${this.renderTypingWorkspace(false, true)}
      `;
    }

    if (this.examStage === 'result' && this.lastExamResult) {
      const r = this.lastExamResult;
      return `
        <div class="view-header">
          <div>
            <h1 class="page-title">Examination Result</h1>
            <p class="page-subtitle">${escapeHtml(r.title)} · Completed ${formatDateShort(r.completedAt)}</p>
          </div>
          <div class="header-actions">
            <button class="btn btn-secondary" id="btn-exam-new">Configure New Exam</button>
            <button class="btn btn-primary" data-quick-nav="history">View History</button>
          </div>
        </div>

        <section class="card exam-result-hero">
          <div class="result-badge ${r.passed ? 'badge-pass' : 'badge-review'}">
            ${r.passed ? '✓ QUALIFIED' : 'KEEP PRACTICING'}
          </div>
          <div class="result-primary-metrics">
            <div class="rpm-box"><span>Net WPM</span><strong>${r.wpm}</strong></div>
            <div class="rpm-box"><span>Accuracy</span><strong>${r.accuracy}%</strong></div>
            <div class="rpm-box"><span>CPM</span><strong>${r.cpm}</strong></div>
            <div class="rpm-box"><span>Consistency</span><strong>${r.consistency}%</strong></div>
          </div>
          <div class="result-detail-grid">
            <div><span>Correct Characters</span><strong>${r.correctChars}</strong></div>
            <div><span>Incorrect Characters</span><strong>${r.incorrectChars}</strong></div>
            <div><span>Total Typed Words</span><strong>${r.totalTypedWords}</strong></div>
            <div><span>Time Elapsed</span><strong>${Math.round(r.elapsedSeconds)}s</strong></div>
          </div>
          ${this.renderMistakeListHtml(r)}
        </section>
      `;
    }

    const durations = [5, 10, 15, 20, 30, 60];
    return `
      <div class="view-header">
        <div>
          <h1 class="page-title">Typing Examination</h1>
          <p class="page-subtitle">Timed certification-style exams with automatic submission and detailed scoring.</p>
        </div>
      </div>

      <div class="exam-setup-grid">
        <section class="card">
          <h2>Exam Configuration</h2>
          <div class="form-section">
            <label class="form-label">Select Duration</label>
            <div class="duration-grid">
              ${durations
                .map(
                  (d) => `
                <button class="duration-btn ${this.examDurationMinutes === d ? 'active' : ''}" data-exam-dur="${d}">
                  <strong>${d}</strong><span>min</span>
                </button>`
                )
                .join('')}
            </div>
          </div>

          <div class="form-row-2">
            <div class="control-group">
              <label for="sel-exam-lang">Language</label>
              <select id="sel-exam-lang">
                <option value="english" ${this.examLanguage === 'english' ? 'selected' : ''}>English (India)</option>
                <option value="hindi" ${this.examLanguage === 'hindi' ? 'selected' : ''}>हिन्दी (Hindi)</option>
                <option value="marathi" ${this.examLanguage === 'marathi' ? 'selected' : ''}>मराठी (Marathi)</option>
              </select>
            </div>
            <div class="control-group">
              <label for="sel-exam-diff">Difficulty</label>
              <select id="sel-exam-diff">
                <option value="easy" ${this.examDifficulty === 'easy' ? 'selected' : ''}>Easy</option>
                <option value="medium" ${this.examDifficulty === 'medium' ? 'selected' : ''}>Medium</option>
                <option value="difficult" ${this.examDifficulty === 'difficult' ? 'selected' : ''}>Difficult</option>
              </select>
            </div>
          </div>

          <button class="btn btn-primary btn-lg full-width" id="btn-start-exam">
            Start ${this.examDurationMinutes}-Minute Examination
          </button>
        </section>

        <section class="card instructions-card">
          <h2>Examination Instructions</h2>
          <ul class="instructions-list">
            <li><strong>Standard 5-Char WPM:</strong> Calculated as <code>(Correct Characters / 5) / Minutes</code>.</li>
            <li><strong>Accuracy Formula:</strong> Calculated as <code>(Correct Characters / Total Typed Characters) × 100</code>.</li>
            <li><strong>Automatic Submission:</strong> Your exam submits automatically when the countdown timer reaches <code>00:00</code>.</li>
            <li><strong>Qualifying Benchmark:</strong> Aim for at least <strong>25 WPM</strong> with <strong>85%+ accuracy</strong>.</li>
            <li><strong>Unicode Support:</strong> Full Devanagari grapheme handling for Hindi and Marathi exams.</li>
          </ul>
        </section>
      </div>
    `;
  }

  private renderLessonsView(): string {
    const completedIds = this.db.getCompletedLessonIds();
    const active =
      BUILTIN_LESSONS.find((l) => l.id === this.activeLessonId) ?? BUILTIN_LESSONS[0];

    return `
      <div class="view-header">
        <div>
          <h1 class="page-title">Structured Typing Lessons</h1>
          <p class="page-subtitle">Master home-row posture, finger placement, combinations, numbers, and Devanagari.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-secondary" id="btn-restart-typing">↻ Restart Lesson</button>
        </div>
      </div>

      <div class="lessons-layout">
        <aside class="card lessons-sidebar">
          <div class="card-header">
            <h2>Curriculum (${completedIds.size}/${BUILTIN_LESSONS.length})</h2>
          </div>
          <div class="lesson-list">
            ${BUILTIN_LESSONS.map(
              (l) => `
              <button class="lesson-item ${l.id === active.id ? 'active' : ''}" data-lesson-id="${l.id}">
                <div class="lesson-num ${completedIds.has(l.id) ? 'done' : ''}">
                  ${completedIds.has(l.id) ? '✓' : l.order}
                </div>
                <div class="lesson-meta">
                  <div class="lesson-item-title">${escapeHtml(l.title)}</div>
                  <div class="lesson-item-sub">${escapeHtml(l.category)} · Goal ${l.targetWpm} WPM</div>
                </div>
              </button>`
            ).join('')}
          </div>
        </aside>

        <div class="lesson-main">
          <section class="card lesson-banner">
            <div>
              <div class="lesson-banner-cat">${escapeHtml(active.category)} · ${active.difficulty.toUpperCase()}</div>
              <h2>Lesson ${active.order}: ${escapeHtml(active.title)}</h2>
              <p class="finger-tip">🖐 <strong>Finger Guide:</strong> ${escapeHtml(active.fingerTip)}</p>
            </div>
            <div class="lesson-goals">
              <span>Target: <strong>${active.targetWpm} WPM</strong></span>
              <span>Accuracy: <strong>${active.targetAccuracy}%</strong></span>
            </div>
          </section>

          ${this.renderTypingWorkspace(true)}
        </div>
      </div>
    `;
  }

  private renderLibraryView(): string {
    const passages = this.getFilteredPassages();
    return `
      <div class="view-header">
        <div>
          <h1 class="page-title">Passage Library</h1>
          <p class="page-subtitle">Browse curated English, Hindi, and Marathi passages or add your own custom text.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-primary" id="btn-open-add-passage">+ Add Custom Passage</button>
        </div>
      </div>

      <section class="card controls-bar">
        <div class="control-group control-grow">
          <label for="inp-lib-search">Search Passages</label>
          <input type="text" id="inp-lib-search" placeholder="Search by title, topic, or text..." value="${escapeHtml(this.libSearch)}" />
        </div>
        <div class="control-group">
          <label for="sel-lib-lang">Language</label>
          <select id="sel-lib-lang">
            <option value="all" ${this.libLang === 'all' ? 'selected' : ''}>All Languages</option>
            <option value="english" ${this.libLang === 'english' ? 'selected' : ''}>English (IN)</option>
            <option value="hindi" ${this.libLang === 'hindi' ? 'selected' : ''}>हिन्दी (Hindi)</option>
            <option value="marathi" ${this.libLang === 'marathi' ? 'selected' : ''}>मराठी (Marathi)</option>
          </select>
        </div>
        <div class="control-group">
          <label for="sel-lib-diff">Difficulty</label>
          <select id="sel-lib-diff">
            <option value="all" ${this.libDiff === 'all' ? 'selected' : ''}>All Levels</option>
            <option value="easy" ${this.libDiff === 'easy' ? 'selected' : ''}>Easy</option>
            <option value="medium" ${this.libDiff === 'medium' ? 'selected' : ''}>Medium</option>
            <option value="difficult" ${this.libDiff === 'difficult' ? 'selected' : ''}>Difficult</option>
          </select>
        </div>
        <div class="control-group">
          <label for="sel-lib-src">Source</label>
          <select id="sel-lib-src">
            <option value="all" ${this.libSource === 'all' ? 'selected' : ''}>All</option>
            <option value="builtin" ${this.libSource === 'builtin' ? 'selected' : ''}>Built-in</option>
            <option value="custom" ${this.libSource === 'custom' ? 'selected' : ''}>Custom</option>
          </select>
        </div>
      </section>

      <div class="passage-grid">
        ${
          passages.length === 0
            ? `<div class="card empty-state"><p>No passages match your filter.</p></div>`
            : passages
                .map(
                  (p) => `
              <article class="card passage-card">
                <div class="passage-card-top">
                  <span class="badge badge-${p.difficulty}">${p.difficulty}</span>
                  <span class="badge badge-lang">${langLabel(p.language)}</span>
                  ${p.isCustom ? '<span class="badge badge-custom">Custom</span>' : ''}
                </div>
                <h3>${escapeHtml(p.title)}</h3>
                <p class="passage-preview ${p.language !== 'english' ? 'devanagari-text' : ''}">${escapeHtml(p.text.slice(0, 140))}${p.text.length > 140 ? '…' : ''}</p>
                <div class="passage-card-foot">
                  <span class="mono-meta">${splitGraphemes(p.text).length} chars</span>
                  <div class="passage-card-btns">
                    ${p.isCustom ? `<button class="btn btn-ghost btn-sm" data-delete-passage="${p.id}">Delete</button>` : ''}
                    <button class="btn btn-primary btn-sm" data-practice-passage="${p.id}">Practice →</button>
                  </div>
                </div>
              </article>`
                )
                .join('')
        }
      </div>
    `;
  }

  private renderHistoryView(): string {
    const filtered = this.getFilteredHistory();
    const stats = this.db.getProfileStats();

    return `
      <div class="view-header">
        <div>
          <h1 class="page-title">Results & History</h1>
          <p class="page-subtitle">Review completed practice runs, exams, progress charts, and mistake patterns.</p>
        </div>
      </div>

      <section class="card">
        <div class="card-header">
          <h2>Speed & Accuracy Over Time</h2>
          <span class="mono-meta">Avg ${stats.averageWpm} WPM · Best ${stats.bestWpm} WPM · ${stats.averageAccuracy}% Acc</span>
        </div>
        <div class="chart-wrap">
          <canvas id="history-progress-chart"></canvas>
        </div>
      </section>

      <section class="card controls-bar">
        <div class="control-group">
          <label for="sel-hist-mode">Mode</label>
          <select id="sel-hist-mode">
            <option value="all" ${this.historyMode === 'all' ? 'selected' : ''}>All Modes</option>
            <option value="practice" ${this.historyMode === 'practice' ? 'selected' : ''}>Practice</option>
            <option value="exam" ${this.historyMode === 'exam' ? 'selected' : ''}>Examination</option>
            <option value="lesson" ${this.historyMode === 'lesson' ? 'selected' : ''}>Lesson</option>
          </select>
        </div>
        <div class="control-group">
          <label for="sel-hist-lang">Language</label>
          <select id="sel-hist-lang">
            <option value="all" ${this.historyLang === 'all' ? 'selected' : ''}>All Languages</option>
            <option value="english" ${this.historyLang === 'english' ? 'selected' : ''}>English (IN)</option>
            <option value="hindi" ${this.historyLang === 'hindi' ? 'selected' : ''}>हिन्दी (Hindi)</option>
            <option value="marathi" ${this.historyLang === 'marathi' ? 'selected' : ''}>मराठी (Marathi)</option>
          </select>
        </div>
      </section>

      <section class="card table-card">
        ${
          filtered.length === 0
            ? `<div class="empty-state"><p>No history records found for this filter.</p></div>`
            : `<table class="data-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Mode</th>
                    <th>Title</th>
                    <th>Language</th>
                    <th>WPM</th>
                    <th>Accuracy</th>
                    <th>CPM</th>
                    <th>Errors</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  ${filtered
                    .map(
                      (s) => `
                    <tr>
                      <td>${formatDateShort(s.completedAt)}</td>
                      <td><span class="badge badge-${s.mode}">${s.mode}</span></td>
                      <td>${escapeHtml(s.title)}</td>
                      <td>${langLabel(s.language)}</td>
                      <td><strong>${s.wpm}</strong></td>
                      <td>${s.accuracy}%</td>
                      <td>${s.cpm}</td>
                      <td>${s.incorrectChars}</td>
                      <td><button class="btn btn-ghost btn-sm" data-review-session="${s.id}">Review</button></td>
                    </tr>`
                    )
                    .join('')}
                </tbody>
              </table>`
        }
      </section>
    `;
  }

  private renderProfilesView(): string {
    const profiles = this.db.getProfiles();
    const activeId = this.db.getActiveProfile().id;

    return `
      <div class="view-header">
        <div>
          <h1 class="page-title">User Profiles</h1>
          <p class="page-subtitle">Keep each typist's history, statistics, and preferences neatly separated.</p>
        </div>
      </div>

      <section class="card create-profile-card">
        <h2>Create New Profile</h2>
        <form id="form-create-profile" class="inline-form">
          <input type="text" id="inp-new-profile-name" placeholder="Enter profile display name (e.g. Aarav, Office Desk)" maxlength="40" required />
          <button type="submit" class="btn btn-primary">+ Create Profile</button>
        </form>
      </section>

      <div class="profiles-grid">
        ${profiles
          .map((p) => {
            const st = this.db.getProfileStats(p.id);
            const isActive = p.id === activeId;
            const isRenaming = this.renamingProfileId === p.id;
            return `
            <article class="card profile-card ${isActive ? 'profile-card-active' : ''}">
              <div class="profile-card-head">
                <span class="avatar-badge avatar-lg" style="background:${p.avatarColor}">${escapeHtml(p.name.slice(0, 2).toUpperCase())}</span>
                <div class="profile-card-title">
                  ${
                    isRenaming
                      ? `<form class="rename-form" data-rename-submit="${p.id}">
                          <input type="text" id="inp-rename-profile" value="${escapeHtml(p.name)}" maxlength="40" required />
                          <button type="submit" class="btn btn-primary btn-sm">Save</button>
                        </form>`
                      : `<h3>${escapeHtml(p.name)}</h3>`
                  }
                  <span class="mono-meta">${isActive ? '● Active Profile' : 'Local Profile'}</span>
                </div>
              </div>
              <div class="profile-card-stats">
                <div><span>Tests</span><strong>${st.totalTests}</strong></div>
                <div><span>Avg WPM</span><strong>${st.averageWpm}</strong></div>
                <div><span>Best WPM</span><strong>${st.bestWpm}</strong></div>
                <div><span>Accuracy</span><strong>${st.averageAccuracy}%</strong></div>
              </div>
              <div class="profile-card-actions">
                ${
                  isActive
                    ? `<span class="badge badge-pass">Current</span>`
                    : `<button class="btn btn-primary btn-sm" data-switch-profile="${p.id}">Switch</button>`
                }
                <button class="btn btn-ghost btn-sm" data-start-rename="${p.id}">Rename</button>
                ${
                  profiles.length > 1
                    ? `<button class="btn btn-ghost btn-sm danger-text" data-delete-profile="${p.id}">Delete</button>`
                    : ''
                }
              </div>
            </article>`;
          })
          .join('')}
      </div>
    `;
  }

  private renderSettingsView(): string {
    const prefs = this.db.getActiveProfile().preferences;
    return `
      <div class="view-header">
        <div>
          <h1 class="page-title">Settings</h1>
          <p class="page-subtitle">Personalise theme, typography, audio feedback, typing rules, and local backups.</p>
        </div>
      </div>

      <div class="settings-grid">
        <section class="card">
          <h2>Appearance & Typography</h2>
          <div class="setting-row">
            <div>
              <strong>Application Theme</strong>
              <p>Switch between crisp Light and low-glare Dark workspace.</p>
            </div>
            <div class="segmented">
              <button class="seg-btn ${prefs.theme === 'light' ? 'active' : ''}" data-set-theme="light">Light</button>
              <button class="seg-btn ${prefs.theme === 'dark' ? 'active' : ''}" data-set-theme="dark">Dark</button>
            </div>
          </div>

          <div class="setting-row">
            <div>
              <strong>Typing Passage Font Size (<span id="lbl-font-size">${prefs.fontSize}px</span>)</strong>
              <p>Adjust passage text legibility from 16px to 32px.</p>
            </div>
            <input type="range" id="rng-font-size" min="16" max="32" step="1" value="${prefs.fontSize}" />
          </div>

          <div class="setting-row">
            <div>
              <strong>Default Typing Language</strong>
              <p>Pre-selected language for Practice and Examinations.</p>
            </div>
            <select id="sel-default-lang">
              <option value="english" ${prefs.defaultLanguage === 'english' ? 'selected' : ''}>English (India)</option>
              <option value="hindi" ${prefs.defaultLanguage === 'hindi' ? 'selected' : ''}>हिन्दी (Hindi)</option>
              <option value="marathi" ${prefs.defaultLanguage === 'marathi' ? 'selected' : ''}>मराठी (Marathi)</option>
            </select>
          </div>
        </section>

        <section class="card">
          <h2>Audio & Typing Preferences</h2>
          <label class="setting-toggle">
            <div>
              <strong>Keystroke & Completion Sound Effects</strong>
              <p>Subtle mechanical click, error feedback, and finish chime.</p>
            </div>
            <input type="checkbox" id="chk-sound-enabled" ${prefs.soundEnabled ? 'checked' : ''} />
          </label>

          <label class="setting-toggle">
            <div>
              <strong>Ambient Focus Music</strong>
              <p>Soft, calm instrumental background loop while practicing.</p>
            </div>
            <input type="checkbox" id="chk-ambient-enabled" ${prefs.ambientMusicEnabled ? 'checked' : ''} />
          </label>

          <label class="setting-toggle">
            <div>
              <strong>Show Visual Finger Keyboard in Practice</strong>
              <p>Displays colour-coded finger placement below the typing box.</p>
            </div>
            <input type="checkbox" id="chk-show-vk" ${prefs.showVisualKeyboard ? 'checked' : ''} />
          </label>

          <label class="setting-toggle">
            <div>
              <strong>Built-in Devanagari InScript Key Helper</strong>
              <p>Map English QWERTY keys to Hindi/Marathi Devanagari automatically.</p>
            </div>
            <input type="checkbox" id="chk-dev-helper" ${prefs.devanagariPhoneticHelper ? 'checked' : ''} />
          </label>

          <label class="setting-toggle">
            <div>
              <strong>Strict Mode (Disable Backspace)</strong>
              <p>Train forward-only precision by locking backspace edits.</p>
            </div>
            <input type="checkbox" id="chk-strict-bs" ${prefs.strictBackspace ? 'checked' : ''} />
          </label>
        </section>

        <section class="card">
          <h2>Backup & Restore Data</h2>
          <p class="page-subtitle">Export all profiles, history, custom passages, and settings to a JSON file, or restore a previous backup.</p>
          <div class="backup-actions">
            <button class="btn btn-primary" id="btn-export-json">⬇ Download JSON Backup</button>
            <label class="btn btn-secondary file-btn">
              ⬆ Restore JSON Backup
              <input type="file" id="inp-import-json" accept="application/json,.json" hidden />
            </label>
          </div>
          <div class="danger-zone">
            ${
              this.pendingConfirmClear
                ? `<div class="confirm-inline">
                    <span>Clear all history for <strong>${escapeHtml(this.db.getActiveProfile().name)}</strong>?</span>
                    <button class="btn btn-danger btn-sm" id="btn-confirm-clear-history">Yes, Clear History</button>
                    <button class="btn btn-ghost btn-sm" id="btn-cancel-clear-history">Cancel</button>
                  </div>`
                : `<button class="btn btn-ghost danger-text" id="btn-clear-history">Clear Active Profile History</button>`
            }
          </div>
        </section>
      </div>
    `;
  }

  private renderMistakeListHtml(session: SessionResult): string {
    if (!session.mistakes || session.mistakes.length === 0) {
      return `<div class="perfect-banner">★ Zero mistakes recorded in this session!</div>`;
    }
    return `
      <div class="mistakes-section">
        <h3>Mistake Review (Top Character Errors)</h3>
        <div class="mistake-chips">
          ${session.mistakes
            .slice(0, 12)
            .map(
              (m) => `
            <div class="mistake-chip">
              <span class="mc-exp">${m.expected === ' ' ? 'Space' : escapeHtml(m.expected)}</span>
              <span class="mc-arrow">→</span>
              <span class="mc-typ">${m.typed === ' ' ? 'Space' : escapeHtml(m.typed)}</span>
              <span class="mc-cnt">×${m.count}</span>
            </div>`
            )
            .join('')}
        </div>
      </div>
    `;
  }

  private renderSessionModal(session: SessionResult, isHistoryReview = false): string {
    return `
      <div class="modal-backdrop" id="modal-session-backdrop">
        <div class="modal-card">
          <div class="modal-head">
            <div>
              <span class="badge badge-${session.mode}">${session.mode}</span>
              <h2>${escapeHtml(session.title)}</h2>
              <p class="mono-meta">${langLabel(session.language)} · ${formatDateShort(session.completedAt)}</p>
            </div>
            <button class="btn btn-ghost" id="btn-close-session-modal">✕</button>
          </div>

          ${
            typeof session.passed === 'boolean'
              ? `<div class="result-badge ${session.passed ? 'badge-pass' : 'badge-review'}">
                  ${session.passed ? '✓ TARGET ACHIEVED' : 'PRACTICE AGAIN TO HIT TARGET'}
                </div>`
              : ''
          }

          <div class="result-primary-metrics">
            <div class="rpm-box"><span>WPM</span><strong>${session.wpm}</strong></div>
            <div class="rpm-box"><span>Accuracy</span><strong>${session.accuracy}%</strong></div>
            <div class="rpm-box"><span>CPM</span><strong>${session.cpm}</strong></div>
            <div class="rpm-box"><span>Consistency</span><strong>${session.consistency}%</strong></div>
          </div>

          <div class="result-detail-grid">
            <div><span>Correct Chars</span><strong>${session.correctChars}</strong></div>
            <div><span>Errors</span><strong>${session.incorrectChars}</strong></div>
            <div><span>Typed Words</span><strong>${session.totalTypedWords}</strong></div>
            <div><span>Duration</span><strong>${session.elapsedSeconds}s</strong></div>
          </div>

          ${this.renderMistakeListHtml(session)}

          <div class="modal-foot">
            ${
              !isHistoryReview
                ? `<button class="btn btn-secondary" id="btn-modal-retry">↻ Try Again</button>`
                : ''
            }
            <button class="btn btn-primary" id="btn-modal-done">Close</button>
          </div>
        </div>
      </div>
    `;
  }

  private renderAddPassageModal(): string {
    return `
      <div class="modal-backdrop" id="modal-add-passage-backdrop">
        <div class="modal-card">
          <div class="modal-head">
            <h2>Add Custom Passage</h2>
            <button class="btn btn-ghost" id="btn-close-add-passage">✕</button>
          </div>
          <form id="form-add-passage" class="modal-form">
            <div class="control-group">
              <label for="inp-cp-title">Passage Title</label>
              <input type="text" id="inp-cp-title" placeholder="e.g. Legal Notice Draft or Hindi Essay" maxlength="80" required />
            </div>
            <div class="form-row-2">
              <div class="control-group">
                <label for="sel-cp-lang">Language</label>
                <select id="sel-cp-lang">
                  <option value="english">English (India)</option>
                  <option value="hindi">हिन्दी (Hindi)</option>
                  <option value="marathi">मराठी (Marathi)</option>
                </select>
              </div>
              <div class="control-group">
                <label for="sel-cp-diff">Difficulty</label>
                <select id="sel-cp-diff">
                  <option value="easy">Easy</option>
                  <option value="medium" selected>Medium</option>
                  <option value="difficult">Difficult</option>
                </select>
              </div>
            </div>
            <div class="control-group">
              <label for="inp-cp-text">Passage Text (English, Hindi, or Marathi)</label>
              <textarea id="inp-cp-text" rows="5" placeholder="Paste or type your practice passage here (minimum 10 characters)..." required></textarea>
            </div>
            <div class="modal-foot">
              <button type="button" class="btn btn-ghost" id="btn-cancel-add-passage">Cancel</button>
              <button type="submit" class="btn btn-primary">Save Passage</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // ===================== EVENT BINDING =====================
  private bindEvents(): void {
    document.getElementById('btn-close-streak-celebration')?.addEventListener('click', () => {
      this.streakCelebrationDays = null;
      this.render();
    });

    // Welcome start CTA
    document.getElementById('start-app-btn')?.addEventListener('click', () => {
      this.sound.unlock();
      this.screen = 'playing';
      this.render();
    });

    // Sidebar navigation
    this.root.querySelectorAll<HTMLElement>('[data-nav]').forEach((el) => {
      el.addEventListener('click', () => {
        this.sound.unlock();
        const target = el.dataset.nav as NavView;
        if (target) this.navigate(target);
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-quick-nav]').forEach((el) => {
      el.addEventListener('click', () => {
        this.sound.unlock();
        const target = el.dataset.quickNav as NavView;
        if (target) this.navigate(target);
      });
    });

    document.getElementById('btn-sidebar-profile')?.addEventListener('click', () => {
      this.navigate('profiles');
    });

    document.getElementById('btn-open-nav')?.addEventListener('click', () => {
      this.mobileMenuOpen = true;
      this.render();
    });
    document.getElementById('btn-close-nav')?.addEventListener('click', () => {
      this.mobileMenuOpen = false;
      this.render();
    });

    // Quick theme & ambient toggles
    const toggleTheme = async () => {
      this.sound.unlock();
      const cur = this.db.getActiveProfile().preferences.theme;
      await this.db.updatePreferences({ theme: cur === 'dark' ? 'light' : 'dark' });
      this.applyTheme();
      this.render();
    };
    document.getElementById('btn-quick-theme')?.addEventListener('click', () => void toggleTheme());
    document.getElementById('btn-mobile-theme')?.addEventListener('click', () => void toggleTheme());

    document.getElementById('btn-quick-ambient')?.addEventListener('click', async () => {
      this.sound.unlock();
      const cur = this.db.getActiveProfile().preferences.ambientMusicEnabled;
      const next = !cur;
      await this.db.updatePreferences({ ambientMusicEnabled: next });
      this.sound.setAmbientEnabled(next);
      this.render();
    });

    // Practice controls
    document.getElementById('sel-practice-lang')?.addEventListener('change', (e) => {
      this.practiceLanguage = (e.target as HTMLSelectElement).value as Language;
      this.selectMatchingPracticePassage();
      this.preparePracticeSession();
      this.render();
    });
    document.getElementById('sel-practice-level')?.addEventListener('change', (e) => {
      this.practiceLevel = (e.target as HTMLSelectElement).value as PracticeLevel;
      this.practiceDifficulty = levelToDifficulty(this.practiceLevel);
      this.selectMatchingPracticePassage();
      this.preparePracticeSession();
      this.render();
    });
    document.getElementById('sel-practice-diff')?.addEventListener('change', (e) => {
      this.practiceDifficulty = (e.target as HTMLSelectElement).value as Difficulty;
      this.practiceLevel = difficultyToLevel(this.practiceDifficulty);
      this.selectMatchingPracticePassage();
      this.preparePracticeSession();
      this.render();
    });
    document.getElementById('sel-practice-passage')?.addEventListener('change', (e) => {
      this.practicePassageId = (e.target as HTMLSelectElement).value;
      this.preparePracticeSession();
      this.render();
    });
    document.getElementById('chk-devanagari-helper')?.addEventListener('change', async (e) => {
      const checked = (e.target as HTMLInputElement).checked;
      await this.db.updatePreferences({ devanagariPhoneticHelper: checked });
      this.updateTypingUI();
    });

    // Typing stage focus & input
    const stageBox = document.getElementById('typing-stage-box');
    const hiddenInput = document.getElementById('typing-hidden-input') as HTMLTextAreaElement | null;
    stageBox?.addEventListener('click', () => {
      this.sound.unlock();
      this.focusTypingInput();
    });
    hiddenInput?.addEventListener('input', (e) => {
      this.handleTypingInput((e.target as HTMLTextAreaElement).value);
    });
    hiddenInput?.addEventListener('keydown', (e) => {
      this.handleDevanagariKeydown(e);
    });

    // Typing actions (Restart / Pause / Finish / Submit Exam)
    document.getElementById('btn-restart-typing')?.addEventListener('click', () => {
      if (this.currentView === 'lessons') {
        this.prepareLessonSession(this.activeLessonId);
      } else {
        this.preparePracticeSession();
      }
      this.render();
      this.focusTypingInput();
    });
    document.getElementById('btn-pause-typing')?.addEventListener('click', () => {
      if (!this.typing || !this.typing.started || this.typing.finished) return;
      if (this.typing.timer.isPaused) {
        this.typing.timer.resume();
        this.focusTypingInput();
      } else {
        this.typing.timer.pause();
      }
      this.updateTypingUI();
    });
    document.getElementById('btn-resume-overlay')?.addEventListener('click', () => {
      if (!this.typing) return;
      this.typing.timer.resume();
      this.updateTypingUI();
      this.focusTypingInput();
    });
    document.getElementById('btn-finish-typing')?.addEventListener('click', () => {
      if (this.typing && this.typing.typedText.length > 0) {
        void this.finishCurrentTypingSession(false);
      } else {
        this.showToast('Type at least a few characters before finishing.', 'info');
      }
    });
    document.getElementById('btn-submit-exam-now')?.addEventListener('click', () => {
      void this.finishCurrentTypingSession(false);
    });

    // Exam setup controls
    this.root.querySelectorAll<HTMLElement>('[data-exam-dur]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.examDurationMinutes = Number(btn.dataset.examDur) || 5;
        this.render();
      });
    });
    document.getElementById('sel-exam-lang')?.addEventListener('change', (e) => {
      this.examLanguage = (e.target as HTMLSelectElement).value as Language;
    });
    document.getElementById('sel-exam-diff')?.addEventListener('change', (e) => {
      this.examDifficulty = (e.target as HTMLSelectElement).value as Difficulty;
    });
    document.getElementById('btn-start-exam')?.addEventListener('click', () => {
      this.sound.unlock();
      this.startExamSession();
    });
    document.getElementById('btn-exam-new')?.addEventListener('click', () => {
      this.examStage = 'setup';
      this.lastExamResult = null;
      this.typing = null;
      this.render();
    });

    // Lessons selection
    this.root.querySelectorAll<HTMLElement>('[data-lesson-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.lessonId;
        if (id) {
          this.prepareLessonSession(id);
          this.render();
          this.focusTypingInput();
        }
      });
    });

    // Passage library filters & actions
    document.getElementById('inp-lib-search')?.addEventListener('input', (e) => {
      this.libSearch = (e.target as HTMLInputElement).value;
      this.render();
      const el = document.getElementById('inp-lib-search') as HTMLInputElement | null;
      el?.focus();
      el?.setSelectionRange(this.libSearch.length, this.libSearch.length);
    });
    document.getElementById('sel-lib-lang')?.addEventListener('change', (e) => {
      this.libLang = (e.target as HTMLSelectElement).value as Language | 'all';
      this.render();
    });
    document.getElementById('sel-lib-diff')?.addEventListener('change', (e) => {
      this.libDiff = (e.target as HTMLSelectElement).value as Difficulty | 'all';
      this.render();
    });
    document.getElementById('sel-lib-src')?.addEventListener('change', (e) => {
      this.libSource = (e.target as HTMLSelectElement).value as 'all' | 'builtin' | 'custom';
      this.render();
    });
    document.getElementById('btn-open-add-passage')?.addEventListener('click', () => {
      this.showAddPassageModal = true;
      this.render();
    });
    document.getElementById('btn-close-add-passage')?.addEventListener('click', () => {
      this.showAddPassageModal = false;
      this.render();
    });
    document.getElementById('btn-cancel-add-passage')?.addEventListener('click', () => {
      this.showAddPassageModal = false;
      this.render();
    });
    document.getElementById('form-add-passage')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = (document.getElementById('inp-cp-title') as HTMLInputElement).value;
      const language = (document.getElementById('sel-cp-lang') as HTMLSelectElement).value as Language;
      const difficulty = (document.getElementById('sel-cp-diff') as HTMLSelectElement).value as Difficulty;
      const text = (document.getElementById('inp-cp-text') as HTMLTextAreaElement).value;
      try {
        await this.db.addCustomPassage({ title, language, difficulty, text });
        this.showAddPassageModal = false;
        this.showToast('Custom passage saved to library!', 'success');
        this.render();
      } catch (err) {
        this.showToast((err as Error).message, 'error');
      }
    });

    this.root.querySelectorAll<HTMLElement>('[data-practice-passage]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.practicePassage;
        const found = this.getAllPassages().find((p) => p.id === id);
        if (found) {
          this.currentView = 'practice';
          this.preparePracticeSession(found);
          this.render();
          this.focusTypingInput();
        }
      });
    });
    this.root.querySelectorAll<HTMLElement>('[data-delete-passage]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.deletePassage;
        if (id) {
          await this.db.deleteCustomPassage(id);
          this.showToast('Custom passage removed.', 'info');
          this.render();
        }
      });
    });

    // History filters & mistake review
    document.getElementById('sel-hist-mode')?.addEventListener('change', (e) => {
      this.historyMode = (e.target as HTMLSelectElement).value as 'all' | 'practice' | 'exam' | 'lesson';
      this.render();
    });
    document.getElementById('sel-hist-lang')?.addEventListener('change', (e) => {
      this.historyLang = (e.target as HTMLSelectElement).value as Language | 'all';
      this.render();
    });
    this.root.querySelectorAll<HTMLElement>('[data-review-session]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.dataset.reviewSession;
        const found = this.db.getSessionsForProfile().find((s) => s.id === id);
        if (found) {
          this.reviewSession = found;
          this.render();
        }
      });
    });

    // Session & Review Modals
    const closeSessionModal = () => {
      this.sessionResultModal = null;
      this.reviewSession = null;
      this.render();
    };
    document.getElementById('btn-close-session-modal')?.addEventListener('click', closeSessionModal);
    document.getElementById('btn-modal-done')?.addEventListener('click', closeSessionModal);
    document.getElementById('btn-modal-retry')?.addEventListener('click', () => {
      this.sessionResultModal = null;
      if (this.currentView === 'lessons') this.prepareLessonSession(this.activeLessonId);
      else this.preparePracticeSession();
      this.render();
      this.focusTypingInput();
    });

    // Profiles
    document.getElementById('form-create-profile')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const inp = document.getElementById('inp-new-profile-name') as HTMLInputElement;
      try {
        const created = await this.db.createProfile(inp.value);
        this.applyTheme();
        this.showToast(`Switched to new profile "${created.name}".`, 'success');
        this.render();
      } catch (err) {
        this.showToast((err as Error).message, 'error');
      }
    });
    this.root.querySelectorAll<HTMLElement>('[data-switch-profile]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.switchProfile;
        if (!id) return;
        const p = await this.db.switchProfile(id);
        this.applyTheme();
        this.sound.setSfxEnabled(p.preferences.soundEnabled);
        this.sound.setAmbientEnabled(p.preferences.ambientMusicEnabled);
        this.showToast(`Active profile: ${p.name}`, 'success');
        this.render();
      });
    });
    this.root.querySelectorAll<HTMLElement>('[data-start-rename]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.renamingProfileId = btn.dataset.startRename ?? null;
        this.render();
      });
    });
    this.root.querySelectorAll<HTMLFormElement>('[data-rename-submit]').forEach((form) => {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const id = form.dataset.renameSubmit;
        const inp = form.querySelector('input') as HTMLInputElement | null;
        if (id && inp) {
          try {
            await this.db.renameProfile(id, inp.value);
            this.renamingProfileId = null;
            this.showToast('Profile renamed.', 'success');
            this.render();
          } catch (err) {
            this.showToast((err as Error).message, 'error');
          }
        }
      });
    });
    this.root.querySelectorAll<HTMLElement>('[data-delete-profile]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.deleteProfile;
        if (!id) return;
        try {
          await this.db.deleteProfile(id);
          this.applyTheme();
          this.showToast('Profile deleted.', 'info');
          this.render();
        } catch (err) {
          this.showToast((err as Error).message, 'error');
        }
      });
    });

    // Settings
    this.root.querySelectorAll<HTMLElement>('[data-set-theme]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const theme = btn.dataset.setTheme === 'dark' ? 'dark' : 'light';
        await this.db.updatePreferences({ theme });
        this.applyTheme();
        this.render();
      });
    });
    document.getElementById('rng-font-size')?.addEventListener('input', async (e) => {
      const size = Number((e.target as HTMLInputElement).value);
      const lbl = document.getElementById('lbl-font-size');
      if (lbl) lbl.textContent = `${size}px`;
      document.documentElement.style.setProperty('--typing-font-size', `${size}px`);
      await this.db.updatePreferences({ fontSize: size });
    });
    document.getElementById('sel-default-lang')?.addEventListener('change', async (e) => {
      const lang = (e.target as HTMLSelectElement).value as Language;
      await this.db.updatePreferences({ defaultLanguage: lang });
      this.practiceLanguage = lang;
      this.examLanguage = lang;
      this.showToast('Default language updated.', 'success');
    });
    document.getElementById('chk-sound-enabled')?.addEventListener('change', async (e) => {
      const val = (e.target as HTMLInputElement).checked;
      await this.db.updatePreferences({ soundEnabled: val });
      this.sound.setSfxEnabled(val);
    });
    document.getElementById('chk-ambient-enabled')?.addEventListener('change', async (e) => {
      const val = (e.target as HTMLInputElement).checked;
      await this.db.updatePreferences({ ambientMusicEnabled: val });
      this.sound.setAmbientEnabled(val);
    });
    document.getElementById('chk-show-vk')?.addEventListener('change', async (e) => {
      await this.db.updatePreferences({ showVisualKeyboard: (e.target as HTMLInputElement).checked });
    });
    document.getElementById('chk-dev-helper')?.addEventListener('change', async (e) => {
      await this.db.updatePreferences({
        devanagariPhoneticHelper: (e.target as HTMLInputElement).checked,
      });
    });
    document.getElementById('chk-strict-bs')?.addEventListener('change', async (e) => {
      await this.db.updatePreferences({ strictBackspace: (e.target as HTMLInputElement).checked });
    });

    // Backup & Restore
    document.getElementById('btn-export-json')?.addEventListener('click', () => {
      const json = this.db.exportBackupJson();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `typing-master-pro-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      this.showToast('Backup JSON downloaded.', 'success');
    });
    document.getElementById('inp-import-json')?.addEventListener('change', async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        await this.db.importBackupJson(text);
        this.applyTheme();
        this.showToast('Backup restored successfully!', 'success');
        this.render();
      } catch (err) {
        this.showToast((err as Error).message, 'error');
      }
    });
    document.getElementById('btn-clear-history')?.addEventListener('click', () => {
      this.pendingConfirmClear = true;
      this.render();
    });
    document.getElementById('btn-cancel-clear-history')?.addEventListener('click', () => {
      this.pendingConfirmClear = false;
      this.render();
    });
    document.getElementById('btn-confirm-clear-history')?.addEventListener('click', async () => {
      await this.db.clearProfileHistory();
      this.pendingConfirmClear = false;
      this.showToast('Active profile history cleared.', 'info');
      this.render();
    });
  }
}
