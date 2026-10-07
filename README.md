# AI BA/PO Playbook

Early Access (v0.3) of a bilingual (EN/RU) playbook for business analysts and product owners who already use AI but do it through disconnected chats, repeated context, and inconsistent output.

It shows Stepan Sazanavets' real working system for creating an AI-ready project context, producing the first BA/PO artifacts, continuing the work without restarting from scratch, and turning repeated BA workflows into agent skills. v0.3 adds the complete Skills chapter on top of the v0.2 Skills Pack - not a finished agentic BA system.

## Product shape

A dependency-free static site with two surfaces:

1. **Cover** - the approved dark Warsaw pixel-art hero, kept as the entry page and visual identity.
2. **Learning app-shell** - after *Start Playbook* you enter a utilitarian reader: a fixed left sidebar (chapters, the single `to be delivered` marker, progress, language) and a focused reader capped at 800px. On mobile it becomes a sticky top bar with an off-canvas menu and a clear next-step action.

State (language, current chapter, completed chapters) persists in `localStorage`. Progress tracks the seven chapters of Case 1; Skills, Agentic BA, and the reference chapters stay outside that route. Skills can still be marked done and gets a tick in the sidebar, but it never changes the `x of 7` counter. Chapters are non-linear - any chapter is one click away. Working chapters do not show status badges; only Agentic BA is marked `to be delivered`.

The chapter map has a clear sequential route for Case 1, then a next-level section and reference chapters. Only the Case 1 chapters are numbered in the sidebar, so public copy refers to the later chapters by name, not by number:

- **Start Here** is **Case 1**: what the reader has at the end, who the route is for, a plain-words list decoding the terminology (AI project, agent, context, structured notes, PRD, MVP, user story, Given-When-Then, INVEST, review gate, agent skill), then prerequisites and the route map. It states that the first half is just an AI project, so a reader who came only for the setup can stop after Add Real Notes.
- The next six numbered chapters are the sequential steps of Case 1: workspace setup, add notes, create structured notes, create a PRD draft, create user stories, score the result.
- **Skills** is the next level after Case 1: turn a repeated BA workflow, examples, and corrections into a focused skill with a tested trigger and output contract. It is linked from Start Here, from the Skills Pack section, from the Case 1 completion milestone, and from the changelog.
- **Agentic BA** is not delivered yet. Its field notes place MCP in that future layer and show how to ask an agent to compare existing connectors, direct API access, and a custom MCP server before any setup.
- **Real cases** and **Resources** are reference chapters, not route steps.

## The Start Here route

Case 1 is the first complete route, finishable in a 60-90 minute sitting:

> Create an AI-ready project → fill a minimal reusable context pack → add real meeting notes/transcript → produce structured notes → create a PRD draft → create user stories → run source review gates → revise and BA final pass → score it with five checks.

Add Real Notes now stays focused on the input step: put real notes, a transcript, or extracted text into `notes/`. The self-service refund guided lab is split across the route: raw notes in Add Real Notes, then structured notes, PRD draft, and user stories in their own chapters.

Voice, video, and PDF can be transcribed or extracted by Codex as an optional preparation step. Case 1 itself starts from meeting notes, a transcript, or extracted text. The final scorecard includes an AI interview that compares the run with one concrete past task or saves it as the first personal baseline when no comparison exists.

### First artifact: why structured notes

Gemini, Claude, and the local agents converged on the same correction: raw meeting notes should not jump straight to a final-looking artifact. The Early Access route now creates a structured, source-grounded layer first: facts, decisions, assumptions, contradictions, open questions, risks, scope candidates, and candidate requirements. That layer feeds a compact PRD draft, and the reviewed PRD draft feeds user stories with INVEST checks.

## Skills Pack

Every step ships two ways:

- Prompts: copy into any capable chat - portable, no setup.
- Skills: drop into your agent (Codex, Claude Code, Cursor) so it runs the step from your project files without pasting.

The minimal Skills Pack includes `ba-structured-notes`, `ba-prd-draft`, `ba-user-stories`, and `ba-source-review-gate`. The Skills Pack packages the Case 1 steps as reusable agent skills - it is not the Agentic BA chapter, which stays to be delivered.

The Skills chapter is the next level after Case 1. It shows how to start from raw dictated stakeholder context, inspect a real workflow and its corrections, define triggers, inputs, sources of truth, workflow, output contract, gotchas, approval points, stop conditions, validation, and positive/non-trigger tests. Its drafting prompt ships as `downloads/workflow-to-skill-prompt-en.md` and `-ru.md`, like every other route prompt.

Every skill in the pack ships the same anatomy the chapter teaches, including a `Validation` section and `Trigger Tests` with both a positive and a non-trigger case, so `ba-structured-notes` can be read side by side with the walkthrough.

## Current state

See [`docs/current-state.md`](docs/current-state.md) for the launch-state summary: public naming, canonical URL, availability labels, cover promise, downloads, analytics, and known external checks.

## Chapter availability

All chapters are usable in Early Access except **Agentic BA**, which is marked `to be delivered` because it is still a direction, not a complete system.

## Downloads

Verified working artifacts under `downloads/`, each grounded in a real source:

| File | Source |
| --- | --- |
| `init-workspace-prompt.md` | `personal-os-linkedin-series/03_init_prompt.md`, post 251 |
| `context-template.md` | the init prompt + `ai-context.md` system |
| `formats.md` | the init prompt's `formats.md` block + `business-analysis-artifacts` |
| `meeting-notes-to-structured-notes-prompt-en.md` | the English first-step workflow prompt |
| `meeting-notes-to-structured-notes-prompt-ru.md` | the Russian first-step workflow prompt |
| `structured-notes-to-prd-prompt-en.md` | the English PRD-draft workflow prompt |
| `structured-notes-to-prd-prompt-ru.md` | the Russian PRD-draft workflow prompt |
| `prd-to-user-stories-prompt-en.md` | the English user-story workflow prompt |
| `prd-to-user-stories-prompt-ru.md` | the Russian user-story workflow prompt |
| `source-review-gate-prompt-en.md` | the English artifact-neutral review gate |
| `source-review-gate-prompt-ru.md` | the Russian artifact-neutral review gate |
| `demo-context.md`, `demo-meeting-notes.md`, `demo-structured-notes.md`, `demo-prd-draft.md`, `demo-user-stories.md` | the self-service refund input-output demo chain |
| `early-access-scorecard.md` | the English five-check scorecard and personal benchmark interview |
| `early-access-scorecard-ru.md` | the Russian five-check scorecard and personal benchmark interview |

## Source policy

- No invented templates and no unsupported readiness or availability claims.
- Every quantitative claim links its source. The `~17.5h → ~5.75h (~67%)` documentation cycle is the measured result on one tuned workflow, sourced from [post 197](https://t.me/psyreq/197) - not a guaranteed outcome.
- Russian copy is written in Stepan's natural voice, not translated corporate English.

## Local preview

```bash
python3 -m http.server 4173
```

Open `http://localhost:4173`.

## Tests

```bash
node tests/smoke.mjs
git diff --check
```

The smoke suite verifies downloads against their source signatures (malformed, empty, truncated, or reordered files fail), the app-shell structure, chapter availability, bilingual sourced content, copy support, persistence keys, required source links, public naming, and that the old generic content is gone.

## Deployment

Dependency-free static site deployed from GitHub to Netlify:

- GitHub source: `https://github.com/StepSaz/ai-ba-toolkit` (private)
- Production branch: `main`
- Netlify project: `ai-ba-toolkit-stepan`
- Build command: none
- Publish directory: `.`
- Canonical production URL: `https://sazanavets.cc/toolkit/`

Manual Netlify CLI deploys were used during launch prep. Going forward, production changes should be committed and pushed to `main` so Netlify deploys from GitHub.
