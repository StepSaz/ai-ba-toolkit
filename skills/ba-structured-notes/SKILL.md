---
name: ba-structured-notes
description: Use when the user has raw meeting notes, a transcript, or extracted text and needs source-grounded structured notes as the first Case 1 BA artifact before PRD work. This skill reads project context and source notes, preserves uncertainty, and does not create a PRD or user stories.
---

# BA Structured Notes

Turn messy source material into the first source-grounded working layer for the AI BA/PO Playbook route.

## Inputs

Read these files when available:

- `context.md`
- `decisions.md`
- `formats.md`
- raw notes, transcripts, or extracted text under `notes/` or another user-specified path

If source notes are not present or not identified, ask where they are before producing the artifact.

## Workflow

1. Read the reusable project context first.
2. Read the source notes and treat them as source material, not project context.
3. Extract only what is supported by the source and existing context.
4. Preserve contradictions and open questions instead of resolving them silently.
5. Suggest `decisions.md` updates, but do not edit files unless the user asks.

## Output Contract

Produce structured notes with these sections:

- Facts from source
- Decisions
- Assumptions
- Contradictions
- Open questions
- Risks
- Scope candidates
- Candidate requirements
- Suggested `decisions.md` updates

Use lightweight source anchors when the source has a clear speaker, timestamp, quote, or line reference. Skip anchors for obvious shared context.

## Gotchas

- Do not invent names, dates, metrics, policy thresholds, or decisions.
- Do not write a PRD draft.
- Do not turn assumptions into facts.
- Do not smooth over conflicts between stakeholders.
- Do not update `context.md` from raw notes directly; structured notes come first.
- Keep open policy or legal questions visible.

## Done Means

The user can review contradictions and open questions, update `decisions.md`, and then move to the PRD draft step.
