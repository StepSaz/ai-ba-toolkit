import { readFileSync, existsSync } from "node:fs";
import { Script, runInNewContext } from "node:vm";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const js = readFileSync(new URL("../app.js", import.meta.url), "utf8");
// A syntax error anywhere in the content prevents all button handlers from loading.
new Script(js, { filename: "app.js" });
const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");
const currentState = readFileSync(new URL("../docs/current-state.md", import.meta.url), "utf8");
const netlifyToml = readFileSync(new URL("../netlify.toml", import.meta.url), "utf8");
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
  "real-notes",
  "structured-notes",
  "prd-draft",
  "user-stories",
  "check-output",
  "skills",
  "agentic-ba",
  "real-cases",
  "resources"
];
const downloads = [
  "init-workspace-prompt.md",
  "context-template.md",
  "meeting-notes-to-structured-notes-prompt-en.md",
  "meeting-notes-to-structured-notes-prompt-ru.md",
  "structured-notes-to-prd-prompt-en.md",
  "structured-notes-to-prd-prompt-ru.md",
  "prd-to-user-stories-prompt-en.md",
  "prd-to-user-stories-prompt-ru.md",
  "source-review-gate-prompt-en.md",
  "source-review-gate-prompt-ru.md",
  "demo-context.md",
  "demo-meeting-notes.md",
  "demo-structured-notes.md",
  "demo-prd-draft.md",
  "demo-user-stories.md",
  "formats.md",
  "early-access-scorecard.md",
  "early-access-scorecard-ru.md",
  "workflow-to-skill-prompt-en.md",
  "workflow-to-skill-prompt-ru.md"
];
const skillFiles = [
  "skills/README.md",
  "skills/ba-structured-notes/SKILL.md",
  "skills/ba-prd-draft/SKILL.md",
  "skills/ba-user-stories/SKILL.md",
  "skills/ba-source-review-gate/SKILL.md"
];
const skillYamlFiles = [
  "skills/ba-structured-notes/agents/openai.yaml",
  "skills/ba-prd-draft/agents/openai.yaml",
  "skills/ba-user-stories/agents/openai.yaml",
  "skills/ba-source-review-gate/agents/openai.yaml"
];
const downloadContent = Object.fromEntries(downloads.map(file => [
  file,
  readFileSync(new URL(`../downloads/${file}`, import.meta.url), "utf8")
]));
const skillContent = Object.fromEntries(skillFiles.map(file => [
  file,
  readFileSync(new URL(`../${file}`, import.meta.url), "utf8")
]));
const attributionUrls = [
  "https://sazanavets.cc/",
  "https://sazanavets.cc/toolkit/",
  "https://t.me/psyreq"
];
const ruAttributionFiles = new Set([
  "early-access-scorecard-ru.md",
  "meeting-notes-to-structured-notes-prompt-ru.md",
  "structured-notes-to-prd-prompt-ru.md",
  "prd-to-user-stories-prompt-ru.md",
  "source-review-gate-prompt-ru.md",
  "workflow-to-skill-prompt-ru.md"
]);
const distributedMarkdownContent = [
  ...Object.entries(downloadContent).map(([file, text]) => ({
    file,
    text,
    language: ruAttributionFiles.has(file) ? "ru" : "en"
  })),
  ...Object.entries(skillContent).map(([file, text]) => ({
    file,
    text,
    language: "en"
  }))
];
const skillYamlContent = Object.fromEntries(skillYamlFiles.map(file => [
  file,
  readFileSync(new URL(`../${file}`, import.meta.url), "utf8")
]));
const skillMarkdownEntries = Object.entries(skillContent).filter(([file]) => file.endsWith("SKILL.md"));
const skillFrontmatters = skillMarkdownEntries.map(([, text]) => text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "");
const skillHrefs = [...js.matchAll(/href=\\"(skills\/[^"]+)\\"/g)].map(match => match[1]);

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
const statusIds = [...statusBlock.matchAll(/^\s*"([^"]+)":/gm)].map(match => match[1]);
const chaptersStart = js.indexOf("const chapters");
const enSkillsStart = js.indexOf('    "skills": {', chaptersStart);
const enAgenticStart = js.indexOf('    "agentic-ba": {', enSkillsStart);
const ruChaptersStart = js.indexOf("  ru: {", enAgenticStart);
const ruSkillsStart = js.indexOf('    "skills": {', ruChaptersStart);
const ruAgenticStart = js.indexOf('    "agentic-ba": {', ruSkillsStart);
const skillsChapterBlocks = [
  js.slice(enSkillsStart, enAgenticStart),
  js.slice(ruSkillsStart, ruAgenticStart)
];
const chaptersEnd = js.indexOf("\n};", ruChaptersStart);
// Source of a single chapter, bounded by the next chapter id in ORDER.
const chapterSource = (lang, id) => {
  const from = js.indexOf(`    "${id}": {`, lang === "en" ? chaptersStart : ruChaptersStart);
  if (from < 0) return "";
  const nextId = chapterIds[chapterIds.indexOf(id) + 1];
  const to = nextId ? js.indexOf(`    "${nextId}": {`, from) : -1;
  return js.slice(from, to > from ? to : (lang === "en" ? ruChaptersStart : chaptersEnd));
};
const skillSourceUrls = [
  "https://agentskills.io/skill-creation/best-practices",
  "https://claude.com/blog/lessons-from-building-claude-code-how-we-use-skills",
  "https://resources.anthropic.com/hubfs/The-Complete-Guide-to-Building-Skill-for-Claude.pdf"
];
const agenticMcpSourceUrls = [
  "https://learn.chatgpt.com/docs/extend/mcp",
  "https://cursor.com/docs/mcp",
  "https://code.claude.com/docs/en/mcp"
];
const embeddedFormats = downloadContent["init-workspace-prompt.md"].match(/### formats\.md[\s\S]*?````markdown\n([\s\S]*?)\n````/)?.[1] ?? "";
const currentProductCopy = [html, js, readme, currentState, ...Object.values(downloadContent)].join("\n");
const structuredNotesFiles = [
  "meeting-notes-to-structured-notes-prompt-en.md",
  "meeting-notes-to-structured-notes-prompt-ru.md",
  "structured-notes-to-prd-prompt-en.md",
  "structured-notes-to-prd-prompt-ru.md",
  "demo-structured-notes.md"
];
const legacyIntermediateNotesFiles = [
  "meeting-notes-to-intermediate-notes-prompt-en.md",
  "meeting-notes-to-intermediate-notes-prompt-ru.md",
  "intermediate-notes-to-prd-prompt-en.md",
  "intermediate-notes-to-prd-prompt-ru.md",
  "demo-intermediate-notes.md"
];
const firstHeadScript = html.match(/<head>[\s\S]*?<script>([\s\S]*?)<\/script>/)?.[1] ?? "";
const normalizedToolkitUrl = (pathname, search = "", hash = "") => {
  let target = null;
  runInNewContext(firstHeadScript, {
    location: {
      pathname,
      search,
      hash,
      replace: value => { target = value; }
    }
  });
  return target;
};

const checks = [
  ["approved hero illustration exists", existsSync(new URL("../assets/hero-warsaw-office.png", import.meta.url))],
  ["all Early Access downloads exist", downloads.every(file => existsSync(new URL(`../downloads/${file}`, import.meta.url)))],
  ["Early Access downloads are not truncated", Object.values(downloadContent).every(text => text.length > 200)],
  ["minimal skills pack files exist", skillFiles.every(file => existsSync(new URL(`../${file}`, import.meta.url)))],
  ["minimal skills pack files are not truncated", Object.values(skillContent).every(text => text.length > 200)],
  [
    "distributed Markdown carries canonical attribution",
    distributedMarkdownContent.every(({ text }) =>
      attributionUrls.every(url => text.includes(url))
    )
  ],
  [
    "distributed Markdown names Stepan as author",
    distributedMarkdownContent.every(({ text, language }) =>
      language === "ru"
        ? text.includes("Автор: [Степан Сазанавец]")
        : text.includes("Author: [Stepan Sazanavets]")
    )
  ],
  [
    "distributed Markdown uses the matching footer language",
    distributedMarkdownContent.every(({ text, language }) =>
      language === "ru"
        ? text.includes("Канонический источник: [AI BA/PO Playbook]")
          && text.includes("Больше практики AI для BA/PO: [@psyreq]")
        : text.includes("Canonical source: [AI BA/PO Playbook]")
          && text.includes("More practical AI for BA/PO: [@psyreq]")
    )
  ],
  ["skills pack interface metadata files exist", skillYamlFiles.every(file => existsSync(new URL(`../${file}`, import.meta.url)))],
  ["skills pack interface metadata files are not truncated", Object.values(skillYamlContent).every(text => text.length > 50)],
  ["every download is real Markdown with an H1", Object.values(downloadContent).every(text => /^#\s+\S/m.test(text.trimStart()))],
  ["every skill file has required frontmatter", skillMarkdownEntries.every(([, text]) => /^---\nname: [a-z0-9-]+\ndescription: .+\n---\n\n# /s.test(text))],
  ["skill frontmatter avoids unquoted YAML colon scalars", skillFrontmatters.every(frontmatter => !/^description: [^"'\n]*: /m.test(frontmatter))],
  ["skills pack has no template placeholders or paste markers", !/TODO|\[TODO|PASTE .* BELOW|ВСТАВЬ .* НИЖЕ/.test(Object.values(skillContent).join("\n"))],
  ["skills pack preserves Case 1 review boundaries", skillContent["skills/ba-prd-draft/SKILL.md"].includes("does not create user stories") && skillContent["skills/ba-user-stories/SKILL.md"].includes("If the PRD draft has not passed source review") && skillContent["skills/ba-source-review-gate/SKILL.md"].includes("PRD draft review") && skillContent["skills/ba-source-review-gate/SKILL.md"].includes("User stories review")],
  ["init prompt keeps project anchors", ["AGENTS.md", "CLAUDE.md", "formats.md", "INVEST"].every(text => downloadContent["init-workspace-prompt.md"].includes(text))],
  ["init prompt keeps the full 7-step skeleton and artifact folders", inOrder(downloadContent["init-workspace-prompt.md"], ["## Step 1", "## Step 2", "## Step 3", "## Step 4", "## Step 5", "## Step 6", "## Step 7"]) && ["artifacts/", "structured-notes/", "prd/", "use-cases/", "user-stories/", "diagrams/"].every(text => downloadContent["init-workspace-prompt.md"].includes(text))],
  ["init prompt stays cross-tool portable", ["Codex", "Claude Code"].every(text => downloadContent["init-workspace-prompt.md"].includes(text))],
  ["init prompt uses the compact PRD draft contract", ["Product overview", "Target users", "Open questions before build", "Traceability notes"].every(text => downloadContent["init-workspace-prompt.md"].includes(text)) && !["User Personas", "User Journey Map", "Features (detailed", "Technical Considerations", "Implementation Phases"].some(text => downloadContent["init-workspace-prompt.md"].includes(text))],
  ["init prompt embeds the canonical formats file verbatim", embeddedFormats === downloadContent["formats.md"].trimEnd()],
  ["Codex onboarding detects current skills and plugins", ["Codex supports skills and plugins", "Check the available skills and plugins first", "If `superpowers` is available", "Offer installation only with my approval"].every(text => downloadContent["init-workspace-prompt.md"].includes(text)) && !["Codex does not have a Claude Code plugin manager", "doesn't run on Codex directly"].some(text => downloadContent["init-workspace-prompt.md"].includes(text))],
  ["formats collection keeps verified artifact sections", ["## Structured Notes", "## PRD", "## User Story", "PlantUML", "Mermaid"].every(text => downloadContent["formats.md"].includes(text))],
  ["formats collection keeps the BA artifact rules", ["No implementation details", "No test cases", "Given-When-Then", "INVEST"].every(text => downloadContent["formats.md"].includes(text))],
  ["workflow prompt downloads follow the Early Access route", [
    ["meeting-notes-to-structured-notes-prompt-en.md", "raw meeting notes", "structured notes"],
    ["structured-notes-to-prd-prompt-en.md", "structured notes", "PRD draft"],
    ["prd-to-user-stories-prompt-en.md", "PRD draft", "user stories"],
    ["meeting-notes-to-structured-notes-prompt-ru.md", "сырые заметки", "структурированные заметки"],
    ["structured-notes-to-prd-prompt-ru.md", "структурированные заметки", "PRD draft"],
    ["prd-to-user-stories-prompt-ru.md", "PRD draft", "user stories"]
  ].every(([file, start, end]) => downloadContent[file].includes(start) && downloadContent[file].includes(end))],
  ["copy prompts use loud paste markers", [
    "===== PASTE MEETING NOTES OR TRANSCRIPT BELOW =====",
    "===== PASTE STRUCTURED NOTES BELOW =====",
    "===== PASTE PRD DRAFT BELOW =====",
    "===== PASTE SOURCE MATERIAL BELOW =====",
    "===== ВСТАВЬ СЫРЫЕ ЗАМЕТКИ ИЛИ ТРАНСКРИПТ НИЖЕ =====",
    "===== ВСТАВЬ СТРУКТУРИРОВАННЫЕ ЗАМЕТКИ НИЖЕ =====",
    "===== ВСТАВЬ PRD DRAFT НИЖЕ =====",
    "===== ВСТАВЬ ИСХОДНЫЕ МАТЕРИАЛЫ НИЖЕ ====="
  ].every(text => js.includes(text) && Object.values(downloadContent).some(content => content.includes(text)))],
  ["copy story prompt accepts both PRD draft and structured notes", jsConst("STORIES_PROMPT_EN").includes("===== PASTE PRD DRAFT BELOW =====") && jsConst("STORIES_PROMPT_EN").includes("===== PASTE STRUCTURED NOTES BELOW =====") && jsConst("STORIES_PROMPT_RU").includes("===== ВСТАВЬ PRD DRAFT НИЖЕ =====") && jsConst("STORIES_PROMPT_RU").includes("===== ВСТАВЬ СТРУКТУРИРОВАННЫЕ ЗАМЕТКИ НИЖЕ =====")],
  ["inline PRD prompts require source review before stories", jsConst("PRD_PROMPT_EN").includes("run the source review gate prompt before moving to user stories") && jsConst("PRD_PROMPT_RU").includes("запусти source review gate перед переходом к user stories")],
  ["workflow prompt includes an explicit AI review gate", ["AI review gate", "unsupported claims", "hallucinations", "ambiguous", "AI-ревью", "галлюцинации"].every(text => js.includes(text) || Object.values(downloadContent).some(content => content.includes(text)))],
  ["source review gate prompt downloads are bilingual and artifact-neutral", downloadContent["source-review-gate-prompt-en.md"].includes("draft artifact") && downloadContent["source-review-gate-prompt-en.md"].includes("unsupported claims") && downloadContent["source-review-gate-prompt-ru.md"].includes("черновой артефакт") && downloadContent["source-review-gate-prompt-ru.md"].includes("неподтверждённые утверждения")],
  ["demo case downloads show raw input and the three Early Access outputs", downloadContent["demo-context.md"].includes("Self-service refund") && downloadContent["demo-meeting-notes.md"].includes("200 тикетов") && downloadContent["demo-structured-notes.md"].includes("Contradictions") && downloadContent["demo-prd-draft.md"].includes("PRD Draft") && downloadContent["demo-user-stories.md"].includes("INVEST")],
  ["demo chain does not invent a finance threshold", !/500\s*EUR|EUR\s*50/.test(`${js}\n${Object.values(downloadContent).join("\n")}`)],
  ["demo chain does not lock a refund window", !/\b14[- ]day\b|\b14\s+days\b|14\s+дн/i.test(`${js}\n${Object.values(downloadContent).join("\n")}`)],
  ["demo preserves provider settlement as provider settlement", downloadContent["demo-structured-notes.md"].includes("Payment provider settlement can take 3-5 business days") && downloadContent["demo-prd-draft.md"].includes("provider settlement can still take 3-5 business days") && !/3-5 days for support|3-5 day response time|first response time/i.test(`${downloadContent["demo-structured-notes.md"]}\n${downloadContent["demo-prd-draft.md"]}`)],
  ["demo preserves the stated 30 percent ticket reduction target", downloadContent["demo-structured-notes.md"].includes("30% reduction") && downloadContent["demo-prd-draft.md"].includes("30% reduction") && !downloadContent["demo-structured-notes.md"].includes("did not define a target reduction")],
  ["demo context keeps unresolved scope out of in-scope", downloadContent["demo-context.md"].includes("Open to confirm") && !downloadContent["demo-context.md"].includes("Partial refunds if they are needed for MVP value.")],
  ["demo PRD keeps success metrics measurable", downloadContent["demo-prd-draft.md"].includes("30% reduction") && !downloadContent["demo-prd-draft.md"].includes("Customers understand that provider settlement")],
  ["demo stories do not add unsupported finance behavior", !/approve or reject|unnecessary finance approval notes/i.test(downloadContent["demo-user-stories.md"])],
  ["context template stays minimal and indexed", downloadContent["context-template.md"].length < 1200 && ["## Goal", "## Scope", "## Key Constraints", "## Stakeholders", "## Current State"].every(text => downloadContent["context-template.md"].includes(text))],
  ["context template keeps decisions separate", downloadContent["context-template.md"].includes("decisions.md") && !downloadContent["context-template.md"].includes("## Decisions")],
  ["scorecard includes all five Early Access checks in order", inOrder(downloadContent["early-access-scorecard.md"], ["Time before vs now", "Correction iterations", "Review findings", "Context survival", "Team usability"])],
  ["scorecard ends with a decision and adds no sixth check", downloadContent["early-access-scorecard.md"].includes("## Decision") && !downloadContent["early-access-scorecard.md"].includes("### 6.")],
  ["Case 1 benchmark interview download is bilingual", existsSync(new URL("../downloads/early-access-scorecard-ru.md", import.meta.url)) && downloadContent["early-access-scorecard.md"].includes("Interview me one question at a time") && downloadContent["early-access-scorecard-ru.md"].includes("Задавай мне по одному вопросу")],

  // --- App shell: cover + learning reader ---
  ["Playbook brand is present", html.includes("AI BA/PO PLAYBOOK")],
  ["approved pixel-art cover is retained as the entry page", html.includes('id="cover"') && html.includes("assets/hero-warsaw-office.png")],
  ["local preview does not load production assets through a base tag", !html.includes("<base ")],
  ["cover has a Start Playbook entry control", html.includes('id="start-playbook"')],
  ["cover credits the author, release month, portfolio, and channel in both languages", html.includes('class="cover-credit"') && html.includes('href="https://sazanavets.cc/"') && html.includes('href="https://t.me/psyreq"') && ["Made by", "Stepan Sazanavets", "June 2026", "Степан Сазанавец", "июнь 2026", "канал @psyreq"].every(text => js.includes(text) || html.includes(text)) && !js.includes('coverMadeBy: "Сделал"')],
  ["cover has one chapter-browser entry in the top toolbar", html.includes('id="cover-chapter-picker"') && html.includes('id="cover-chapter-nav"') && html.includes('id="cover-chapters"') && !html.includes('id="browse-map"') && js.includes('$("#cover-chapters").addEventListener("click", openCoverPicker)') && !js.includes("coverBrowse")],
  ["cover chapter picker enters the reader only after a chapter choice", js.includes('$("#cover-chapter-nav").addEventListener("click"') && js.includes("enterChapterFromCover(btn.dataset.goto)") && js.includes("closeCoverPicker()")],
  ["cover chapter picker opens from the left like the reader sidebar", css.includes("inset: 0 auto 0 0") && css.includes("width: min(86vw, var(--sidebar-w))") && css.includes("border-right: 1px solid var(--line)")],
  ["cover chapter picker restores focus only when staying on the cover", js.includes("const closeCoverPicker = (restoreFocus = true) =>") && js.includes('if (restoreFocus) $("#cover-chapters").focus()') && js.includes("closeCoverPicker(false)")],
  ["cover offers a localized confirmed progress reset", html.includes('id="reset-progress"') && ["Start over", "Начать заново", "Start over and clear your Case 1 progress?", "Начать заново и сбросить прогресс Кейса 1?"].every(text => js.includes(text)) && js.includes("window.confirm(t().resetConfirm)")],
  ["progress reset clears route state, restores Start Here, and preserves language", js.includes("localStorage.removeItem(KEY_CURRENT)") && js.includes("localStorage.removeItem(KEY_COMPLETED)") && js.includes("current = CASE_ROUTE[0]") && !js.includes("localStorage.removeItem(KEY_LANG)")],
  ["app shell, sidebar nav, and focused reader exist", html.includes('id="app-shell"') && html.includes('id="chapter-nav"') && html.includes('id="reader"')],
  ["reader has an explicit Home/Cover navigation control", html.includes('id="to-cover"') && js.includes("home") && js.includes("data-home") && js.includes("showCover()")],
  ["reader has a render target and a next-step action", html.includes('id="reader-body"') && html.includes('id="next-step"')],
  ["language controls exist", html.includes('data-lang="en"') && html.includes('data-lang="ru"')],
  ["mobile menu control exists", html.includes('id="menu-toggle"')],
  ["mobile sidebar stays above the mobile toolbar", /@media \(max-width: 860px\)[\s\S]*?\.sidebar \{[\s\S]*?z-index: 31;/.test(css)],
  ["canonical production path documented", html.includes("https://sazanavets.cc/toolkit")],
  ["the slashless toolkit URL normalizes to the canonical path", normalizedToolkitUrl("/toolkit", "?source=qa", "#start-here") === "/toolkit/?source=qa#start-here" && normalizedToolkitUrl("/toolkit/") === null && html.indexOf(firstHeadScript) < html.indexOf('<link rel="stylesheet" href="styles.css">')],
  ["reader exposes an Early Access feedback hook", html.includes("sidebar-feedback") && js.includes("Early Access - report an issue") && js.includes("Ранний доступ - сообщить о проблеме")],
  ["issue reports point to the dedicated Telegram contact", html.includes('sidebar-feedback" href="https://t.me/stepan_builds"') && js.includes("@stepan_builds") && js.includes("сообщить о проблеме") && (js.match(/https:\/\/t\.me\/stepan_builds/g) || []).length >= 4],
  ["Start Here lists prerequisites and install paths", js.includes("Before you start") && js.includes("Перед стартом") && js.includes("claude.ai/install.sh") && js.includes("chatgpt.com/codex/install.sh") && !js.includes("npm i -g")],
  ["Start Here suggests the split-screen working setup", js.includes("half your screen") && js.includes("половину экрана")],
  ["Start Here is framed as Case 1", js.includes("Case 1") && js.includes("Кейс 1") && js.includes("first complete route") && js.includes("первый законченный маршрут")],
  ["Case 1 is split into sequential chapters", [
    "Start here - Case 1",
    "Set up the AI workspace",
    "Add real notes",
    "Create structured notes",
    "Create a PRD draft",
    "Create user stories",
    "Score Case 1",
    "Начни здесь - Кейс 1",
    "Собери AI-окружение",
    "Добавь реальные заметки",
    "Сделай структурированные заметки",
    "Сделай PRD draft",
    "Сделай user stories",
    "Оцени Кейс 1"
  ].every(text => js.includes(text))],
  ["Start Here links to Case 1 route chapters", ["#workspace", "#real-notes", "#structured-notes", "#prd-draft", "#user-stories", "#check-output"].every(hash => js.includes(`href=\\"${hash}\\"`))],
  ["Case 1 chapters are not framed as optional deep dives", !js.includes("optional deep dives") && !js.includes("опциональные углубления")],
  ["next-level and reference chapters are framed outside the route without unnumbered sidebar references", js.includes("is the next level after Case 1, not a route step") && js.includes("следующий уровень после Кейса 1, а не шаг маршрута") && !js.includes("Chapters 10 and 11 are not route steps") && !js.includes("Главы 10 и 11 - не шаги маршрута")],
  ["the Skills chapter is reachable from the route, not only from the sidebar", ["start-here", "workspace", "resources"].every(id => {
    const en = chapterSource("en", id);
    const ru = chapterSource("ru", id);
    return en.includes('href=\\"#skills\\"') && ru.includes('href=\\"#skills\\"');
  }) && js.includes('data-goto="skills">${ui.routeDone.nextChapter}') && ["Open the Skills chapter", "Открыть главу Skills"].every(text => js.includes(text))],
  ["Agentic BA uses only the delivery label", !js.includes("navInProgress") && !js.includes("chapter in progress") && !js.includes("глава в работе") && js.includes('"to-be-delivered": "to be delivered"')],
  ["chapters are deep-linkable via hash routing", js.includes("hashchange") && js.includes("location.hash")],
  ["Case 1 completion milestone has no redundant scorecard action", js.includes("routeDone") && js.includes("Case 1 complete") && !js.includes('data-goto="check-output">${ui.routeDone.cta}') && !js.includes('cta: "Open the scorecard"') && !js.includes('cta: "Открыть scorecard"')],
  ["Case 1 completion milestone stays on Score Case 1", js.includes("const completedScore = routeDone && current === CASE_ROUTE[CASE_ROUTE.length - 1]") && js.includes("const milestone = completedScore")],
  ["completed Score Case 1 hides its mark-done action", js.includes("const completedScore = routeDone && current === CASE_ROUTE[CASE_ROUTE.length - 1]") && js.includes("nextBtn.hidden = completedScore || current === REFERENCE_CHAPTERS[REFERENCE_CHAPTERS.length - 1]")],
  ["Case 1 progress counts only the seven route chapters", js.includes('const CASE_ROUTE = ORDER.slice(0, ORDER.indexOf("skills"))') && js.includes("CASE_ROUTE.filter(id => completed.includes(id)).length") && js.includes("const total = CASE_ROUTE.length")],
  ["sidebar separates Case 1, the next level, and reference materials", js.includes('const NEXT_LEVEL_CHAPTERS = ["skills", "agentic-ba"]') && js.includes('const REFERENCE_CHAPTERS = ["real-cases", "resources"]') && ["Case 1", "Next level", "Следующий уровень", "Reference materials", "Справочные материалы"].every(text => js.includes(text)) && js.includes("NEXT_LEVEL_CHAPTERS.map(id => renderChapterLink(id, { showIndex: false }))") && !js.includes("navInProgress")],
  ["Skills, Agentic BA, and reference links render without numbered progress indices", js.includes("NEXT_LEVEL_CHAPTERS.map(id => renderChapterLink(id, { showIndex: false }))") && js.includes("REFERENCE_CHAPTERS.map(id => renderChapterLink(id, { showIndex: false }))")],
  ["chapter order moves from Skills to Agentic BA without changing Case 1 progress", statusIds.slice(0, 7).join(",") === ["start-here", "workspace", "real-notes", "structured-notes", "prd-draft", "user-stories", "check-output"].join(",") && statusIds[7] === "skills" && statusIds[8] === "agentic-ba" && !statusIds.slice(0, 7).includes("skills") && !statusIds.slice(0, 7).includes("agentic-ba") && js.includes("goTo(ORDER[idx + 1])") && js.includes("goTo(ORDER[idx - 1])")],
  ["Case 1 route stops before Agentic BA", js.includes("current === CASE_ROUTE[CASE_ROUTE.length - 1]") && js.includes("renderChapter();")],
  ["Agentic BA cannot be marked completed", js.includes('const COMPLETABLE = [...CASE_ROUTE, "skills"]') && js.includes("if (!COMPLETABLE.includes(id)) return;") && js.includes("nextReference")],
  ["only Case 1 and Skills IDs can persist as completed", js.includes("filter(id => COMPLETABLE.includes(id))") && js.includes("if (!COMPLETABLE.includes(id)) return;")],
  ["Skills has its own done action and does not lead with the undelivered chapter", js.includes('doneBtn.hidden = current !== "skills" || completed.includes("skills")') && js.includes('nextBtn.classList.toggle("button-primary", current !== "skills")') && js.includes('nextBtn.classList.toggle("button-ghost", current === "skills")') && html.includes('id="mark-done"')],
  ["a completed Skills chapter is ticked in the sidebar", js.includes("const done = COMPLETABLE.includes(id) && completed.includes(id)") && js.includes("const hasMarker = showIndex || done")],
  ["reference pages expose navigation without completion actions", js.includes("current === REFERENCE_CHAPTERS[REFERENCE_CHAPTERS.length - 1]") && js.includes("if (CASE_ROUTE.includes(current))") && js.includes("nextResource")],
  ["legacy chapter ids migrate to the nearest current chapters", ["feed-real-work", "ba-workflows", "templates", "intermediate-notes"].every(id => js.includes(`"${id}"`)) && js.includes("normalizeChapterId") && js.includes("new Set(stored.map(normalizeChapterId))")],
  ["completion milestone offers email, share, and feedback to the channel", js.includes("data-subscribe") && js.includes("data-share") && js.includes("navigator.share") && js.includes("t.me/psyreq") && ["Get new chapters by email", "Получать новые главы на почту", "Share the playbook"].every(text => js.includes(text))],
  ["PostHog analytics is wired with the dedicated EU project and funnel events", html.includes("phc_mqjBjAqYdr7vEF7mkKm78V8hfdsPj9yvgfSeb6kco6vo") && html.includes("https://eu.i.posthog.com") && ["window.posthog", '"landing"', '"chapter"', '"download"', '"share"', '"route-complete"', '"email-signup"'].every(t => js.includes(t))],
  ["PostHog stays cookieless and manual-only", ["cookieless_mode: \"always\"", "autocapture: false", "capture_pageview: false", "capture_pageleave: false", "disable_session_recording: true"].every(t => html.includes(t)) && !/umami/i.test(`${html}\n${js}`)],
  ["PostHog landing attribution cannot block app initialization", js.includes("const trackLanding = () => {\n  try {") && js.includes("  } catch (_) {}\n};")],
  ["PostHog captures one landing before deep-link app entry", ["path: location.pathname", "chapter: current", "lang", '"utm_source"', '"utm_medium"', '"utm_campaign"', 'track("landing", landingData)'].every(text => js.includes(text)) && (js.match(/\btrackLanding\(\);/g) || []).length === 1 && inOrder(js, ["const initHash = normalizeChapterId(location.hash.slice(1));", "if (ORDER.includes(initHash)) {", "current = initHash;", "localStorage.setItem(KEY_CURRENT, current);", "trackLanding();", "if (ORDER.includes(initHash)) {", "enterApp();"])],
  ["PostHog tracks the same-host portfolio loop-back", js.includes('url.origin === location.origin && url.pathname === "/"') && js.includes("url.origin !== location.origin || isPortfolio")],
  ["PostHog classifies only real file links as downloads", js.includes('if (dl && dl.hasAttribute("download")) track("download"')],

  // --- Email capture: static Netlify fake-door form in the sidebar ---
  ["email capture is a static Netlify form with spam protection", html.includes('name="playbook-updates"') && html.includes('data-netlify="true"') && html.includes('netlify-honeypot="bot-field"') && html.includes('name="form-name" value="playbook-updates"')],
  ["email capture copy is bilingual and honest about updates", ["New chapters by email", "Skills Pack updates and new chapters", "Новые главы на почту", "обновления Skills Pack и новые главы"].every(text => js.includes(text))],
  ["email capture has a real field label and bilingual privacy note", html.includes('for="email-capture-input" data-i18n="emailLabel"') && ["Email for chapter updates", "Почта для обновлений", "Unsubscribe or delete request: @stepan_builds", "Отписка или удаление: @stepan_builds"].every(text => js.includes(text))],
  ["email capture submits in place and localizes placeholder and status", js.includes('$("#email-capture").addEventListener("submit"') && js.includes("new URLSearchParams(new FormData(form))") && js.includes("syncEmailCapture") && ["emailPlaceholder", "emailDone", "emailError"].every(key => js.includes(key))],
  ["milestone subscribe reuses the single Netlify email form", js.includes("[data-subscribe]") && (html.match(/name=\"playbook-updates\"/g) || []).length === 1],
  ["email signup is tracked with source after successful submit", inOrder(js, ['status.dataset.key = "emailDone"', 'track("email-signup", { source: emailSource, lang })', 'emailSource = "sidebar"']) && !inOrder(js, ['status.dataset.key = "emailError"', 'track("email-signup"'])],

  // --- Chapter model + availability labels ---
  ["every Early Access chapter id is defined", chapterIds.every(id => js.includes(`"${id}"`))],
  ["only Agentic BA is marked to be delivered", statusBlock.includes('"agentic-ba": "to-be-delivered"') && chapterIds.filter(id => id !== "agentic-ba").every(id => statusBlock.includes(`"${id}": "available"`))],
  ["working chapters do not render status badges", js.includes('status !== "available"') && js.includes('"to-be-delivered": "to be delivered"')],
  ["chapters are reachable non-linearly from the nav", js.includes("chapter-nav") && js.includes("data-goto")],

  // --- Truthful, sourced bilingual content ---
  ["product maturity is Early Access v0.3 in both languages", ["Early Access · v0.3", "Ранний доступ · v0.3"].every(text => currentProductCopy.includes(text))],
  ["old Alpha v0.1 maturity labels are absent from active surfaces", !/Alpha \(v0\.1\)|Alpha · v0\.1|Альфа · v0\.1|Альфа v0\.1/.test(`${html}\n${readme}\n${currentState}\n${agentDocs}`)],
  ["public downloads do not use old Alpha maturity wording", !/Alpha (Scorecard|workflow|route)|скоркарта Альфы|воркфлоу Альфы|маршруте Альфы/.test(Object.values(downloadContent).join("\n"))],
  ["skills pack is visible without claiming Agentic BA is delivered", ["Skills Pack", "ba-structured-notes", "ba-prd-draft", "ba-user-stories", "ba-source-review-gate", "Prompts: copy into any capable chat", "Skills: drop into Codex or Claude Code", "not the Agentic BA chapter", "Skills Pack", "не глава Agentic BA"].every(text => js.includes(text) || readme.includes(text) || currentState.includes(text))],
  ["skills pack install path is explicit in both languages", ["Each link is that skill's SKILL.md", "skills/ba-structured-notes/SKILL.md", "~/.claude/skills/", "Каждая ссылка скачивает SKILL.md", "сохрани файл как SKILL.md"].every(text => js.includes(text)) && ["If you download from the Playbook site", "agents/openai.yaml"].every(text => skillContent["skills/README.md"].includes(text))],
  ["skills pack app links point to existing files", skillHrefs.length >= 8 && skillHrefs.every(file => existsSync(new URL(`../${file}`, import.meta.url)))],
  ["skills pack downloads use distinct filenames", ["download=\\\"ba-structured-notes-SKILL.md\\\"", "download=\\\"ba-prd-draft-SKILL.md\\\"", "download=\\\"ba-user-stories-SKILL.md\\\"", "download=\\\"ba-source-review-gate-SKILL.md\\\""].every(text => js.includes(text))],
  ["Skills chapter is a working chapter before Agentic BA", statusBlock.includes('"skills": "available"') && js.indexOf('"skills": "available"') < js.indexOf('"agentic-ba": "to-be-delivered"') && js.indexOf('"skills": {', js.indexOf("const chapters")) < js.indexOf('"agentic-ba": {', js.indexOf("const chapters"))],
  ["Skills chapter explains the full anatomy in both languages", [
    "Trigger and description",
    "Inputs",
    "Sources of truth",
    "Workflow",
    "Output contract or template",
    "Gotchas",
    "Approval and stop conditions",
    "Validation and test scenarios",
    "Триггер и description",
    "Входы",
    "Источники правды",
    "Выходной контракт или шаблон",
    "Грабли",
    "Подтверждения и условия остановки",
    "Валидация и тестовые сценарии"
  ].every(text => js.includes(text))],
  ["Skills chapter walks through ba-structured-notes from raw dictation", [
    "ba-structured-notes",
    "Dictate the messy process",
    "Надиктуй грязный процесс",
    "raw meeting notes, a transcript, or extracted text",
    "сырые заметки, транскрипт или извлечённый текст",
    "does not create a PRD or user stories",
    "не создаёт PRD или user stories"
  ].every(text => js.includes(text))],
  ["Skills chapter keeps MCP outside its scope", skillsChapterBlocks.every(block => !/\bMCP\b|Model Context Protocol/i.test(block))],
  ["Agentic BA owns MCP discovery and custom-server guidance", [
    "Field note: when a ready-made MCP server does not exist",
    "Полевая заметка: когда готового MCP server нет",
    "once a server is configured and authorized, it can connect an agent to external systems",
    "после настройки сервера и авторизации может подключить агента к внешним системам",
    "Codex, Cursor, and Claude Code can help investigate the options and build a custom MCP server",
    "Codex, Cursor и Claude Code могут помочь найти вариант и собрать custom MCP server",
    "I use [Confluence or Grafana] at [URL]",
    "Я использую [Confluence или Grafana] по адресу [URL]",
    "Do not request secrets in chat, install anything, change configuration, or build the server until I approve",
    "Не проси секреты в чате, ничего не устанавливай, не меняй конфиг и не собирай server без моего подтверждения"
  ].every(text => chapterSource("en", "agentic-ba").includes(text) || chapterSource("ru", "agentic-ba").includes(text))],
  ["each locale renders every official Agentic BA MCP source link once", ["en", "ru"].every(lang => {
    const block = chapterSource(lang, "agentic-ba");
    const links = [...block.matchAll(/href: "(https:[^"]+)"/g)].map(match => match[1]);
    return agenticMcpSourceUrls.every(url => links.filter(link => link === url).length === 1);
  })],
  ["Skills chapter links the two main sources and optional deep dive", [
    "https://agentskills.io/skill-creation/best-practices",
    "https://claude.com/blog/lessons-from-building-claude-code-how-we-use-skills",
    "https://resources.anthropic.com/hubfs/The-Complete-Guide-to-Building-Skill-for-Claude.pdf",
    "Optional deep dive",
    "Опциональное погружение"
  ].every(text => js.includes(text))],
  ["each locale renders exactly the approved Skills chapter source links", skillsChapterBlocks.every(block => {
    const links = [...block.matchAll(/href: "(https:[^"]+)"/g)].map(match => match[1]);
    return links.length === skillSourceUrls.length && links.every((link, index) => link === skillSourceUrls[index]);
  })],
  ["skill drafting prompt is downloadable like every other route prompt in both languages", [["en", "workflow-to-skill-prompt-en.md", "SKILL_CREATOR_PROMPT_EN"], ["ru", "workflow-to-skill-prompt-ru.md", "SKILL_CREATOR_PROMPT_RU"]].every(([lang, file, constant]) =>
    chapterSource(lang, "skills").includes(`file: "${file}"`) && downloadContent[file].includes(jsConst(constant).trim()))],
  ["every skill in the pack ships validation and both sides of its trigger", skillMarkdownEntries.every(([, text]) => text.includes("## Validation") && text.includes("## Trigger Tests") && text.includes("Should trigger:") && text.includes("Should not trigger:"))],
  ["skill drafting prompt requires review before installation and trigger tests", [
    "study my real process, examples, and corrections",
    "2-3 positive test cases",
    "at least one non-trigger case",
    "Show me the draft and tests first",
    "do not install or write the skill files until I approve",
    "изучи мой реальный процесс, примеры и коррекции",
    "2-3 позитивных тест-кейса",
    "минимум один non-trigger case",
    "Сначала покажи черновик и тесты",
    "не устанавливай и не записывай файлы skill без моего подтверждения"
  ].every(text => js.includes(text))],
  ["Skills chapter separates reusable capability from future Agentic BA", [
    "A skill designs one repeatable capability",
    "Agentic BA starts later",
    "autonomously chooses and combines skills and sources",
    "Skill проектирует одну повторяемую способность",
    "Agentic BA начинается позже",
    "автономно выбирает и комбинирует skills и источники"
  ].every(text => js.includes(text))],
  ["Skills chapter explains the no-link-access fallback", js.includes("If your agent cannot open links, attach the files or paste the source text") && js.includes("Если агент не умеет открывать ссылки, приложи файлы или вставь текст источников")],
  ["Russian Skills copy avoids calqued output wording", js.includes("одобренные результаты") && !js.includes("принятые выходы")],
  ["structured notes replace intermediate notes across the current product", ["Structured Notes", "Структурированные заметки"].every(text => currentProductCopy.includes(text)) && !/\bintermediate(?!-notes\b)|промежуточ/i.test(currentProductCopy) && structuredNotesFiles.every(file => existsSync(new URL(`../downloads/${file}`, import.meta.url))) && legacyIntermediateNotesFiles.every(file => !existsSync(new URL(`../downloads/${file}`, import.meta.url)))],
  ["cover uses the approved no-recap positioning in both languages", ["Stop starting every AI chat with a recap", "Time to set up a workflow!", "Хватит начинать каждый чат с ИИ с пересказа", "Пора настроить воркфлоу!"].every(text => js.includes(text))],
  ["cover presents the same workflow in both languages", ["raw notes, structured notes, PRD draft, user stories", "сырые заметки, структурированные заметки, PRD draft, user stories", "In one sitting you have both the setup and a first set of documents.", "За один заход у тебя есть и окружение, и первый набор документов."].every(text => js.includes(text))],
  ["cover leads with the folder, not with unexplained jargon", js.includes('coverNote: "Set up your own AI project: a folder where the context lives in files') && !js.includes("The flow onboards AI from scratch") && !js.includes("флоу онбордит AI с нуля")],
  ["chapters 1-4 carry the no-recap promise into the route", ["reads the project files instead of asking for another recap", "читает файлы проекта вместо очередного пересказа", "Raw notes are source material, not reusable project context yet", "Сырые заметки - это исходник, а не переиспользуемый контекст проекта"].every(text => js.includes(text))],
  ["Russian cover note starts directly with the project setup", js.includes('coverNote: "Заводим твой AI-проект: папку') && !js.includes("Начинаем с самого сложного")],
  ["Start Here states the outcome and the audience before the route", ["What you have at the end:", "Что у тебя будет в конце:", "Who this is for:", "Для кого это:"].every(text => js.includes(text)) && ["en", "ru"].every(lang => {
    const source = chapterSource(lang, "start-here");
    return source.indexOf("t: \"steps\"") > source.indexOf(lang === "en" ? "What you have at the end:" : "Что у тебя будет в конце:");
  })],
  ["Start Here decodes its own jargon in a plain-words list", ["Plain words first", "Что значат все эти слова"].every(text => js.includes(text)) && ["PRD", "MVP", "Given-When-Then", "INVEST", "Review gate", "Agent skill"].every(term => chapterSource("en", "start-here").includes(term)) && ["PRD", "MVP", "Given-When-Then", "INVEST", "Review gate", "Agent skill"].every(term => chapterSource("ru", "start-here").includes(term))],
  ["the workspace half is framed as useful outside BA work", js.includes("whether you go on to write requirements, study notes, or code") && js.includes("идёшь ты потом писать требования, конспекты или код") && ["After this chapter you have:", "После этой главы у тебя есть:"].every(text => js.includes(text))],
  ["cover limits review gates to PRD draft and user stories in both languages", js.includes("with review gates after the PRD draft and user stories") && js.includes("с review-гейтами после PRD draft и user stories") && !js.includes("each passed through a review gate")],
  ["HTML metadata describes the current v0.3 route", html.includes("Early Access (v0.3)") && html.includes("structured notes, a PRD draft, user stories, and reusable agent skills") && !html.includes("review-ready BA artifact")],
  ["measured BA workflow is quoted with both numbers", js.includes("17.5") && js.includes("5.75")],
  ["the Early Access BA workflow chain is shown", ["Structured Notes", "PRD Draft", "User Stories"].every(stage => js.includes(stage))],
  ["raw-input pipeline is present without the PersonalOS label", js.includes("transcription") && js.includes("voice")],

  // --- Editorial consistency: voice, terminology, inline explanation ---
  ["PersonalOS is not exposed in the public shipped surface", !/PersonalOS/i.test(`${js}\n${html}`)],
  ["iGaming and NDA examples are not exposed in the public shipped surface", !/iGaming|NDA/.test(`${js}\n${html}`)],
  ["no em or en dash in shipped text", !/[\u2014\u2013]/.test(`${js}\n${html}\n${readme}\n${Object.values(downloadContent).join("\n")}\n${Object.values(skillContent).join("\n")}`)],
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
  ["Add real notes keeps the guided lab focused on raw input only", js.indexOf('"real-notes":', js.indexOf("const chapters")) < js.indexOf('title: "Guided lab"') && js.indexOf('title: "Guided lab"') < js.indexOf('"structured-notes":', js.indexOf("const chapters")) && ["Raw input only", "Только сырой вход", "demo-meeting-notes.md", "move to the structured notes chapter", "переходи к главе про structured notes"].every(text => js.includes(text))],
  ["guided lab excerpts are split across the route chapters", js.indexOf('eyebrow: "Step 1 output"') > js.indexOf('"structured-notes":', js.indexOf("const chapters")) && js.indexOf('eyebrow: "Step 1 output"') < js.indexOf('"prd-draft":', js.indexOf("const chapters")) && js.indexOf('eyebrow: "Step 2 output"') > js.indexOf('"prd-draft":', js.indexOf("const chapters")) && js.indexOf('eyebrow: "Step 2 output"') < js.indexOf('"user-stories":', js.indexOf("const chapters")) && js.indexOf('eyebrow: "Step 3 output"') > js.indexOf('"user-stories":', js.indexOf("const chapters")) && js.indexOf('eyebrow: "Step 3 output"') < js.indexOf('"check-output":', js.indexOf("const chapters"))],
  ["guided lab explains the mixed-language demo notes", js.includes("The demo notes are in Russian with embedded English terms") && js.includes("Demo notes идут на русском с вкраплениями рабочего английского")],
  ["guided lab uses sandbox panels", ["lab-panels", "lab-panel", "Source / input", "Prompt / action", "Output / check"].every(text => js.includes(text) || css.includes(text))],
  ["voice video and PDF are an optional preprocessing step before Case 1", ["Optional input preparation:", "Codex can transcribe voice/video and extract text from PDFs", "Case 1 starts here:", "Опциональная подготовка входа:", "Codex умеет транскрибировать voice/video и извлекать текст из PDF", "Кейс 1 начинается здесь:"].every(text => js.includes(text)) && !js.includes("draft material") && !js.includes("черновым материалом")],
  ["user story chapter restores the final BA pass in both languages", js.includes("Apply the review findings, then make the BA final pass") && js.includes("Примени находки ревью, затем сделай финальный проход BA")],
  ["Case 1 benchmark prompt builds a personal baseline without invented values", ["Interview me one question at a time", "If no comparable past task exists", "save this run as the first baseline", "Задавай мне по одному вопросу", "Если сопоставимого прошлого кейса нет", "сохрани это прохождение как первый baseline"].every(text => js.includes(text))],
  ["broader benchmark is visibly separate from the Case 1 baseline", js.includes("Related measured result - not a Case 1 target") && js.includes("Your Case 1 benchmark is the interview above") && js.includes("Связанный измеренный результат - не цель для Кейса 1") && js.includes("Benchmark Кейса 1 - это интервью выше")],
  ["cover chapter picker replaces the old enter-app overlay path", !js.includes("openNav") && js.includes("openCoverPicker")],
  ["language, current chapter, and completion persist", js.includes("playbook-lang") && js.includes("playbook-current") && js.includes("playbook-completed")],
  ["mobile cover reveals the character with the approved crop and shade", css.includes(".cover-art { object-position: 86% center; }") && css.includes("rgba(4, 9, 20, 0.99) 0%") && css.includes("rgba(4, 9, 20, 0.28) 100%")],
  ["short mobile cover reserves space below the top toolbar", css.includes("@media (max-width: 560px) and (max-height: 720px)") && css.includes(".cover { align-items: flex-start; }") && css.includes(".cover-copy { padding-top: 96px; }")],

  // --- NFR rule: no forced per-story requirement ---
  ["no forced per-story NFR rule in app.js or downloads", !["at least one non-functional requirement per story", "одно нефункциональное требование в каждую story"].some(text => js.includes(text) || Object.values(downloadContent).some(c => c.includes(text)))],

  // --- Source review gate is repeatable (used after PRD and after stories) ---
  ["source review gate prompt specifies use after PRD draft and after user stories", downloadContent["source-review-gate-prompt-en.md"].includes("After the PRD draft") && downloadContent["source-review-gate-prompt-en.md"].includes("After user stories")],

  // --- Old generic content must be gone ---
  ["generic invented content is removed", ["Frame before prompting", "OBS-01", "Five workflows that survive", "Business analysis for systems"].every(text => !js.includes(text))],
  ["current docs follow the current v0.3 route", `${readme}\n${agentDocs}`.includes("structured notes") && `${readme}\n${agentDocs}`.includes("PRD draft") && `${readme}\n${agentDocs}`.includes("user stories") && `${readme}\n${agentDocs}`.includes("Skills Pack")],
  ["current docs preserve sequential Case 1/next-level/reference chapter framing", `${readme}\n${agentDocs}`.includes("Case 1") && `${readme}\n${agentDocs}`.includes("sequential chapters") && `${readme}\n${agentDocs}`.includes("The Skills chapter is the next level after Case 1") && `${readme}\n${agentDocs}`.includes("Real cases, resources, and contacts are reference chapters")],
  ["current docs place the lab and benchmark in their current chapters", readme.includes("The self-service refund guided lab is split across the route") && agentDocs.includes("The measured time-saving claim stays inside Score Case 1")],
  ["current state documents analytics and supported URL forms", currentState.includes("Last updated: 2026-09-15") && currentState.includes("## Analytics") && currentState.includes("PostHog") && currentState.includes("207000") && currentState.includes("cookieless") && ["landing", "utm_source", "utm_medium", "utm_campaign", "language-toggle", "outbound", "download", "route-complete", "email-signup", "copy-prompt"].every(text => currentState.includes(text)) && currentState.includes("Both `/toolkit` and `/toolkit/` are supported") && currentState.includes("normalizes `/toolkit` to `/toolkit/` before the Playbook renders") && currentState.includes("canonical tag also points to `/toolkit/`")],
  ["internal review files are not publicly served by Netlify", !existsSync(new URL("../Reviews/PROJECT_REVIEWS_2026-07/02-ai-ba-playbook-v02-scope.md", import.meta.url)) || (netlifyToml.includes('from = "/Reviews/*"') && netlifyToml.includes("status = 404") && netlifyToml.includes("force = true"))],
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
