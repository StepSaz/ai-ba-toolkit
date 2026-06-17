# AI BA Playbook Handoff

Date: 2026-06-17 08:13 CEST
Branch: `codex/ai-ba-playbook-alpha`
Canonical URL: `https://sazanavets.cc/toolkit`
Status: intermediate checkpoint reached, deployed, not committed.

## What We Shipped Today

- Reframed Alpha route away from any final-document-first flow.
- Current route is: meeting notes/transcript -> intermediate notes -> PRD slice -> user stories -> source review gate -> BA final pass -> five-check scorecard.
- Removed BRD from Alpha materials and downloads.
- Added demo chain for the refund case:
  - `downloads/demo-context.md`
  - `downloads/demo-meeting-notes.md`
  - `downloads/demo-intermediate-notes.md`
  - `downloads/demo-prd-slice.md`
  - `downloads/demo-user-stories.md`
- Added bilingual workflow prompts:
  - meeting notes -> intermediate notes
  - intermediate notes -> PRD slice
  - PRD slice -> user stories
  - source review gate
- Added guided lab to Start Here so the product reads more like training with progress, not a brochure.
- Added Home / Cover navigation from the app shell.
- Added pixel-art toolkit card background on the personal page separately earlier in the session.

## Cleanup Done Today

- Removed `PersonalOS` as a public case label. Use generic raw-input/context workflow language instead.
- Standardized public tool names:
  - `Codex`
  - `Claude Code`
  - `Gemini in browser`
  - `Perplexity in browser`
- Removed old/confusing public aliases from the shipped surface and init prompt:
  - `Codex CLI`
  - `Claude.ai`
  - `ChatGPT`
  - `Claude / ChatGPT`
- Added inline explanation for the init prompt and the toolbox before Telegram source links.
- Kept Telegram links as source trail, not as a replacement for the idea on the page.
- Removed the production `<base>` tag from `index.html`. Local preview now loads local `styles.css` and `app.js` instead of accidentally pulling deployed assets.
- Replaced long em dash in public page text with regular hyphen where needed.

## Verification Done Today

- `node tests/smoke.mjs` passes.
- `git diff --check` passes.
- Local browser render check passes after `<base>` removal.
- Deployed current working copy to production.
- Verified `https://sazanavets.cc/toolkit` serves fresh HTML and `app.js`.
- Verified canonical page now uses the current route in metadata and cover copy.
- Verified canonical `app.js` includes the new init/toolbox explanations.
- Verified canonical init prompt uses the new tool naming.

## Claude / Gemini Status

- Gemini's key product critique was accepted: the product needs a concrete input-output demo and should behave like a learning product.
- Earlier Claude/Gemini/agent consensus corrected the route to intermediate notes -> PRD slice -> user stories.
- Claude broad edit pass hit a USD budget cap after partial edits.
- Later narrow Claude review hit session limit. Reset shown by CLI: 04:20 Europe/Warsaw.
- Do not assume Claude completed independent review. Restart it tomorrow in a fresh chat/session.

## Current Known Risks

- Russian copy has been partially cleaned, but still needs a slow editorial pass in Stepan's voice.
- English copy must be reviewed with the same rigor as Russian. EN/RU should carry identical meaning, maturity, route, tool names, and warnings.
- Downloads and app copy can drift because prompt bodies exist both in `app.js` and in `downloads/`.
- The demo is fictional but source-grounded inside its own materials. Keep checking that outputs do not invent policy details.
- There are many uncommitted files. Do not reset or discard anything.

## Tomorrow's Recommended Plan

1. Start a new chat with this handoff file, `README.md`, `tests/smoke.mjs`, and current `git status`.
2. Run smoke and diff checks first:
   - `node tests/smoke.mjs`
   - `git diff --check`
3. Ask Claude Code for a narrow review, not a huge rewrite:
   - product clarity
   - UX of learning flow
   - Russian copy
   - English/Russian parity
   - downloadable prompt consistency
4. Ask Gemini in browser to review screenshots and the actual lesson content:
   - Is the training useful?
   - Is the demo convincing?
   - Is the progression clear?
   - What is still confusing for a BA/PO?
5. Do a bilingual parity pass chapter by chapter:
   - Start Here
   - Build Your AI Workspace
   - Feed It Real Work
   - BA Workflows
   - Templates
   - Check the Output
   - Agentic BA
   - Real Cases
   - Resources
6. Add or tighten smoke guards for any repeated contradiction found during review.
7. Only after review and cleanup, decide whether to commit and push.

## Do Not Regress

- Do not bring BRD back into the Alpha route.
- Do not expose `PersonalOS` as a public term.
- Do not bring back `Codex CLI`, `Claude.ai`, `ChatGPT`, or `Claude / ChatGPT` in the public start route.
- Do not replace inline explanations with source links only.
- Do not add a production `<base>` tag back into `index.html`.
- Do not claim Claude review is complete until a fresh review actually returns.
