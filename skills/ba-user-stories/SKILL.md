---
name: ba-user-stories
description: Use when the user has a reviewed PRD draft and structured notes and needs 3-5 source-grounded MVP user stories for Case 1 - for example "write the MVP user stories from the reviewed PRD", "напиши стори по PRD", "разбей PRD на user stories". Creates stories with Given-When-Then acceptance criteria and INVEST review, without implementation details or test cases. Not for a PRD that has not passed ba-source-review-gate, test cases, or dev tasks.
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

## Revision Discipline

When the user asks to change one section, item, or wording in an existing draft, patch that part and keep the rest as it is. Rewrite the whole artifact only when the user asks for a new version, when most sections change, or when the sources make the current draft materially wrong. If the scope of the change is unclear, show the smallest replacement snippet and ask before rewriting.

## Gotchas

- Do not write test cases.
- Do not include implementation details. Acceptance criteria describe observable behavior, not the steps a developer takes.
- Do not write "works correctly" or "is handled properly" without saying what correct looks like.
- Do not force a non-functional requirement into every story. Add one only where a PRD constraint affects that story; if unsure, ask.
- Keep story titles short and in user terms. A title that packs several branch conditions or an internal mechanism is a sign the story needs splitting.
- Do not create more than 5 stories unless the user explicitly asks.
- Do not invent actors, systems, or policies not present in the PRD or structured notes.
- Do not bypass the review gate after stories.

## Validation

Before returning the artifact, check that:

- every story traces to the reviewed PRD draft;
- each story has Given-When-Then acceptance criteria;
- no story contains test cases or implementation detail;
- NFR references appear only where a global PRD constraint affects that story;
- the set has 3-5 stories and ends with the INVEST self-review.

## Trigger Tests

Should trigger:

- "Create the MVP user stories from the reviewed PRD draft."
- "The PRD passed the review gate - write 3-5 stories with acceptance criteria."

Should not trigger:

- "Draft the PRD from these structured notes." That is `ba-prd-draft`.
- "Write test cases for these stories." Out of scope for the Case 1 route.

## Done Means

The story set is ready for `ba-source-review-gate` and then a human BA final pass.

---
Canonical source: [AI BA/PO Playbook](https://sazanavets.cc/toolkit/)
Author: [Stepan Sazanavets](https://sazanavets.cc/)
More practical AI for BA/PO: [@psyreq](https://t.me/psyreq)
