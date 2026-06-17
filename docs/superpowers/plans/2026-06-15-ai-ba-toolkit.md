# AI BA Toolkit Implementation Plan

> ARCHIVED: this early toolkit brochure plan is superseded by `2026-06-15-ai-ba-playbook-alpha.md` and the AI BA Playbook Alpha product direction. Keep it only as historical context; do not use it as the current implementation plan.

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a polished bilingual public toolkit that demonstrates practical AI-enabled business analysis.

**Architecture:** A dependency-free static website with semantic HTML, shared CSS, and small vanilla JavaScript modules. English and Russian copy live in one structured translation object, while the browser remembers the selected language.

**Tech Stack:** HTML5, CSS, vanilla JavaScript, Netlify static hosting

---

### Task 1: Visual System And Content

**Files:**
- Create: `assets/hero-psyreq.png`
- Create: `README.md`

- [ ] Generate a wide editorial illustration showing a BA working with requirements, diagrams, and AI agents.
- [ ] Define the public information architecture and concise bilingual copy.
- [ ] Document local preview and Netlify deployment.

### Task 2: Bilingual Toolkit

**Files:**
- Create: `index.html`
- Create: `styles.css`
- Create: `app.js`

- [ ] Build semantic sections for workflows, templates, agentic BA practices, cases, and resources.
- [ ] Add an accessible EN/RU switch with persisted language.
- [ ] Add responsive navigation, subtle motion, and clear calls to action.

### Task 3: Verification

**Files:**
- Create: `tests/smoke.mjs`

- [ ] Verify required sections, translations, links, and assets with a smoke test.
- [ ] Preview the site locally and inspect desktop and mobile layouts.
- [ ] Request an independent Claude Code review and address material findings.
