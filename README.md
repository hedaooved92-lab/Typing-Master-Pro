# Typing Master Pro

A complete, offline-first desktop-style typing tutor application supporting **English (India)**, **Hindi (हिन्दी)**, and **Marathi (मराठी)** with real-time WPM/CPM/Accuracy telemetry, structured finger-placement lessons, timed examinations, passage library, multi-profile management, and Light/Dark themes.

## Features
- **Dashboard**: Total tests completed, Average WPM, Average Accuracy, Best WPM, interactive HTML5 Canvas progress overview chart, recent activity, quick-start buttons, and a daily practice streak tracker with a 7-day activity view and milestones.
- **Typing Practice**: English, Hindi, and Marathi passages across Beginner/Intermediate/Advanced levels and Easy/Medium/Difficult tiers; live WPM, Accuracy, CPM, Errors, Consistency, and Elapsed Time; character-by-character highlighting; Restart & Pause; optional built-in Devanagari InScript keyboard helper.
- **Typing Examination**: 5, 10, 15, 20, 30, and 60-minute timed exams with instructions, live countdown timer, automatic submission on expiry, and comprehensive result screen with mistake breakdown.
- **Lessons**: 12 progressive lessons covering home-row, top/bottom rows, letter combinations, capitals & punctuation, numbers & symbols, speed drills, and Hindi/Marathi basics with a colour-coded visual finger-placement keyboard.
- **Passage Library**: Search and filter built-in or custom passages by language and difficulty, and add/delete custom passages.
- **Results & History**: Persistent session history, dual-axis WPM & Accuracy progress chart, and per-session mistake review modal.
- **User Profiles & Settings**: Separate history and preferences per profile; Light/Dark themes, adjustable passage font size (16–32px), Web Audio mechanical keystroke SFX + optional ambient focus music, strict backspace mode, and JSON backup/restore.


## Daily Practice Streaks (new)
- A practice day is earned after **5 accumulated minutes** of saved typing sessions that each contain at least 60 seconds and 30 correct characters. Merely opening the app or instantly finishing a test does not count.
- The dashboard shows the current streak, longest streak, today's goal progress, and the last seven calendar days. When a saved session first completes the daily goal, a flame-and-confetti celebration appears with the streak count and weekly activity strip.
- Milestone badges are tracked at 3, 7, 14, 30, 60, and 100 consecutive days.
- Dates use the computer's local calendar day. The current streak remains active through the day after the most recent completed practice day, so a user can complete today's goal later.
- Streaks are calculated from saved session history and remain local to each profile.

## Typing Engine Formulas
- **WPM (5-character standard)**: `WPM = (Correct Characters / 5) / Time in Minutes`
- **Accuracy**: `Accuracy = (Correct Characters / Total Typed Characters) * 100`
- **CPM**: `CPM = Correct Characters / Time in Minutes`
- **Unicode & Devanagari**: Grapheme-cluster segmentation (`Intl.Segmenter` with combining-mark/virama fallback) accurately evaluates Devanagari matras and conjuncts.

## Running Automated Tests
```bash
NODE_PATH=/home/sandbox/node_modules /home/sandbox/node_modules/.bin/vitest run tests/typing.test.ts
```
