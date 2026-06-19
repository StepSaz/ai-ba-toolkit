# Final Release Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Separate reference chapters from Case 1 progress and add localized author attribution to the cover.

**Architecture:** Keep the existing static render engine. Define explicit route and reference collections, render three navigation groups, and allow completion only for Case 1 IDs. Add a normal-flow cover credit using existing i18n updates.

**Tech Stack:** Static HTML, CSS, vanilla JavaScript, Node smoke tests, browser E2E.

## Global Constraints

- Preserve the approved hero image and existing chapter content.
- Keep EN and RU behavior and meaning aligned.
- Use only hyphens, never em dash or en dash characters.
- Add no dependencies.
- Only Agentic BA remains `to be delivered`.

---

### Task 1: Lock the release contract with failing smoke checks

**Files:**
- Modify: `tests/smoke.mjs`

**Interfaces:**
- Consumes: shipped `index.html`, `app.js`, and `styles.css` source strings.
- Produces: regression checks for cover attribution, navigation grouping, and Case 1-only completion.

- [ ] **Step 1: Add checks that require localized author attribution**

Require `https://sazanavets.cc/`, `https://t.me/psyreq`, `Made by`, `Сделал`, `June 2026`, and `июнь 2026` on the cover surface.

- [ ] **Step 2: Add checks that require explicit route and reference groups**

Require bilingual labels for Case 1, work in progress, and reference materials. Require Real cases and Resources to render through a reference collection without numeric indices.

- [ ] **Step 3: Add checks that require Case 1-only completion**

Require `markDone` and restored completion state to accept only `CASE_ROUTE`. Require the final Resources page to hide the next completion action.

- [ ] **Step 4: Run the smoke suite and verify RED**

Run: `node tests/smoke.mjs`

Expected: the new attribution and reference-navigation checks fail while existing checks remain green.

### Task 2: Implement the cover attribution and semantic navigation

**Files:**
- Modify: `index.html`
- Modify: `app.js`
- Modify: `styles.css`

**Interfaces:**
- Consumes: `CASE_ROUTE`, `ORDER`, `STATUS`, and existing `data-i18n` rendering.
- Produces: `REFERENCE_CHAPTERS`, grouped navigation markup, Case 1-only completion, and localized cover credits.

- [ ] **Step 1: Add cover credit markup and i18n strings**

Place a `.cover-credit` paragraph below `.cover-note`. Link the localized author name to `https://sazanavets.cc/` and the localized channel label to `https://t.me/psyreq`.

- [ ] **Step 2: Add compact responsive cover credit styling**

Keep the credit in normal flow, allow wrapping, and retain readable contrast without creating a card or overlay.

- [ ] **Step 3: Render semantic sidebar groups**

Render Home first, then Case 1 chapters 01-07 with completion indices, Agentic BA under a work-in-progress label without an index, and Real cases plus Resources under a reference label without indices.

- [ ] **Step 4: Restrict completion state to Case 1**

Filter restored completion IDs through `CASE_ROUTE`, make `markDone` return for non-route IDs, and never render reference links as done.

- [ ] **Step 5: Remove completion actions from reference pages**

Agentic BA continues to Real cases without completion. Real cases continues to Resources without completion. Resources hides the next action.

- [ ] **Step 6: Run the smoke suite and verify GREEN**

Run: `node tests/smoke.mjs`

Expected: all checks pass.

### Task 3: Review, browser QA, and release

**Files:**
- Review: `index.html`, `app.js`, `styles.css`, `tests/smoke.mjs`

**Interfaces:**
- Consumes: final implementation.
- Produces: verified release commit on `main` and a ready Netlify production deploy.

- [ ] **Step 1: Run static verification**

Run: `node tests/smoke.mjs`, `node --check app.js`, and `git diff --check`.

Expected: all commands exit 0.

- [ ] **Step 2: Request independent code review**

Review for EN/RU drift, completion-state leakage, lost chapter content, and accidental hero changes. Resolve Critical and Important findings before release.

- [ ] **Step 3: Run desktop and 390px mobile browser QA**

Verify cover credits and links in EN/RU, grouped sidebar labels, no 09/10 indices, no reference completion button, unchanged `7 of 7` progress, no overflow, and no console errors.

- [ ] **Step 4: Commit and push production**

Commit the tested implementation, push the feature branch and `main`, and wait for the Netlify deploy with the matching commit SHA to reach `ready`.

- [ ] **Step 5: Run production E2E**

Repeat the focused mobile and desktop checks on `https://sazanavets.cc/toolkit/` and report the deploy ID and remaining risks.
