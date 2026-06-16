import { readFileSync, existsSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const js = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");

const chapterIds = [
  "start-here",
  "workspace",
  "feed-real-work",
  "ba-workflows",
  "templates",
  "check-output",
  "agentic-ba",
  "real-cases",
  "resources"
];
const downloads = [
  "init-workspace-prompt.md",
  "context-template.md",
  "brd-template.md",
  "meeting-notes-to-brd-prompt-en.md",
  "meeting-notes-to-brd-prompt-ru.md",
  "formats.md",
  "alpha-scorecard.md"
];
const downloadContent = Object.fromEntries(downloads.map(file => [
  file,
  readFileSync(new URL(`../downloads/${file}`, import.meta.url), "utf8")
]));

// True only if every needle appears, in the given order, inside haystack.
const inOrder = (haystack, needles) => {
  let cursor = -1;
  return needles.every(needle => {
    const next = haystack.indexOf(needle, cursor + 1);
    if (next === -1) return false;
    cursor = next;
    return true;
  });
};

const checks = [
  ["approved hero illustration exists", existsSync(new URL("../assets/hero-warsaw-office.png", import.meta.url))],
  ["all Alpha downloads exist", downloads.every(file => existsSync(new URL(`../downloads/${file}`, import.meta.url)))],
  ["Alpha downloads are not truncated", Object.values(downloadContent).every(text => text.length > 200)],
  ["every download is real Markdown with an H1", Object.values(downloadContent).every(text => /^#\s+\S/m.test(text.trimStart()))],
  ["init prompt keeps project anchors", ["AGENTS.md", "CLAUDE.md", "formats.md", "INVEST"].every(text => downloadContent["init-workspace-prompt.md"].includes(text))],
  ["init prompt keeps the full 7-step skeleton and artifact folders", inOrder(downloadContent["init-workspace-prompt.md"], ["## Step 1", "## Step 2", "## Step 3", "## Step 4", "## Step 5", "## Step 6", "## Step 7"]) && ["artifacts/", "brd/", "prd/", "use-cases/", "user-stories/", "diagrams/"].every(text => downloadContent["init-workspace-prompt.md"].includes(text))],
  ["init prompt stays cross-tool portable", ["Codex", "Claude Code"].every(text => downloadContent["init-workspace-prompt.md"].includes(text))],
  ["formats collection keeps verified artifact sections", ["## BRD", "## PRD", "## Use Case", "## User Story", "PlantUML", "Mermaid"].every(text => downloadContent["formats.md"].includes(text))],
  ["formats collection keeps the BA artifact rules", ["No implementation details", "No test cases", "Given-When-Then", "INVEST"].every(text => downloadContent["formats.md"].includes(text))],
  ["BRD template follows the canonical Alpha route", ["Executive Summary", "Business Objectives", "Problem Statement", "Success Criteria", "Next Steps"].every(text => downloadContent["brd-template.md"].includes(text))],
  ["BRD template keeps all nine sections in source order", inOrder(downloadContent["brd-template.md"], ["Executive Summary", "Business Objectives", "Problem Statement", "Proposed Solution", "Scope", "Stakeholders", "Success Criteria", "Assumptions and Constraints", "Next Steps"])],
  ["BRD template names meeting notes as its source", /meeting notes/i.test(downloadContent["brd-template.md"])],
  ["workflow prompt downloads match their displayed language", [
    ["meeting-notes-to-brd-prompt-en.md", "Read `context.md` and `formats.md` before you start.", "Paste your notes or transcript here."],
    ["meeting-notes-to-brd-prompt-ru.md", "Сначала прочитай `context.md` и `formats.md`.", "Вставь сюда свои заметки или транскрипт."]
  ].every(([file, start, end]) => downloadContent[file].includes(start) && downloadContent[file].includes(end))],
  ["context template stays minimal and indexed", downloadContent["context-template.md"].length < 1200 && ["## Goal", "## Scope", "## Key Constraints", "## Stakeholders", "## Current State"].every(text => downloadContent["context-template.md"].includes(text))],
  ["context template keeps decisions separate", downloadContent["context-template.md"].includes("decisions.md") && !downloadContent["context-template.md"].includes("## Decisions")],
  ["scorecard includes all five Alpha checks in order", inOrder(downloadContent["alpha-scorecard.md"], ["Time before vs now", "Correction iterations", "Review findings", "Context survival", "Team usability"])],
  ["scorecard ends with a decision and adds no sixth check", downloadContent["alpha-scorecard.md"].includes("## Decision") && !downloadContent["alpha-scorecard.md"].includes("### 6.")],

  // --- App shell: cover + learning reader ---
  ["Playbook brand is present", html.includes("AI BA PLAYBOOK")],
  ["approved pixel-art cover is retained as the entry page", html.includes('id="cover"') && html.includes("assets/hero-warsaw-office.png")],
  ["cover has a Start Playbook entry control", html.includes('id="start-playbook"')],
  ["app shell, sidebar nav, and focused reader exist", html.includes('id="app-shell"') && html.includes('id="chapter-nav"') && html.includes('id="reader"')],
  ["reader has a render target and a next-step action", html.includes('id="reader-body"') && html.includes('id="next-step"')],
  ["language controls exist", html.includes('data-lang="en"') && html.includes('data-lang="ru"')],
  ["mobile menu control exists", html.includes('id="menu-toggle"')],
  ["canonical production path documented", html.includes("https://sazanavets.cc/toolkit")],

  // --- Chapter model + maturity statuses ---
  ["every Alpha chapter id is defined", chapterIds.every(id => js.includes(`"${id}"`))],
  ["all three maturity statuses are used", ["works-now", "early-access", "coming-next"].every(status => js.includes(status))],
  ["chapters are reachable non-linearly from the nav", js.includes("chapter-nav") && js.includes("data-goto")],

  // --- Truthful, sourced bilingual content ---
  ["the product name and alpha version are present", js.includes("AI BA Playbook") && js.includes("Alpha 0.1")],
  ["measured BA workflow is quoted with both numbers", js.includes("17.5") && js.includes("5.75")],
  ["the real BA workflow chain is shown", ["BRD", "PRD", "Use Cases", "User Stories"].every(stage => js.includes(stage))],
  ["PersonalOS raw-input pipeline is present", js.includes("PersonalOS") && js.includes("transcription")],
  ["meeting notes route exists in both languages", js.includes("meeting notes") && js.includes("заметки")],
  ["model-to-model consultation field note is present", js.includes("Gemini") && js.includes("Codex") && js.includes("Claude")],
  ["honest field cases are present", js.includes("Kesha") && js.includes("CV Hero")],
  ["required source posts are linked", ["89", "129", "156", "195", "197", "200", "238", "251", "257"].every(id => js.includes(`t.me/psyreq/${id}`))],

  // --- Interactions + persistence ---
  ["one-click copy is implemented", js.includes("navigator.clipboard.writeText")],
  ["downloadable artifacts are linked", ["init-workspace-prompt.md", "brd-template.md", "meeting-notes-to-brd-prompt-en.md", "meeting-notes-to-brd-prompt-ru.md", "alpha-scorecard.md", "context-template.md", "formats.md"].every(file => js.includes(file))],
  ["Browse the map opens the overlay only on mobile", js.includes('openNav && window.matchMedia("(max-width: 860px)").matches')],
  ["language, current chapter, and completion persist", js.includes("playbook-lang") && js.includes("playbook-current") && js.includes("playbook-completed")],

  // --- Old generic content must be gone ---
  ["generic invented content is removed", ["Frame before prompting", "OBS-01", "Five workflows that survive", "Business analysis for systems"].every(text => !js.includes(text))],

  // --- Visual system for the Playbook reader ---
  ["Playbook component styles exist", [".status-badge", ".app-shell", ".prompt-card", ".copy-button", ".scorecard", ".pipeline"].every(selector => css.includes(selector))]
];

const failed = checks.filter(([, result]) => !result);
checks.forEach(([name, result]) => console.log(`${result ? "PASS" : "FAIL"} ${name}`));
if (failed.length) process.exit(1);
