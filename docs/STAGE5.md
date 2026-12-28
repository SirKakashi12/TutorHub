# Stage 5: Testing, performance, and schedule conflicts

## Automated tests

TutorHub uses Jest with the `jest-expo` preset and React Native Testing Library. Tests cover session filtering, schedule overlap rules, distance calculations, SessionCard rendering and interaction, and SessionsScreen loading/error states.

Run the suite with `npm test`, then check types with `npx tsc --noEmit`.

## Schedule conflict detection

`hasConflict(candidate, bookedSessions)` returns the first other session on the same day whose time overlaps the candidate. The strict comparisons mean sessions that meet exactly at a start/end boundary are allowed. The booking form explains a conflict and allows the student to continue, while the sessions list marks conflicting options.

## GitHub Actions CI (F22)

The workflow in `.github/workflows/ci.yml` runs for pushes to `main` and pull requests targeting `main`. It installs the project dependencies, runs the automated tests, and runs TypeScript checking. A failure in either check fails the workflow, helping catch regressions before changes are merged. Unit tests mock app data and hooks, so they do not need Supabase credentials.
