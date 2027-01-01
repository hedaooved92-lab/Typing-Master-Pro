# Changelog

## Daily Practice Streak Update

- Added a real daily practice streak calculator based on saved typing sessions.
- Added a five-minute daily practice goal, current and longest streak counters, a seven-day activity strip, and milestone tracking (3/7/14/30/60/100 days).
- Added automated unit test cases for short-session exclusion, accumulated practice time, streak continuation, and longest streak calculation.
- Updated the source TypeScript and the shipped browser bundle so the feature is available when the existing app is launched.
- Updated README documentation with the streak rules.

The streak is a practice habit indicator, not a login streak. No push notifications or pressure-based reminders were added.

## Streak Celebration Animation

- Added a full-screen daily-goal celebration with an animated orange flame, bouncing streak count, seven-day activity strip, and confetti burst.
- The celebration triggers only when a saved typing session newly completes the five-minute daily goal; it does not trigger on app launch or on every later session that day.
- Added reduced-motion support and a close/continue action.
