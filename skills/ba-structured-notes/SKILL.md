---
name: ba-structured-notes
description: Use when the user has raw meeting notes, a transcript, or extracted text and needs source-grounded structured notes as the first Case 1 BA artifact before PRD work - for example "turn this transcript into structured notes", "разбери заметки со встречи", "сделай structured notes". Reads project context and source notes and preserves uncertainty. Not for a PRD draft (use ba-prd-draft) or user stories (use ba-user-stories).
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

## Size

Match the output to the source. A short note produces short structured notes. If a section has nothing supported by the source, write "None found" instead of padding it with generic items.

## Gotchas

- Do not invent names, dates, metrics, policy thresholds, or decisions. A guessed threshold in structured notes is copied into the PRD and then into acceptance criteria as if a stakeholder had said it.
- Do not write a PRD draft. The agent tends to jump straight to a PRD because the notes look like requirements; structured notes come first so contradictions are reviewed before anything is specified.
- Do not turn assumptions into facts. If the source says "probably" or "we think", the item goes under Assumptions, not Facts.
- Do not smooth over conflicts between stakeholders. Two people wanting different things is a finding for Contradictions, not a compromise to write in prose.
- A stakeholder answer of "I don't know" is not a resolution. Keep the item under Open questions and say what is at stake.
- Do not update `context.md` from raw notes directly; structured notes come first.
- Keep open policy or legal questions visible.

## Validation

Before returning the artifact, check that:

- every fact, decision, and requirement candidate traces to the source or existing context;
- assumptions and open questions are in their own sections, not mixed into facts;
- contradictions from the source are still visible;
- no PRD, user stories, or invented thresholds appear in the output.

## Trigger Tests

Should trigger:

- "Turn the transcript in `notes/` into structured notes."
- "Here are raw stakeholder notes - preserve contradictions and open questions."

Should not trigger:

- "Create a PRD draft from these reviewed structured notes." That is `ba-prd-draft`.

## Done Means

The user can review contradictions and open questions, update `decisions.md`, and then move to the PRD draft step.

---
Canonical source: [AI BA/PO Playbook](https://sazanavets.cc/toolkit/)
Author: [Stepan Sazanavets](https://sazanavets.cc/)
More practical AI for BA/PO: [@psyreq](https://t.me/psyreq)
