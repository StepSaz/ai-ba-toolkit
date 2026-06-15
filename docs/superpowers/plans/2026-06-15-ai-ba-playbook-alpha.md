# AI BA Playbook: Alpha Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the generic AI BA Toolkit with a bilingual early-access Playbook whose complete Start Here route turns meeting notes into a review-ready BRD using reusable project context.

> **Addendum (2026-06-15) — implemented architecture.** The build is a cover (approved pixel-art
> hero) + a learning **app-shell** (sidebar chapter nav with maturity statuses + progress, focused
> 800px reader, mobile off-canvas menu), not a scrolling one-pager. `app.js` holds a chapter model
> keyed by the IDs in Task 2 plus a small block render engine (lead/steps/prompt/pipeline/flow/
> scorecard/cards/links/note/code). State (language, current chapter, completed chapters) persists
> in `localStorage` (`playbook-lang`, `playbook-current`, `playbook-completed`). The smoke suite was
> rewritten accordingly and download checks were strengthened to verify artifacts against their
> source signatures. First artifact stays **BRD** (see spec addendum for the reasoning). Task steps
> below remain the source of truth for content, downloads, and source links; only the page shape
> changed from one-page to app-shell.

**Architecture:** Keep the dependency-free static site and approved hero image. Move real reusable artifacts into downloadable Markdown files under `downloads/`, render concise bilingual chapter content from `app.js`, and use small vanilla-JavaScript helpers for language switching, copy buttons, disclosure controls, and navigation.

**Tech Stack:** HTML5, CSS, vanilla JavaScript, Node.js smoke tests, Netlify static hosting

---

## File Structure

- `index.html`: semantic Playbook chapters, Start Here route, artifact controls, status labels, source links.
- `styles.css`: current visual identity extended for chapter maps, prompt blocks, scorecards, status labels, and responsive layouts.
- `app.js`: bilingual copy, structured chapter data, rendering, language persistence, clipboard behavior, and disclosures.
- `downloads/init-workspace-prompt.md`: verified project initialization prompt.
- `downloads/context-template.md`: minimal reusable project context pack.
- `downloads/brd-template.md`: verified BRD template.
- `downloads/formats.md`: verified combined BA artifact formats.
- `downloads/alpha-scorecard.md`: five-check lightweight result scorecard.
- `tests/smoke.mjs`: structural, content, download, and interaction-source checks.
- `README.md`: Playbook Alpha positioning, preview, verification, source policy, and deployment notes.

### Task 1: Create Verified Alpha Artifacts

**Files:**
- Create: `downloads/init-workspace-prompt.md`
- Create: `downloads/context-template.md`
- Create: `downloads/brd-template.md`
- Create: `downloads/formats.md`
- Create: `downloads/alpha-scorecard.md`
- Modify: `tests/smoke.mjs`

- [ ] **Step 1: Extend the smoke test with failing artifact checks**

Add checks equivalent to:

```js
const downloads = [
  "init-workspace-prompt.md",
  "context-template.md",
  "brd-template.md",
  "formats.md",
  "alpha-scorecard.md"
];

["all Alpha downloads exist", downloads.every(file =>
  existsSync(new URL(`../downloads/${file}`, import.meta.url))
)]
```

- [ ] **Step 2: Run the smoke test and confirm failure**

Run: `node tests/smoke.mjs`

Expected: FAIL because `downloads/` artifacts do not exist.

- [ ] **Step 3: Create artifacts strictly from verified sources**

Use:

- init prompt and combined formats from `personal-os-linkedin-series/03_init_prompt.md`;
- BRD structure from `PersonalOS/agent-skills/business-analysis-artifacts/templates/brd.md`;
- minimal context structure from the init prompt and `ai-context.md`;
- scorecard from the approved product design.

The scorecard must contain exactly these checks:

```markdown
1. Time before vs now
2. Correction iterations
3. Errors or missing requirements found during review
4. Context survival in a new chat or different agent
5. Usable by the team without a full rewrite
```

- [ ] **Step 4: Run smoke test**

Run: `node tests/smoke.mjs`

Expected: artifact checks PASS.

- [ ] **Step 5: Commit**

```bash
git add downloads tests/smoke.mjs
git commit -m "feat: add verified Playbook alpha artifacts"
```

### Task 2: Build the Playbook Alpha Page Structure

**Files:**
- Modify: `index.html`
- Modify: `tests/smoke.mjs`

- [ ] **Step 1: Add failing structural checks**

Require these section IDs:

```js
[
  "start-here",
  "workspace",
  "feed-real-work",
  "ba-workflows",
  "templates",
  "check-output",
  "agentic-ba",
  "real-cases",
  "resources"
]
```

Also require:

```js
html.includes("AI BA PLAYBOOK")
html.includes('data-status="works-now"')
html.includes('data-copy-target')
html.includes('href="downloads/init-workspace-prompt.md"')
```

- [ ] **Step 2: Run smoke test and confirm failure**

Run: `node tests/smoke.mjs`

Expected: FAIL on missing Playbook structure.

- [ ] **Step 3: Replace generic sections with the approved information architecture**

Build semantic sections for:

- Hero with Alpha label and Start Here CTA;
- Start Here activation route;
- Build Your AI Workspace;
- Feed It Real Work with PersonalOS input pipeline;
- BA Workflows;
- AI-Aware Templates;
- Check the Output;
- Agentic BA;
- Real Cases and Field Notes;
- Curated Resources;
- Keep in Touch.

Use empty render targets where repeated bilingual content belongs:

```html
<div id="start-steps"></div>
<div id="workflow-chain"></div>
<div id="template-grid"></div>
<div id="scorecard-grid"></div>
<div id="case-grid"></div>
<div id="resource-list"></div>
```

Each major chapter must have `data-status="works-now"`, `early-access`, or `coming-next`.

- [ ] **Step 4: Run smoke test**

Run: `node tests/smoke.mjs`

Expected: structural checks PASS.

- [ ] **Step 5: Commit**

```bash
git add index.html tests/smoke.mjs
git commit -m "feat: restructure site as AI BA Playbook alpha"
```

### Task 3: Add Truthful Bilingual Content and Interactions

**Files:**
- Modify: `app.js`
- Modify: `tests/smoke.mjs`

- [ ] **Step 1: Add failing content and interaction checks**

Require source text proving the new content is present:

```js
js.includes("17.5")
js.includes("5.75")
js.includes("PersonalOS")
js.includes("meeting notes")
js.includes("заметки")
js.includes("navigator.clipboard.writeText")
js.includes("AI BA Playbook: Alpha")
```

Also reject removed generic content:

```js
!js.includes("Frame before prompting")
!js.includes("OBS-01")
```

- [ ] **Step 2: Run smoke test and confirm failure**

Run: `node tests/smoke.mjs`

Expected: FAIL on missing truthful content and copy interaction.

- [ ] **Step 3: Replace the translation object and renderers**

The bilingual content must:

- use the approved outcome-focused promise;
- explain the complete Start Here route;
- present the `Meeting Notes -> BRD -> Research -> PRD -> Use Cases -> User Stories` workflow;
- include the approximately `17.5 hours -> 5.75 hours` claim with a link to post 197;
- show PersonalOS as a raw-input workflow;
- include a concrete field note explaining that Codex can consult Claude or Gemini for an independent critique, with the primary agent creating, the second model reviewing, and the human making the final decision;
- mention that Gemini can be a useful free product critic for promise, activation, scope, and drop-off;
- provide honest Kesha and CV Hero field notes;
- show Agentic BA only as Coming Next;
- link source posts 89, 129, 156, 195, 197, 200, 238, 251, and 257 where relevant.

Implement copy controls with:

```js
const copyText = async (targetId, button) => {
  const source = document.getElementById(targetId);
  await navigator.clipboard.writeText(source.textContent.trim());
  button.textContent = content[currentLanguage].copied;
};
```

Keep language persistence through `localStorage`.

- [ ] **Step 4: Run smoke test**

Run: `node tests/smoke.mjs`

Expected: all content and interaction-source checks PASS.

- [ ] **Step 5: Commit**

```bash
git add app.js tests/smoke.mjs
git commit -m "feat: add sourced bilingual Playbook content"
```

### Task 4: Extend the Visual System for the Playbook

**Files:**
- Modify: `styles.css`
- Modify: `tests/smoke.mjs`

- [ ] **Step 1: Add failing CSS source checks**

Require styles for:

```js
[".status-badge", ".chapter-map", ".prompt-card", ".copy-button", ".scorecard", ".pipeline"]
```

- [ ] **Step 2: Run smoke test and confirm failure**

Run: `node tests/smoke.mjs`

Expected: FAIL on missing Playbook component styles.

- [ ] **Step 3: Implement Playbook component styles**

Retain the approved hero and current palette. Add:

- clear Alpha and maturity labels;
- a prominent Start Here route;
- terminal-like prompt/download cards;
- file-tree and pipeline treatments;
- compact scorecard cells;
- readable long-form chapter spacing;
- mobile stacking and horizontally safe code/prompt blocks.

Do not introduce a new visual theme or replace the approved hero.

- [ ] **Step 4: Run smoke test**

Run: `node tests/smoke.mjs`

Expected: all source checks PASS.

- [ ] **Step 5: Commit**

```bash
git add styles.css tests/smoke.mjs
git commit -m "feat: style the Playbook alpha experience"
```

### Task 5: Documentation, Browser QA, and Independent Review

**Files:**
- Modify: `README.md`
- Modify: `tests/smoke.mjs` only if verification reveals a missing regression check

- [ ] **Step 1: Update README**

Document:

- AI BA Playbook: Alpha positioning;
- the complete Start Here activation route;
- which chapters are Works Now, Early Access, and Coming Next;
- local preview and `node tests/smoke.mjs`;
- source policy: no invented templates or unsupported maturity claims;
- Netlify deployment and domain status.

- [ ] **Step 2: Run static verification**

Run:

```bash
node tests/smoke.mjs
git diff --check
```

Expected: all checks PASS and no whitespace errors.

- [ ] **Step 3: Run local browser QA**

Run:

```bash
python3 -m http.server 4173
```

Inspect desktop and mobile views, RU/EN switching, chapter navigation, copy buttons, and downloads. Fix material issues and rerun static verification.

- [ ] **Step 4: Request independent Claude Opus review**

Ask Claude to review:

- compliance with the approved product design;
- content truth and source grounding;
- visual hierarchy and usability;
- mobile readability;
- whether Alpha status and the complete route are clear.

Address material findings, rerun verification, and report Claude usage.

- [ ] **Step 5: Commit**

```bash
git add README.md index.html styles.css app.js tests/smoke.mjs downloads
git commit -m "docs: document and verify Playbook alpha"
```
