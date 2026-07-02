---
name: ba-user-stories
description: Use when the user has a reviewed PRD draft and structured notes and needs 3-5 source-grounded MVP user stories for Case 1. This skill creates stories with Given-When-Then acceptance criteria and INVEST review, without implementation details or test cases.
---

# BA User Stories

Turn a reviewed PRD draft into a small MVP story set grounded in the PRD and structured notes.

## Inputs

Read these files when available:

- `context.md`
- `decisions.md`
- `formats.md`
- reviewed PRD draft under `artifacts/prd/` or another user-specified path
- structured notes under `artifacts/structured-notes/`

If the PRD draft has not passed source review, stop and recommend `ba-source-review-gate` first.

## Workflow

1. Read context, decisions, formats, PRD draft, and structured notes.
2. Identify the MVP user flow from the reviewed PRD.
3. Create 3-5 user stories.
4. Add Given-When-Then acceptance criteria to each story.
5. Mark dependencies and open questions explicitly.
6. Run an INVEST self-review after the stories.
7. End by telling the user to run the source review gate again before the BA final pass.

## Output Contract

For each story include:

- Story title
- User story statement
- Acceptance criteria in Given-When-Then form
- Dependencies
- Open questions
- Optional NFR references only when directly relevant

End with:

- INVEST self-review
- Recommended next step

## Gotchas

- Do not write test cases.
- Do not include implementation details.
- Do not force a non-functional requirement into every story.
- Do not create more than 5 stories unless the user explicitly asks.
- Do not invent actors, systems, or policies not present in the PRD or structured notes.
- Do not bypass the review gate after stories.

## Done Means

The story set is ready for `ba-source-review-gate` and then a human BA final pass.
