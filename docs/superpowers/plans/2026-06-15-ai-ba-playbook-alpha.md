# AI BA Playbook Alpha Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Maintain the Alpha as a bilingual learning app whose Start Here route turns meeting notes or transcripts into intermediate notes, a PRD slice, and user stories, with source-grounded review gates.

**Architecture:** Dependency-free static site. `index.html` provides the cover and app-shell. `app.js` owns bilingual chapter data and rendering. `downloads/` contains portable Markdown artifacts. `tests/smoke.mjs` protects the product contract.

**Tech Stack:** HTML, CSS, vanilla JavaScript, Markdown downloads, Node.js smoke tests, Netlify static hosting.

---

## Current Contract

The Alpha route is:

```text
meeting notes/transcript
  -> intermediate notes
  -> PRD slice
  -> user stories
  -> source review gate
  -> BA final pass
  -> five-check scorecard
```

The route must stay visible in:

- cover metadata and lead copy;
- Start Here steps;
- prompt cards;
- demo downloads;
- BA Workflows chapter;
- README;
- smoke tests.

## Files

- `index.html`: cover, metadata, app-shell, canonical production URL.
- `app.js`: bilingual content, route steps, prompt bodies, chapter model, copy buttons, progress, Home / Cover nav.
- `styles.css`: visual system for cover, sidebar, reader, cards, prompt blocks, scorecards, responsive layout.
- `downloads/init-workspace-prompt.md`: portable project initialization prompt.
- `downloads/context-template.md`: minimal context pack.
- `downloads/formats.md`: Intermediate Notes, PRD, Use Case, User Story, PlantUML, Mermaid.
- `downloads/*prompt*.md`: bilingual workflow and source-review prompts.
- `downloads/demo-*.md`: self-service refund demo input-output chain.
- `downloads/alpha-scorecard.md`: five-check evaluation.
- `tests/smoke.mjs`: structural and content regression guard.
- `README.md`: product shape, route, downloads, tests, deployment.

## Task Checklist

- [x] Keep the approved pixel-art cover as the entry page.
- [x] Keep the learning app-shell with sidebar, maturity statuses, local progress, language switch, and Home / Cover nav.
- [x] Replace the old first artifact with Intermediate Notes.
- [x] Add prompt cards for notes to intermediate notes, intermediate notes to PRD slice, PRD slice to user stories, and source review gate.
- [x] Add demo context, raw notes, intermediate notes, PRD slice, and user stories.
- [x] Add a guided lab in Start Here so the demo reads as a short learning exercise before the downloadable files.
- [x] Update README and HTML metadata to the current route.
- [x] Extend smoke tests to protect the current route, current metadata, downloads, and old-route removal.
- [x] Run `node tests/smoke.mjs`.
- [x] Run `git diff --check`.
- [x] Browser-check the local preview after removing the production `<base>` tag so local QA loads local assets.

## Verification Commands

```bash
node tests/smoke.mjs
git diff --check
node -e 'const fs=require("fs"); for (const f of ["index.html","app.js","README.md","tests/smoke.mjs"]) console.log(f, fs.readFileSync(f,"utf8").includes("intermediate notes"))'
```

The smoke suite owns the old-route regression guard. Keep that guard broad enough to cover shipped surfaces, downloads, README, and these planning docs.

## 2026-06-17 Checkpoint

Current intermediate point is documented in `docs/superpowers/plans/2026-06-17-ai-ba-playbook-handoff.md`.
