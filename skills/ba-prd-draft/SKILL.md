---
name: ba-prd-draft
description: Use when the user has reviewed structured notes and needs the Case 1 compact PRD draft for the smallest useful product increment - for example "draft the PRD from these structured notes", "набросай PRD", "сделай PRD draft". Reads context, decisions, formats, and structured notes, keeps open questions open, and does not create user stories. Not for raw notes (use ba-structured-notes) or reviewing a draft (use ba-source-review-gate).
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

## Size

Match the draft to the input. Thin structured notes produce a short PRD: a few sentences per section and "TBD - see Open questions" where the source has nothing. Full depth only when the notes are rich or the user asks for it.

## Revision Discipline

When the user asks to change one section, item, or wording in an existing draft, patch that part and keep the rest as it is. Rewrite the whole artifact only when the user asks for a new version, when most sections change, or when the sources make the current draft materially wrong. If the scope of the change is unclear, show the smallest replacement snippet and ask before rewriting.

## Gotchas

- Do not close open questions by guessing. A guessed answer in a PRD reads like a decision and reaches development as one.
- Scope boundaries, priorities, and success metrics are decisions, not facts. When the structured notes leave one open or contradict each other, list it under Open questions before build - never resolve it by hedging in prose.
- Do not add implementation details.
- Do not create user stories in this step.
- Do not expand a short set of notes into personas, journey maps, implementation phases, or test plans unless the user explicitly asks. A long PRD built from thin notes hides which parts are sourced.
- Do not make success metrics more precise than the source supports. "Faster onboarding" does not become "30% faster onboarding".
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
