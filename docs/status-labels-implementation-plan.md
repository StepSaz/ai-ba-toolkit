# Status Label Unification Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make Alpha the only product maturity label and keep `to be delivered` as the only unavailable-chapter label.

**Architecture:** This is a copy-contract migration across the static UI, bilingual chapter content, downloads, live documentation, and smoke tests. Existing download filenames remain stable, and generic `In progress` fields inside reusable project templates remain unchanged because they describe project work, not Playbook maturity.

**Tech Stack:** Static HTML, CSS, JavaScript, Markdown, Node.js smoke tests

## Global Constraints

- English product maturity label: `Alpha · v0.1`.
- Russian product maturity label: `Альфа · v0.1`.
- Agentic BA remains the only chapter marked `to be delivered`.
- Do not rename `early-access-scorecard.md` or `early-access-scorecard-ru.md`.
- Do not rewrite files under `docs/superpowers/`.
- Keep EN and RU semantically aligned.
- Use only the hyphen character `-`, never em dash or en dash characters.
- Do not change the approved Warsaw hero image.

---

### Task 1: Unify the shipped status vocabulary

**Files:**
- Modify: `tests/smoke.mjs`
- Modify: `index.html`
- Modify: `styles.css`
- Modify: `app.js`
- Modify: `README.md`
- Modify: `docs/current-state.md`
- Modify: `downloads/formats.md`
- Modify: `downloads/init-workspace-prompt.md`
- Modify: `downloads/meeting-notes-to-structured-notes-prompt-en.md`
- Modify: `downloads/meeting-notes-to-structured-notes-prompt-ru.md`
- Modify: `downloads/source-review-gate-prompt-en.md`
- Modify: `downloads/source-review-gate-prompt-ru.md`
- Modify: `downloads/early-access-scorecard.md`
- Modify: `downloads/early-access-scorecard-ru.md`

**Interfaces:**
- Consumes: existing `UI`, `STATUS`, `currentProductCopy`, `renderNavGroup`, and static download filenames.
- Produces: one public Alpha maturity vocabulary plus the existing `to-be-delivered` chapter status.

- [x] **Step 1: Replace the old smoke expectations with the new contract**

Add or update checks so the suite requires:

```js
["product maturity is Alpha in both languages", [
  "Alpha · v0.1",
  "Альфа · v0.1"
].every(text => currentProductCopy.includes(text))],
["old product maturity labels are absent", !/Early Access|Early access|Ранний доступ/.test(currentProductCopy)],
["Agentic BA uses only the delivery label", !js.includes("navInProgress")
  && !js.includes("chapter in progress")
  && !js.includes("глава в работе")
  && js.includes('"to-be-delivered": "to be delivered"')],
```

Update the navigation assertion so it requires Case 1 and reference groups, a standalone Agentic BA link, and no `In progress` or `В работе` navigation label:

```js
["sidebar separates the route, Agentic BA, and reference materials",
  js.includes('const REFERENCE_CHAPTERS = ["real-cases", "resources"]')
  && ["Case 1", "Reference materials", "Справочные материалы"].every(text => js.includes(text))
  && js.includes('renderChapterLink("agentic-ba", { showIndex: false })')
  && !js.includes('navInProgress')],
```

- [x] **Step 2: Run the smoke suite and verify the new contract fails**

Run: `node tests/smoke.mjs`

Expected: FAIL for the Alpha maturity, legacy maturity-label removal, Agentic BA wording, and navigation checks.

- [x] **Step 3: Update the cover, navigation, and styles**

Apply these exact UI decisions:

```text
index.html metadata: Early access (v0.1) -> Alpha (v0.1)
index.html cover badge: Early Access · v0.1 -> Alpha · v0.1
index.html data-status: early-access -> alpha
index.html feedback fallback: Early access -> Alpha
styles.css selector: data-status="early-access" -> data-status="alpha"
UI.en.coverBadge: Alpha · v0.1
UI.ru.coverBadge: Альфа · v0.1
UI.en.feedback: Alpha - report an issue: @stepan_builds
UI.ru.feedback: Альфа - сообщить о проблеме: @stepan_builds
```

Delete `navInProgress` from both languages. Render the Agentic BA link directly between the Case 1 group and the reference group:

```js
const groupedLinks = renderNavGroup(ui.navCase, caseLinks)
  + agenticLink
  + renderNavGroup(ui.navReferences, referenceLinks);
```

- [x] **Step 4: Update current EN and RU product copy**

Replace product-stage uses of `Early Access`, `Early access`, and `Ранний доступ` with `Alpha` in English and `Альфа` in Russian. Replace Agentic BA headings `chapter in progress.` and `глава в работе.` with `to be delivered.`. Rephrase surrounding sentences so they say the chapter is not delivered yet without introducing another status label.

Do not change generic `In progress` fields in `downloads/context-template.md`, `downloads/demo-context.md`, or the embedded project-status template in `downloads/init-workspace-prompt.md`.

- [x] **Step 5: Update live documentation and downloadable copy**

Use `Alpha` or `Альфа` for product maturity in the listed README, current-state, workflow, review-gate, scorecard, and formats text. Keep the two scorecard filenames unchanged. Rewrite current-state availability text to:

```markdown
All chapters are usable in Alpha except **Agentic BA**.

- Working chapters render without status badges.
- Agentic BA is the only chapter marked `to be delivered`.
- The old public labels `Early Access`, `WIP`, `In progress`, `В работе`, `Works now`, `Draft`, `Coming next`, `Работает`, `Черновик`, and `В планах` should not reappear in the shipped UI.
```

- [x] **Step 6: Verify the complete migration**

Run:

```bash
node tests/smoke.mjs
git diff --check
rg -n -i "early access|ранний доступ|work in progress|chapter in progress|глава в работе|navInProgress" index.html app.js README.md docs/current-state.md downloads tests/smoke.mjs
```

Expected:

- Smoke suite reports all checks passed.
- `git diff --check` prints nothing.
- The search only finds intentional negative assertions or historical stable filenames, not current product copy.

- [x] **Step 7: Request code review before release**

Review the diff against `docs/status-labels-design.md`, focusing on EN/RU parity, unchanged scorecard URLs, accidental edits to project-template fields, and the absence of competing public status labels.

- [x] **Step 8: Commit and push the verified change**

```bash
git add index.html styles.css app.js README.md docs/current-state.md downloads tests/smoke.mjs docs/status-labels-implementation-plan.md
git commit -m "Unify Playbook status labels"
git push origin main
```

- [x] **Step 9: Verify production**

Open `https://sazanavets.cc/toolkit/` and confirm the cover shows the Alpha badge in EN and the Альфа badge in RU, Agentic BA shows only `to be delivered`, and the navigation no longer shows `In progress` or `В работе`.
