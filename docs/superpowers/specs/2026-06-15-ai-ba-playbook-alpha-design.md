# AI BA Playbook Alpha Product Design

Date: 2026-06-15
Status: superseded and updated on 2026-06-16 after product review

## Current Decision

The Alpha is a practical learning product for BAs and Product Owners, not a brochure. The implemented surface is:

1. A dark Warsaw pixel-art cover / entry page.
2. A learning app-shell after Start Playbook: sidebar chapter navigation, maturity statuses, local progress, language switch, Home / Cover navigation, and a focused reader.

The core activation route is:

```text
meeting notes or transcript
  -> intermediate notes
  -> PRD slice
  -> user stories
  -> source-grounded AI review gate
  -> BA final pass
  -> five-check scorecard
```

The earlier first-artifact decision is no longer active. Alpha must not teach a final-looking document as the first artifact from raw notes. The first required artifact is now **Intermediate Notes**:

- facts from source;
- decisions;
- assumptions;
- contradictions;
- open questions;
- risks;
- scope candidates;
- candidate requirements;
- suggested `decisions.md` updates.

## Product Promise

Turn messy meeting notes into intermediate notes, a PRD slice, and user stories in one working session, using reusable project context and explicit review gates.

## Audience

Primary users are mid-to-senior BAs and Product Owners who already use AI but struggle with repeated context, disconnected chats, inconsistent artifacts, and weak review discipline.

Explicit non-users:

- complete AI beginners looking for a general introduction;
- engineering teams looking for a deep agent harness course;
- people looking only for a large prompt library;
- teams expecting a mature enterprise methodology.

## UX Shape

Keep:

- approved pixel-art cover and visual identity;
- bilingual EN/RU experience;
- static site constraints;
- local-only progress via `localStorage`;
- copyable and downloadable Markdown artifacts.

Avoid:

- long brochure reading as the main experience;
- hidden progress;
- unsupported maturity claims;
- artifact jumps that make the model appear more certain than the source.

## Chapter Map

- Start Here: complete Alpha route plus a compact guided lab that shows raw notes -> intermediate notes -> PRD slice -> user stories before the download cards.
- Build Your AI Workspace: folder, context, decisions, formats, portable agent entry files.
- Feed It Real Work: notes, transcripts, voice/video/PDF as input pipelines.
- BA Workflows: measured field workflow and warnings about review effort.
- AI-Aware Templates: working prompts and artifact formats.
- Check the Output: five-check scorecard.
- Agentic BA: future direction only.
- Real Cases: raw-input workflow, Kesha, CV Hero, and this Playbook as field notes.
- Resources: small curated source list.

## Demo Requirement

The first public demo case is self-service refunds and must include:

- an inline guided lab in Start Here with short before/after excerpts and checkpoints;
- `demo-context.md`;
- `demo-meeting-notes.md`;
- `demo-intermediate-notes.md`;
- `demo-prd-slice.md`;
- `demo-user-stories.md`.

## Review Gate

The AI review gate is artifact-neutral and source-grounded. It checks unsupported claims, ambiguity, unmarked assumptions, possible hallucinations, unresolved contradictions, missing open questions, scope creep, implementation detail, and story quality when the artifact contains stories.
