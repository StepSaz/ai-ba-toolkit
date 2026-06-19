import { readFileSync, existsSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const js = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");
const agentDocs = [
  "../AGENTS.md",
  "../CLAUDE.md",
  "../docs/current-state.md"
].map(file => readFileSync(new URL(file, import.meta.url), "utf8")).join("\n");
const docsContent = [
  "../docs/superpowers/specs/2026-06-15-ai-ba-playbook-alpha-design.md",
  "../docs/superpowers/plans/2026-06-15-ai-ba-playbook-alpha.md"
].map(file => readFileSync(new URL(file, import.meta.url), "utf8")).join("\n");
const oldToolkitPlan = readFileSync(new URL("../docs/superpowers/plans/2026-06-15-ai-ba-toolkit.md", import.meta.url), "utf8");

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
  "meeting-notes-to-intermediate-notes-prompt-en.md",
  "meeting-notes-to-intermediate-notes-prompt-ru.md",
  "intermediate-notes-to-prd-prompt-en.md",
  "intermediate-notes-to-prd-prompt-ru.md",
  "prd-to-user-stories-prompt-en.md",
  "prd-to-user-stories-prompt-ru.md",
  "source-review-gate-prompt-en.md",
  "source-review-gate-prompt-ru.md",
  "demo-context.md",
  "demo-meeting-notes.md",
  "demo-intermediate-notes.md",
  "demo-prd-slice.md",
  "demo-user-stories.md",
  "formats.md",
  "early-access-scorecard.md"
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
const jsConst = (name) => js.match(new RegExp(`const ${name} = \`([\\s\\S]*?)\`;`))?.[1] ?? "";
const statusBlock = js.match(/const STATUS = \{([\s\S]*?)\n\};/)?.[1] ?? "";

const checks = [
  ["approved hero illustration exists", existsSync(new URL("../assets/hero-warsaw-office.png", import.meta.url))],
  ["all Alpha downloads exist", downloads.every(file => existsSync(new URL(`../downloads/${file}`, import.meta.url)))],
  ["Alpha downloads are not truncated", Object.values(downloadContent).every(text => text.length > 200)],
  ["every download is real Markdown with an H1", Object.values(downloadContent).every(text => /^#\s+\S/m.test(text.trimStart()))],
  ["init prompt keeps project anchors", ["AGENTS.md", "CLAUDE.md", "formats.md", "INVEST"].every(text => downloadContent["init-workspace-prompt.md"].includes(text))],
  ["init prompt keeps the full 7-step skeleton and artifact folders", inOrder(downloadContent["init-workspace-prompt.md"], ["## Step 1", "## Step 2", "## Step 3", "## Step 4", "## Step 5", "## Step 6", "## Step 7"]) && ["artifacts/", "intermediate-notes/", "prd/", "use-cases/", "user-stories/", "diagrams/"].every(text => downloadContent["init-workspace-prompt.md"].includes(text))],
  ["init prompt stays cross-tool portable", ["Codex", "Claude Code"].every(text => downloadContent["init-workspace-prompt.md"].includes(text))],
  ["init prompt uses the compact PRD slice contract", ["Product overview", "Target users", "Open questions before build", "Traceability notes"].every(text => downloadContent["init-workspace-prompt.md"].includes(text)) && !["User Personas", "User Journey Map", "Features (detailed", "Technical Considerations", "Implementation Phases"].some(text => downloadContent["init-workspace-prompt.md"].includes(text))],
  ["formats collection keeps verified artifact sections", ["## Intermediate Notes", "## PRD", "## User Story", "PlantUML", "Mermaid"].every(text => downloadContent["formats.md"].includes(text))],
  ["formats collection keeps the BA artifact rules", ["No implementation details", "No test cases", "Given-When-Then", "INVEST"].every(text => downloadContent["formats.md"].includes(text))],
  ["workflow prompt downloads follow the Alpha route", [
    ["meeting-notes-to-intermediate-notes-prompt-en.md", "raw meeting notes", "intermediate notes"],
    ["intermediate-notes-to-prd-prompt-en.md", "intermediate notes", "PRD slice"],
    ["prd-to-user-stories-prompt-en.md", "PRD slice", "user stories"],
    ["meeting-notes-to-intermediate-notes-prompt-ru.md", "сырые заметки", "промежуточные заметки"],
    ["intermediate-notes-to-prd-prompt-ru.md", "промежуточные заметки", "PRD-срез"],
    ["prd-to-user-stories-prompt-ru.md", "PRD-срез", "user stories"]
  ].every(([file, start, end]) => downloadContent[file].includes(start) && downloadContent[file].includes(end))],
  ["copy prompts use loud paste markers", [
    "===== PASTE MEETING NOTES OR TRANSCRIPT BELOW =====",
    "===== PASTE INTERMEDIATE NOTES BELOW =====",
    "===== PASTE PRD SLICE BELOW =====",
    "===== PASTE SOURCE MATERIAL BELOW =====",
    "===== ВСТАВЬ СЫРЫЕ ЗАМЕТКИ ИЛИ ТРАНСКРИПТ НИЖЕ =====",
    "===== ВСТАВЬ ПРОМЕЖУТОЧНЫЕ ЗАМЕТКИ НИЖЕ =====",
    "===== ВСТАВЬ PRD-СРЕЗ НИЖЕ =====",
    "===== ВСТАВЬ ИСХОДНЫЕ МАТЕРИАЛЫ НИЖЕ ====="
  ].every(text => js.includes(text) && Object.values(downloadContent).some(content => content.includes(text)))],
  ["copy story prompt accepts both PRD slice and intermediate notes", jsConst("STORIES_PROMPT_EN").includes("===== PASTE PRD SLICE BELOW =====") && jsConst("STORIES_PROMPT_EN").includes("===== PASTE INTERMEDIATE NOTES BELOW =====") && jsConst("STORIES_PROMPT_RU").includes("===== ВСТАВЬ PRD-СРЕЗ НИЖЕ =====") && jsConst("STORIES_PROMPT_RU").includes("===== ВСТАВЬ ПРОМЕЖУТОЧНЫЕ ЗАМЕТКИ НИЖЕ =====")],
  ["inline PRD prompts require source review before stories", jsConst("PRD_PROMPT_EN").includes("run the source review gate prompt before moving to user stories") && jsConst("PRD_PROMPT_RU").includes("запусти source review gate перед переходом к user stories")],
  ["workflow prompt includes an explicit AI review gate", ["AI review gate", "unsupported claims", "hallucinations", "ambiguous", "AI-ревью", "галлюцинации"].every(text => js.includes(text) || Object.values(downloadContent).some(content => content.includes(text)))],
  ["source review gate prompt downloads are bilingual and artifact-neutral", downloadContent["source-review-gate-prompt-en.md"].includes("draft artifact") && downloadContent["source-review-gate-prompt-en.md"].includes("unsupported claims") && downloadContent["source-review-gate-prompt-ru.md"].includes("черновой артефакт") && downloadContent["source-review-gate-prompt-ru.md"].includes("неподтверждённые утверждения")],
  ["demo case downloads show raw input and the three Alpha outputs", downloadContent["demo-context.md"].includes("Self-service refund") && downloadContent["demo-meeting-notes.md"].includes("200 тикетов") && downloadContent["demo-intermediate-notes.md"].includes("Contradictions") && downloadContent["demo-prd-slice.md"].includes("PRD Slice") && downloadContent["demo-user-stories.md"].includes("INVEST")],
  ["demo chain does not invent a finance threshold", !/500\s*EUR|EUR\s*50/.test(`${js}\n${Object.values(downloadContent).join("\n")}`)],
  ["demo chain does not lock a refund window", !/\b14[- ]day\b|\b14\s+days\b|14\s+дн/i.test(`${js}\n${Object.values(downloadContent).join("\n")}`)],
  ["demo preserves provider settlement as provider settlement", downloadContent["demo-intermediate-notes.md"].includes("Payment provider settlement can take 3-5 business days") && downloadContent["demo-prd-slice.md"].includes("provider settlement can still take 3-5 business days") && !/3-5 days for support|3-5 day response time|first response time/i.test(`${downloadContent["demo-intermediate-notes.md"]}\n${downloadContent["demo-prd-slice.md"]}`)],
  ["demo preserves the stated 30 percent ticket reduction target", downloadContent["demo-intermediate-notes.md"].includes("30% reduction") && downloadContent["demo-prd-slice.md"].includes("30% reduction") && !downloadContent["demo-intermediate-notes.md"].includes("did not define a target reduction")],
  ["demo context keeps unresolved scope out of in-scope", downloadContent["demo-context.md"].includes("Open to confirm") && !downloadContent["demo-context.md"].includes("Partial refunds if they are needed for MVP value.")],
  ["demo PRD keeps success metrics measurable", downloadContent["demo-prd-slice.md"].includes("30% reduction") && !downloadContent["demo-prd-slice.md"].includes("Customers understand that provider settlement")],
  ["demo stories do not add unsupported finance behavior", !/approve or reject|unnecessary finance approval notes/i.test(downloadContent["demo-user-stories.md"])],
  ["context template stays minimal and indexed", downloadContent["context-template.md"].length < 1200 && ["## Goal", "## Scope", "## Key Constraints", "## Stakeholders", "## Current State"].every(text => downloadContent["context-template.md"].includes(text))],
  ["context template keeps decisions separate", downloadContent["context-template.md"].includes("decisions.md") && !downloadContent["context-template.md"].includes("## Decisions")],
  ["scorecard includes all five Alpha checks in order", inOrder(downloadContent["early-access-scorecard.md"], ["Time before vs now", "Correction iterations", "Review findings", "Context survival", "Team usability"])],
  ["scorecard ends with a decision and adds no sixth check", downloadContent["early-access-scorecard.md"].includes("## Decision") && !downloadContent["early-access-scorecard.md"].includes("### 6.")],

  // --- App shell: cover + learning reader ---
  ["Playbook brand is present", html.includes("AI BA/PO PLAYBOOK")],
  ["approved pixel-art cover is retained as the entry page", html.includes('id="cover"') && html.includes("assets/hero-warsaw-office.png")],
  ["local preview does not load production assets through a base tag", !html.includes("<base ")],
  ["cover has a Start Playbook entry control", html.includes('id="start-playbook"')],
  ["app shell, sidebar nav, and focused reader exist", html.includes('id="app-shell"') && html.includes('id="chapter-nav"') && html.includes('id="reader"')],
  ["reader has an explicit Home/Cover navigation control", html.includes('id="to-cover"') && js.includes("home") && js.includes("data-home") && js.includes("showCover()")],
  ["reader has a render target and a next-step action", html.includes('id="reader-body"') && html.includes('id="next-step"')],
  ["language controls exist", html.includes('data-lang="en"') && html.includes('data-lang="ru"')],
  ["mobile menu control exists", html.includes('id="menu-toggle"')],
  ["canonical production path documented", html.includes("https://sazanavets.cc/toolkit")],
  ["reader exposes an early-access feedback hook", html.includes("sidebar-feedback") && js.includes("feedback:")],
  ["Start Here lists prerequisites and install paths", js.includes("Before you start") && js.includes("Перед стартом") && js.includes("@anthropic-ai/claude-code") && js.includes("@openai/codex")],
  ["Start Here suggests the split-screen working setup", js.includes("half your screen") && js.includes("половину экрана")],
  ["chapters are deep-linkable via hash routing", js.includes("hashchange") && js.includes("location.hash")],
  ["route-completion milestone points to the scorecard", js.includes("routeDone") && js.includes("Route complete") && js.includes('data-goto="check-output"')],
  ["completion milestone offers share and feedback to the channel", js.includes("data-share") && js.includes("navigator.share") && js.includes("t.me/psyreq") && js.includes("Share the playbook")],
  ["Umami analytics is wired with funnel events", html.includes("umami.is/script.js") && html.includes("data-website-id") && ["window.umami", '"chapter"', '"download"', '"share"', '"route-complete"'].every(t => js.includes(t))],

  // --- Chapter model + availability labels ---
  ["every Alpha chapter id is defined", chapterIds.every(id => js.includes(`"${id}"`))],
  ["only Agentic BA is marked to be delivered", statusBlock.includes('"agentic-ba": "to-be-delivered"') && !/"(?:feed-real-work|ba-workflows|real-cases)": "(?:draft|coming-next|to-be-delivered)"/.test(statusBlock)],
  ["working chapters do not render status badges", js.includes('status !== "available"') && js.includes('"to-be-delivered": "to be delivered"')],
  ["chapters are reachable non-linearly from the nav", js.includes("chapter-nav") && js.includes("data-goto")],

  // --- Truthful, sourced bilingual content ---
  ["the product name and early access version are present", js.includes("AI BA/PO Playbook") && js.includes("Early Access") && js.includes("v0.1")],
  ["Russian cover explains persistent project context", js.includes("контекст проекта, который остаётся") && js.includes("не начинаешь каждый раз заново") && js.includes("AI-ready проект") && js.includes("первый рабочий набор артефактов")],
  ["HTML metadata describes the current Alpha route", html.includes("intermediate notes, a PRD slice, and user stories") && !html.includes("review-ready BA artifact")],
  ["measured BA workflow is quoted with both numbers", js.includes("17.5") && js.includes("5.75")],
  ["the Alpha BA workflow chain is shown", ["Intermediate Notes", "PRD Slice", "User Stories"].every(stage => js.includes(stage))],
  ["raw-input pipeline is present without the PersonalOS label", js.includes("transcription") && js.includes("voice")],

  // --- Editorial consistency: voice, terminology, inline explanation ---
  ["PersonalOS is not exposed in the public shipped surface", !/PersonalOS/i.test(`${js}\n${html}`)],
  ["no em or en dash in shipped text", !/[\u2014\u2013]/.test(`${js}\n${html}\n${readme}\n${Object.values(downloadContent).join("\n")}`)],
  ["agent docs keep current Git and deploy source of truth", agentDocs.includes("https://github.com/StepSaz/ai-ba-toolkit") && agentDocs.includes("Production branch: `main`") && agentDocs.includes("Netlify CI/CD") && agentDocs.includes("docs/current-state.md") && !/[\u2014\u2013]/.test(agentDocs)],
  ["public copy uses canonical tool names and avoids old aliases", !["Codex CLI", "Claude.ai", "ChatGPT", "Claude / ChatGPT"].some(text => `${js}\n${html}\n${downloadContent["init-workspace-prompt.md"]}`.includes(text)) && ["Codex", "Claude Code", "Gemini in browser", "Perplexity in browser"].every(text => js.includes(text) || downloadContent["init-workspace-prompt.md"].includes(text))],
  ["init prompt and toolbox are explained inline before the source links", js.includes("The init prompt and the toolbox") && js.includes("Init-промпт и ящик с инструментами") && js.indexOf("one paste that scaffolds") !== -1 && js.indexOf("one paste that scaffolds") < js.indexOf("t.me/psyreq/251")],
  ["meeting notes route exists in both languages", js.includes("meeting notes") && js.includes("заметки")],
  ["model-to-model consultation field note is present", js.includes("Gemini") && js.includes("Codex") && js.includes("Claude")],
  ["honest field cases are present", js.includes("Kesha") && js.includes("CV Hero")],
  ["required source posts are linked", ["89", "129", "156", "195", "197", "200", "238", "251", "257"].every(id => js.includes(`t.me/psyreq/${id}`))],

  // --- Interactions + persistence ---
  ["one-click copy is implemented", js.includes("navigator.clipboard.writeText")],
  ["downloadable artifacts are linked", downloads.every(file => js.includes(file))],
  ["Start Here contains a guided lab with inline before-after demo", ["Guided lab", "Before → structured outputs", "BA checkpoint", "Source review gate after PRD and stories"].every(text => js.includes(text))],
  ["guided lab explains the mixed-language demo notes", js.includes("The demo notes are in Russian with embedded English terms") && js.includes("Demo notes идут на русском с вкраплениями рабочего английского")],
  ["guided lab uses sandbox panels", ["lab-panels", "lab-panel", "Source / input", "Prompt / action", "Output / check"].every(text => js.includes(text) || css.includes(text))],
  ["Browse the map opens the overlay only on mobile", js.includes('openNav && window.matchMedia("(max-width: 860px)").matches')],
  ["language, current chapter, and completion persist", js.includes("playbook-lang") && js.includes("playbook-current") && js.includes("playbook-completed")],

  // --- NFR rule: no forced per-story requirement ---
  ["no forced per-story NFR rule in app.js or downloads", !["at least one non-functional requirement per story", "одно нефункциональное требование в каждую story"].some(text => js.includes(text) || Object.values(downloadContent).some(c => c.includes(text)))],

  // --- Source review gate is repeatable (used after PRD and after stories) ---
  ["source review gate prompt specifies use after PRD slice and after user stories", downloadContent["source-review-gate-prompt-en.md"].includes("After the PRD slice") && downloadContent["source-review-gate-prompt-en.md"].includes("After user stories")],

  // --- Old generic content must be gone ---
  ["generic invented content is removed", ["Frame before prompting", "OBS-01", "Five workflows that survive", "Business analysis for systems"].every(text => !js.includes(text))],
  ["docs follow the current Alpha route", docsContent.includes("intermediate notes") && docsContent.includes("PRD slice") && docsContent.includes("user stories")],
  ["planning docs do not reintroduce PersonalOS as a public case label", !docsContent.includes("PersonalOS")],
  ["old toolkit plan is marked archived", oldToolkitPlan.includes("ARCHIVED") && oldToolkitPlan.includes("superseded by") && oldToolkitPlan.includes("AI BA Playbook Alpha")],
  ["BRD is removed from Alpha materials", !/\bBRD\b|brd-template|meeting-notes-to-brd|demo-brd/.test(`${html}\n${js}\n${readme}\n${docsContent}\n${Object.values(downloadContent).join("\n")}`)],
  ["Claude model guidance uses aliases instead of stale full IDs", !/claude-opus-4-7|claude-haiku-4-5\b|claude-sonnet-4-6\b/.test(downloadContent["init-workspace-prompt.md"]) && ["model: `opus`", "model: `sonnet`", "model: `haiku`"].every(text => downloadContent["init-workspace-prompt.md"].includes(text))],

  // --- Visual system for the Playbook reader ---
  ["Playbook component styles exist", [".status-badge", ".app-shell", ".prompt-card", ".copy-button", ".scorecard", ".pipeline", ".guided-lab", ".lab-step", ".lab-example", ".lab-panels", ".lab-panel"].every(selector => css.includes(selector))]
];

const failed = checks.filter(([, result]) => !result);
checks.forEach(([name, result]) => console.log(`${result ? "PASS" : "FAIL"} ${name}`));
if (failed.length) process.exit(1);
