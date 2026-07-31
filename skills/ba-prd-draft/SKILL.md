---
name: ba-prd-draft
description: Use when the user has reviewed structured notes and needs the Case 1 compact PRD draft for the smallest useful product increment. This skill reads context, decisions, formats, and structured notes, keeps open questions open, and does not create user stories.
---

# BA PRD Draft

Create a compact, source-grounded PRD draft from reviewed structured notes.

## Inputs

Read these files when available:

- `context.md`
- `decisions.md`
- `formats.md`
- reviewed structured notes under `artifacts/structured-notes/` or another user-specified path
- original source notes when needed for traceability checks

If structured notes are missing or not reviewed, stop and ask whether to create or review them first.

## Workflow

1. Read project context, decisions, and artifact formats.
2. Read the reviewed structured notes as the source of truth.
3. Create the smallest useful product increment, not a full methodology document.
4. Keep unresolved questions open.
5. Keep assumptions explicit.
6. End by telling the user to run the source review gate before writing stories.

## Output Contract

Produce a PRD draft with these sections:

- Product overview
- Target users
- Problem
- Key value
- MVP scope
- Out of scope
- Feature requirements
- Non-functional requirements
- Dependencies
- Success metrics
- Open questions before build
- Traceability notes

## Gotchas

- Do not close open questions by guessing.
- Do not add implementation details.
- Do not create user stories in this step.
- Do not expand into personas, journey maps, implementation phases, or test plans unless the user explicitly asks.
- Do not make success metrics more precise than the source supports.
- Keep out-of-scope items visible when they prevent scope creep.

## Validation

Before returning the artifact, check that:

- every requirement traces to the reviewed structured notes;
- open questions from the structured notes are still open, not silently answered;
- success metrics are no more precise than the source supports;
- no user stories and no implementation detail appear in the output.

## Trigger Tests

Should trigger:

- "Build a PRD draft from the reviewed structured notes in `artifacts/structured-notes/`."
- "I have reviewed structured notes for the refund flow - draft the MVP PRD."

Should not trigger:

- "Turn this transcript into structured notes." That is `ba-structured-notes`.
- "Write the user stories for this PRD." That is `ba-user-stories`, after the review gate.

## Done Means

The PRD draft is ready for `ba-source-review-gate` before any story work starts.

---
Canonical source: [AI BA/PO Playbook](https://sazanavets.cc/toolkit/)
Author: [Stepan Sazanavets](https://sazanavets.cc/)
More practical AI for BA/PO: [@psyreq](https://t.me/psyreq)
