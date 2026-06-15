# AI BA Playbook: Alpha

An early-access, bilingual (EN/RU) playbook for business analysts and product owners who already use AI but do it through disconnected chats, repeated context, and inconsistent output.

It shows Stepan Sazanavets' real working system through copyable artifacts, a measured workflow, and honest field notes — not a finished methodology.

## Product shape

A dependency-free static site with two surfaces:

1. **Cover** — the approved dark Warsaw pixel-art hero, kept as the entry page and visual identity.
2. **Learning app-shell** — after *Start Playbook* you enter a utilitarian reader: a fixed left sidebar (chapters, maturity statuses, progress, language) and a focused reader capped at 800px. On mobile it becomes a sticky top bar with an off-canvas menu and a clear next-step action.

State (language, current chapter, completed chapters) persists in `localStorage`. Chapters are non-linear — any chapter is one click away.

## The Start Here route

One complete route, finishable in a 60–90 minute sitting:

> Create an AI-ready project → fill a minimal reusable context pack → add real meeting notes/transcript → produce one review-ready **BRD** → score it with five checks.

### First artifact: why BRD (not user stories)

Gemini, used as a product critic, argued for User Stories / a PRD slice as the first artifact because they are more atomic and easier to validate. We kept **BRD** because it is the artifact that genuinely flows from raw meeting notes — it is the *first* step of Stepan's measured workflow (`Meeting Notes → BRD → Research → PRD → Use Cases → User Stories`). User stories sit at the *end* of that chain; producing them straight from raw notes would skip the real workflow and contradict the "garbage in, garbage out" lesson the Playbook teaches. Gemini's point is honored by keeping the User Story template + INVEST review checklist prominent in the library (inside `formats.md`) and showing the full chain in **BA Workflows**.

## Chapter maturity (honest Alpha status)

- **Works now:** Start Here, AI-Aware Templates, Check the Output, Resources
- **Early access:** Build Your AI Workspace, Feed It Real Work, BA Workflows, Real Cases
- **Coming next:** Agentic BA (direction only — no claim of mature evaluation capability)

## Downloads

Verified working artifacts under `downloads/`, each grounded in a real source:

| File | Source |
| --- | --- |
| `init-workspace-prompt.md` | `personal-os-linkedin-series/03_init_prompt.md`, post 251 |
| `context-template.md` | the init prompt + `ai-context.md` system |
| `formats.md` | the init prompt's `formats.md` block + `business-analysis-artifacts` |
| `brd-template.md` | `business-analysis-artifacts/templates/brd.md`, canonical 9-section order |
| `meeting-notes-to-brd-prompt-en.md` | the English Start Here workflow prompt |
| `meeting-notes-to-brd-prompt-ru.md` | the Russian Start Here workflow prompt |
| `alpha-scorecard.md` | the five checks from the product design |

## Source policy

- No invented templates and no unsupported maturity claims.
- Every quantitative claim links its source. The measured `~17.5h → ~5.75h (~67%)` documentation cycle is from [post 197](https://t.me/psyreq/197).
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

Dependency-free static site prepared for Netlify. Recommended production URL: `https://toolkit.sazanavets.cc/`. Deploy this folder as its own Netlify site, then add `toolkit.sazanavets.cc` as the custom domain; the portfolio at `sazanavets.cc` can link to it.
