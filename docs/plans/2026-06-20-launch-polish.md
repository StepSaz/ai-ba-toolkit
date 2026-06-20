# Launch Polish Implementation Plan

**Goal:** Finish the release controls and mobile cover polish defined in `docs/specs/2026-06-20-launch-polish-design.md` without changing chapter content or the approved hero asset.

## Task 1: Lock the behavior with smoke contracts

**File:** `tests/smoke.mjs`

1. Replace the old scorecard milestone assertion with checks that the completion milestone keeps Share and has no scorecard navigation action.
2. Add checks for the cover header Chapters control and its chapter-browser wiring.
3. Add checks for localized reset labels, confirmation, progress storage clearing, Start Here restoration, and language preservation.
4. Add checks that Score Case 1 hides its completion action after all seven route chapters are complete.
5. Add checks for the approved RU copy and the 390px mobile hero crop/shade.
6. Run `node tests/smoke.mjs` and confirm the new checks fail for the missing behavior.

## Task 2: Implement the cover controls and reset

**Files:** `index.html`, `app.js`, `styles.css`

1. Add a compact header Chapters button beside the existing language switch.
2. Add a hidden Start over action below the cover actions.
3. Add bilingual labels and confirmation copy.
4. Show reset only when Case 1 has progress or the current chapter is beyond Start Here.
5. On confirmed reset, clear stored current/completed state, restore Start Here, preserve language, update the cover, and remain on it.

## Task 3: Simplify completion and polish the cover

**Files:** `app.js`, `styles.css`

1. Remove the scorecard navigation button from the completion milestone.
2. Hide Mark done on Score Case 1 once all seven route chapters are complete.
3. Remove `Сделал` and the requested RU introductory phrase.
4. At mobile width, position the hero at `86% center` and apply the approved denser shade.
5. Run `node tests/smoke.mjs`, `node --check app.js`, and `git diff --check`.

## Task 4: Review and browser QA

1. Request a focused code review against the approved design and address concrete findings.
2. Run local desktop EN/RU flows for Chapters, reset cancel/confirm, and completed Score Case 1.
3. Check a 390px mobile viewport for character visibility, readable copy, and no horizontal overflow.

## Task 5: Publish and verify production

1. Commit the verified implementation on the feature branch.
2. Push the feature branch and fast-forward `main` through the normal GitHub/Netlify flow.
3. Wait for the Netlify production deploy to become ready.
4. Repeat the critical E2E checks on `https://sazanavets.cc/toolkit/`.
