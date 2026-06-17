# AI BA Playbook

Early access (v0.1) of a bilingual (EN/RU) playbook for business analysts and product owners who already use AI but do it through disconnected chats, repeated context, and inconsistent output.

It shows Stepan Sazanavets' real working system through copyable artifacts, a measured workflow, and honest field notes - not a finished methodology.

## Product shape

A dependency-free static site with two surfaces:

1. **Cover** - the approved dark Warsaw pixel-art hero, kept as the entry page and visual identity.
2. **Learning app-shell** - after *Start Playbook* you enter a utilitarian reader: a fixed left sidebar (chapters, maturity statuses, progress, language) and a focused reader capped at 800px. On mobile it becomes a sticky top bar with an off-canvas menu and a clear next-step action.

State (language, current chapter, completed chapters) persists in `localStorage`. Chapters are non-linear - any chapter is one click away.

## The Start Here route

One complete route, finishable in a 60–90 minute sitting:

> Create an AI-ready project → fill a minimal reusable context pack → add real meeting notes/transcript → produce intermediate notes → create a PRD slice → create user stories → run source review gates → revise and BA final pass → score it with five checks.

Start Here also includes a compact guided lab for the self-service refund demo: raw notes → intermediate notes → PRD slice → user stories, with checkpoint text before the full downloads.

### First artifact: why intermediate notes

Gemini, Claude, and the local agents converged on the same correction: raw meeting notes should not jump straight to a final-looking artifact. The Alpha route now creates an intermediate source-grounded layer first: facts, decisions, assumptions, contradictions, open questions, risks, scope candidates, and candidate requirements. That layer feeds a compact PRD slice, and the reviewed PRD slice feeds user stories with INVEST checks.

## Chapter maturity

- **Works now:** Start Here, Build Your AI Workspace, AI-Aware Templates, Check the Output, Resources
- **Draft:** Feed It Real Work, BA Workflows, Real Cases
- **Coming next:** Agentic BA (direction only - no claim of mature evaluation capability)

## Downloads

Verified working artifacts under `downloads/`, each grounded in a real source:

| File | Source |
| --- | --- |
| `init-workspace-prompt.md` | `personal-os-linkedin-series/03_init_prompt.md`, post 251 |
| `context-template.md` | the init prompt + `ai-context.md` system |
| `formats.md` | the init prompt's `formats.md` block + `business-analysis-artifacts` |
| `meeting-notes-to-intermediate-notes-prompt-en.md` | the English first-step workflow prompt |
| `meeting-notes-to-intermediate-notes-prompt-ru.md` | the Russian first-step workflow prompt |
| `intermediate-notes-to-prd-prompt-en.md` | the English PRD-slice workflow prompt |
| `intermediate-notes-to-prd-prompt-ru.md` | the Russian PRD-slice workflow prompt |
| `prd-to-user-stories-prompt-en.md` | the English user-story workflow prompt |
| `prd-to-user-stories-prompt-ru.md` | the Russian user-story workflow prompt |
| `source-review-gate-prompt-en.md` | the English artifact-neutral review gate |
| `source-review-gate-prompt-ru.md` | the Russian artifact-neutral review gate |
| `demo-context.md`, `demo-meeting-notes.md`, `demo-intermediate-notes.md`, `demo-prd-slice.md`, `demo-user-stories.md` | the self-service refund input-output demo chain |
| `early-access-scorecard.md` | the five checks from the product design |

## Source policy

- No invented templates and no unsupported maturity claims.
- Every quantitative claim links its source. The `~17.5h → ~5.75h (~67%)` documentation cycle is Stepan's measured result on one tuned workflow, sourced from [post 197](https://t.me/psyreq/197) - not a guaranteed outcome.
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

The smoke suite verifies downloads against their source signatures (malformed, empty, truncated, or reordered files fail), the app-shell structure, the chapter model and maturity statuses, bilingual sourced content, copy support, persistence keys, required source links, and that the old generic content is gone.

## Deployment

Dependency-free static site deployed as its own Netlify project and reverse-proxied from the canonical production URL: `https://sazanavets.cc/toolkit`.
