# AI BA Playbook - Early Access polish handoff (2026-06-18)

Review brief for a second pass (Codex). Scope of this session: content polish, Alpha -> Early Access rebrand, draft-chapter completeness, deep-links, completion milestone, prerequisites, and Umami analytics. All changes are in the working tree and NOT yet committed/deployed (prod still serves the previous build).

## Contract
- `node tests/smoke.mjs` -> 77 checks, all PASS (was 71 at session start; 6 added this session).
- `git diff --check` -> clean.
- Hard rules respected: only hyphen `-`, no em dash `—` in shipped files (app.js/index.html/styles.css); no `ChatGPT`/`Codex CLI`/`Claude.ai` aliases; bilingual EN/RU parity; no PersonalOS/iGaming in shipped surface.

## What changed

### 1. i18n bug fix (guided lab)
`renderLab` hardcoded English panel labels ("Source / input", "Prompt / action", "Output / check", "Open or copy ..."). Moved to `UI.en/ru.lab`; RU now localized. RU lab title/eyebrow translated.

### 2. Alpha -> Early Access rebrand
- Cover badge + meta: "Alpha 0.1" -> "Early Access · v0.1".
- Chapter maturity key renamed `early-access` -> `draft` (STATUS, UI.status, CSS). Cover badge keeps its own `early-access` style token. Labels unchanged: Works now / Draft / Coming next.
- Body copy: "Alpha route/slice/step/scorecard" -> "Early Access ..." / "(step N)"; honesty notes + changelog updated.
- Download file `alpha-scorecard.md` -> `early-access-scorecard.md` (git mv + all refs in app.js, README, smoke.mjs, file H1). Downloads prose ("Alpha route/workflow") updated.
- Tests 120 and 124 updated to match.

### 3. Draft-chapter completeness
- New real case **AI Coach** card (EN+RU), grounded in t.me/psyreq/204 (Perplexity Space -> custom GPT "Alice" with Notion memory; +4kg, +10-20kg over six months; honest single-user limit).
- **Context is infrastructure** card got a source link (t.me/psyreq/129), so all four cards are sourced.
- **BA workflows**: added a bridge line clarifying the Use Cases timed rows are part of the wider cycle, not the Early Access slice (template still in formats.md).
- **Build your AI workspace** promoted `draft` -> `works-now` (README maturity list updated). Now 5/9 works-now.
- **Feed it real work**: deliberately left self-directed (no demo-loop CTA) per product owner decision.
- Post 251 relabeled "Init prompt (post 251)" / "Init-промпт (пост 251)" (real post title is "Волшебная ИИ таблетка").

### 4. Cover + onboarding
- Cover lead tightened (EN+RU).
- Cover button "Browse the map" -> "Browse chapters" / "Открыть главы".
- **Before you start** prerequisites block in Start Here (EN+RU): paid Claude or OpenAI plan or API credits; Codex or Claude Code in a terminal with install commands; empty folder + optional GitHub; browser-chat fallback. Install facts verified against official sources (github.com/openai/codex, github.com/anthropics/claude-code).
- **Split-screen tip** in Start Here (EN+RU).

### 5. App-shell interactivity
- **Deep links**: hash routing. `#<chapter-id>` opens the app directly at that chapter; back/forward and shareable chapter links work. `goTo`/`enterApp`/`showCover` + `hashchange` listener + init-from-hash.
- **Feedback hook**: persistent sidebar-foot link "Early access - report an issue" -> @psyreq (EN+RU).
- **Completion milestone**: when all 9 chapters are done, a banner shows on the reader: congrats + "Open the scorecard" (data-goto check-output) + "Share the playbook" (Web Share API, clipboard fallback to https://sazanavets.cc/toolkit) + invite line to @psyreq. Bilingual.

### 6. Repo setup
- Added root `CLAUDE.md` and `AGENTS.md` (reviewer brief, <=40 lines) so Codex/Claude Code orient on the project, source policy, and the smoke contract.

### 7. Umami analytics
- `cloud.umami.is/script.js` in `<head>`, `data-website-id="5d3ce0a0-38a2-44be-848b-90ec95996c8d"` (sazanavets.cc property).
- `track()` helper (no-op until script loads). Custom events: `open-app`, `chapter` {chapter, lang}, `download` {file, chapter}, `copy-prompt` {title, chapter}, `share` {chapter}, `route-complete`.
- App-shell is one pageview; use the `chapter` event for the funnel, not pageviews.

## Still open (pre-launch, owner's call)
1. Commit + `netlify deploy --prod` (prod still on the old build).
2. Live smoke on https://sazanavets.cc/toolkit: copy buttons (clipboard needs https), Web Share, hash deep-links, and that relative `downloads/*.md` + `assets/*` resolve under the `/toolkit` reverse proxy. Confirm Umami receives events in the realtime dashboard.
3. OG preview: og:image is the 1.9MB hero PNG; consider a dedicated 1200x630.
4. Accessibility quick pass (amber/muted contrast, focus states, reader focus management).

## Review lens for Codex
Per CLAUDE.md: focused second-opinion critic, not a redesigner. Verify source policy (every quantitative claim sourced), EN/RU parity on all the new blocks, the Umami event wiring, and the hash-routing edge cases (cover <-> app, lang switch, back/forward).
