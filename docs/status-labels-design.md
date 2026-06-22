# Status label unification

Date: 2026-06-22

## Decision

Use one product maturity label across the current public surface:

- English: `Alpha · v0.1`
- Russian: `Альфа · v0.1`

Keep `to be delivered` as the only chapter availability label. It applies only to Agentic BA and does not describe the maturity of the whole Playbook.

Remove competing maturity and progress terms from current product copy:

- `Early Access`
- `Ранний доступ`
- `WIP`
- `Work in progress`
- `In progress`
- `В работе`

## Scope

Update the current shipped surface and its supporting contract:

- cover badge and metadata;
- navigation group labels;
- current EN and RU chapter copy;
- downloadable workflow files and scorecards;
- `README.md` and `docs/current-state.md`;
- smoke-test descriptions and assertions that describe the current product.

Do not rename historical planning files or rewrite archived planning documents. Existing filenames such as `early-access-scorecard.md` remain stable to avoid breaking download links.

## Result

Users see one answer to "What stage is this product at?": Alpha. Agentic BA separately and clearly says that it is not delivered yet. No other public status vocabulary competes with those two meanings.

## Verification

- Search active files for removed terms, excluding historical planning documents and stable filenames.
- Confirm EN and RU communicate the same status model.
- Run `node tests/smoke.mjs`.
- Run `git diff --check`.
