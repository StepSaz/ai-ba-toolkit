---
name: ba-source-review-gate
description: Use after a PRD draft or user stories are created in the AI BA/PO Playbook route and the user needs a source-grounded review before moving to the next step - for example "review this PRD against the structured notes", "проверь стори по источникам", "run the source review gate". Checks unsupported claims, assumptions, ambiguity, hallucinations, contradictions, scope creep, and story quality when relevant. Not for drafting a PRD or stories, and not for code review.
---

# BA Source Review Gate

Review a draft BA artifact against its source material before the route moves forward.

## Inputs

Read these files when available:

- `context.md`
- `decisions.md`
- `formats.md`
- the draft artifact under review
- source material for that artifact

Use the right source set:

- PRD draft review: structured notes plus original notes when needed.
- User stories review: reviewed PRD draft plus structured notes.

If the draft artifact or its source material is missing, ask for the missing path before reviewing.

## Workflow

1. Read the draft artifact.
2. Read the source material.
3. Compare claims in the artifact against the sources.
4. Find problems before rewriting.
5. Produce findings by severity.
6. Produce required changes.
7. Produce a revised artifact only after the findings.
8. State whether the artifact is ready for BA final pass.

## Review Checks

Check for:

- unsupported claims
- ambiguous wording
- unmarked assumptions
- hallucinations
- unresolved contradictions
- missing open questions
- scope creep
- implementation detail
- missing traceability

When reviewing user stories, also check:

- INVEST
- Given-When-Then structure
- no test cases
- no forced NFR references

## Output Contract

Return:

- Critical findings
- Important findings
- Minor findings
- Required changes
- Revised artifact
- Ready for BA final pass: yes/no

## Gotchas

- Do not rewrite before listing findings. A rewrite first hides what was wrong and the user cannot judge the fixes.
- Do not approve an artifact with unsupported claims.
- Do not hide unresolved questions by rewording them. A contradiction written around in careful prose is still a contradiction.
- An "I don't know" from the user does not close a finding. Keep it open and restate what is at stake.
- In the revised artifact, change only what the findings require. Rewriting untouched sections turns a review into a new draft that nobody reviewed.
- Do not expand scope while revising.
- Do not make the source sound more certain than it is.
- Do not treat this gate as a replacement for human BA judgment.

## Validation

Before returning the review, check that:

- findings come before the revised artifact;
- every finding points at a specific claim in the draft and its source status;
- findings are grouped by severity, not merged into one list;
- the revised artifact introduces no new scope;
- the go/no-go decision is stated explicitly.

## Trigger Tests

Should trigger:

- "Review this PRD draft against the structured notes before I write stories."
- "Run the source review gate on these user stories."

Should not trigger:

- "Create the PRD draft." That is `ba-prd-draft`.
- "Review my code." Out of scope for this skill.

## Done Means

The user has a focused review list, a revised artifact, and a clear go/no-go decision for the next route step.

---
Canonical source: [AI BA/PO Playbook](https://sazanavets.cc/toolkit/)
Author: [Stepan Sazanavets](https://sazanavets.cc/)
More practical AI for BA/PO: [@psyreq](https://t.me/psyreq)
