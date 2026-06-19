# Final Release Design

Date: 2026-06-19

## Goal

Make the product structure honest and release-ready without changing the approved hero or the existing chapter content.

## Sidebar structure

The sidebar has three semantic groups:

1. Case 1 contains chapters 01-07. These are the only chapters that participate in progress, completion marks, and the `0-7 of 7` counter.
2. Agentic BA stays outside Case 1 and keeps the `to be delivered` status. It cannot be completed.
3. Reference materials contain Real cases and Resources. They have no chapter numbers, completion marks, or completion actions.

Reference navigation must not add chapter IDs to persisted completion state. Real cases can continue to Resources without marking anything complete. Resources has no completion action.

## Cover attribution

Add one compact inline attribution below the existing cover note. It must not be a card or a fixed overlay.

English:

`Made by Stepan Sazanavets · June 2026 · @psyreq`

Russian:

`Сделал Степан Сазанавец · июнь 2026 · канал @psyreq`

The author name links to `https://sazanavets.cc/`. The channel links to `https://t.me/psyreq`.

## Responsive behavior

The attribution stays in normal document flow below the cover note. On mobile it wraps naturally without overlapping the browser toolbar or cover actions.

The sidebar group labels and reference links must fit the existing off-canvas menu at 390px width without horizontal overflow.

## Acceptance criteria

- Only Case 1 chapters 01-07 display numbered progress indices and completion marks.
- Agentic BA remains visibly separate and cannot be completed.
- Real cases and Resources appear under a separate bilingual reference heading without numbers.
- Reference pages never show a mark-done action and never change progress or persisted completion state.
- The Case 1 completion milestone appears only on Score Case 1, never on Agentic BA or reference pages.
- The cover shows localized author, date, portfolio, and channel attribution in EN and RU.
- All existing chapter content and the approved hero remain unchanged.
- `node tests/smoke.mjs`, `node --check app.js`, and `git diff --check` pass.
- Desktop and 390px mobile browser checks show no overlap, clipping, horizontal overflow, or console errors.
