# Launch Polish Design

Date: 2026-06-20

## Goal

Remove redundant completion controls, make navigation and progress reset available from the cover, tighten Russian cover copy, and keep the character visible in the mobile hero.

## Cover controls

- Add a compact `Chapters` / `Главы` button to the top cover toolbar beside the language switch.
- Keep the existing large `Browse chapters` / `Открыть главы` action in the main cover content.
- Show `Start over` / `Начать заново` below the main cover actions only when progress exists or the current chapter is beyond Start Here.
- Reset requires localized confirmation.
- Confirming reset clears the stored current chapter and completed Case 1 chapters, returns the current chapter to Start Here, keeps the selected language, updates the cover CTA, and stays on the cover.

## Completion controls

- Remove the `Open the scorecard` / `Открыть scorecard` button from the Case 1 completion milestone.
- Keep the share action and completion message.
- On Score Case 1, show `Mark done` / `Отметить готово` only before Case 1 is complete.
- After all seven Case 1 chapters are complete, hide the mark-done action.

## Russian cover copy

- The Russian author line starts with `Степан Сазанавец`; it does not show `Сделал`.
- The Russian cover note starts with `Заводим AI-ready проект`; it does not include `Начинаем с самого сложного`.
- English cover copy remains unchanged.

## Mobile hero

- Keep `assets/hero-warsaw-office.png` unchanged.
- At mobile width, use `object-position: 86% center` so the character is visible, matching the AI BA Playbook card on the portfolio site.
- Use the same denser left-to-right mobile shade as the portfolio card to preserve text contrast while revealing the character.

## Acceptance criteria

- Header Chapters opens the same chapter browser as the existing large action.
- Reset is hidden with no progress, visible with progress, cancellable, and clears progress only after confirmation.
- Completion milestone has no scorecard navigation button.
- Score Case 1 has no mark-done action after `7 of 7`.
- RU cover omits `Сделал` and `Начинаем с самого сложного`; EN remains unchanged.
- At 390px width, the character is visible, copy remains readable, and the page has no horizontal overflow.
- Approved hero asset and chapter content remain unchanged.
- `node tests/smoke.mjs`, `node --check app.js`, and `git diff --check` pass.
