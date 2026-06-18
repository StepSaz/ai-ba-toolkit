"use strict";

/* AI BA/PO Playbook - utilitarian learning app-shell.
   Cover (approved pixel-art hero) -> focused chapter reader.
   Dependency-free. State (language, current chapter, completed) lives in localStorage. */

const KEY_LANG = "playbook-lang";
const KEY_CURRENT = "playbook-current";
const KEY_COMPLETED = "playbook-completed";

// Maturity status per chapter - single source of truth, honest about readiness.
const STATUS = {
  "start-here": "available",
  "workspace": "available",
  "feed-real-work": "available",
  "ba-workflows": "available",
  "templates": "available",
  "check-output": "available",
  "agentic-ba": "to-be-delivered",
  "real-cases": "available",
  "resources": "available"
};

const UI = {
  en: {
    coverBadge: "Early Access · v0.1",
    coverUpdated: "Updated Jun 2026",
    coverTitle: "AI BA/PO Playbook",
    coverLead: "BA/PO artifacts in one working session - plus project context that stays: update the PRD, add new stories, and stop starting from scratch.",
    coverStart: "Start Playbook",
    coverResume: "Resume Playbook",
    coverBrowse: "Browse chapters",
    coverNote: "Start with the hard part: create an AI-ready project, put context in files, and get the first working artifact set. Keep growing it instead of rebuilding each new chat.",
    feedback: "Early access - report an issue",
    menu: "Chapters",
    status: { "to-be-delivered": "to be delivered" },
    copy: "Copy",
    copied: "Copied",
    download: "Download .md",
    home: "Home / Cover",
    next: "Mark done & continue",
    nextLast: "Mark done",
    prev: "Previous",
    progress: (done, total) => `${done} of ${total} chapters done`,
    lab: { source: "Source / input", prompt: "Prompt / action", output: "Output / check", openCopy: (f) => `Open or copy <code>${f}</code>.` },
    routeDone: { title: "Route complete", body: "Nice work - you've been through every chapter. Run the five-check scorecard on your own output to decide what to keep, change, or drop.", cta: "Open the scorecard", share: "Share the playbook", shared: "Link copied", invite: "Built something with it, or hit a snag? Share it and tell me in <a href=\"https://t.me/psyreq\" target=\"_blank\" rel=\"noreferrer\">@psyreq</a>." }
  },
  ru: {
    coverBadge: "Early Access · v0.1",
    coverUpdated: "Обновлено в июне 2026",
    coverTitle: "AI BA/PO Playbook",
    coverLead: "BA/PO-артефакты за одну сессию - и контекст проекта, который остаётся: обновляешь PRD, добавляешь новые stories, а не начинаешь каждый раз заново.",
    coverStart: "Начать Playbook",
    coverResume: "Продолжить Playbook",
    coverBrowse: "Открыть главы",
    coverNote: "Начинаем с самого сложного: заводим AI-ready проект, кладём контекст в файлы и получаем первый рабочий набор артефактов. Дальше это можно развивать, а не пересобирать в каждом новом чате.",
    feedback: "Ранний доступ - сообщить о проблеме",
    menu: "Главы",
    status: { "to-be-delivered": "to be delivered" },
    copy: "Копировать",
    copied: "Скопировано",
    download: "Скачать .md",
    home: "На главную",
    next: "Готово, дальше",
    nextLast: "Отметить готово",
    prev: "Назад",
    progress: (done, total) => `${done} из ${total} глав пройдено`,
    lab: { source: "Источник / вход", prompt: "Промпт / действие", output: "Выход / проверка", openCopy: (f) => `Открой или скопируй <code>${f}</code>.` },
    routeDone: { title: "Маршрут пройден", body: "Отличная работа - ты прошёл все главы. Прогони scorecard из пяти проверок на своём результате и реши: оставить, поменять или отказаться.", cta: "Открыть scorecard", share: "Поделиться плейбуком", shared: "Ссылка скопирована", invite: "Собрал что-то по нему или застрял? Поделись и напиши мне в <a href=\"https://t.me/psyreq\" target=\"_blank\" rel=\"noreferrer\">@psyreq</a>." }
  }
};

/* ---------- Shared, source-grounded fragments ---------- */

const INIT_PROMPT_EN = `Init prompt (starter) - for Codex or Claude Code, or any agent that can read a folder.
If you only have a browser chat, create the folder by hand and upload context.md, decisions.md, and formats.md at the start of each session. The full download covers that fallback.

You are initializing a portable, AI-ready project folder for a business analyst.
Work across tools: write BOTH AGENTS.md (Codex) and CLAUDE.md (Claude Code).

1. Ask me three things: project name + one line, the domain, and personal (lives in GitHub) or work (local only).
2. Create: AGENTS.md, CLAUDE.md, context.md, decisions.md, formats.md, notes/, and artifacts/{intermediate-notes,prd,use-cases,user-stories,diagrams}/.
3. AGENTS.md and CLAUDE.md (same content, under 40 lines): who I am; "always read context.md and formats.md first, check decisions.md before proposing"; be concise; no implementation details in BA artifacts; no test cases in user stories; apply INVEST to every story; show me a diff before editing context.
4. Pre-fill formats.md with Intermediate Notes, PRD, User Story, PlantUML and Mermaid templates.
5. Show me the folder tree and the two entry files, then stop and wait.

The full download adds the browser-chat flow, tooling, sub-agents, and MCP.`;

const INIT_PROMPT_RU = `Init-промпт (стартовый) - для Codex или Claude Code, или любого агента, который умеет читать папку.
Если под рукой только браузерный чат без доступа к папке, создай папку руками и загружай context.md, decisions.md и formats.md в начале каждой сессии. Полный файл ниже разбирает этот запасной вариант.

Ты инициализируешь переносимую AI-ready папку проекта для бизнес-аналитика.
Работай кросс-тульно: создай И AGENTS.md (Codex), И CLAUDE.md (Claude Code).

1. Задай мне три вопроса: название проекта + одна строка, домен, и личный (живёт в GitHub) или рабочий (только локально).
2. Создай: AGENTS.md, CLAUDE.md, context.md, decisions.md, formats.md, notes/ и artifacts/{intermediate-notes,prd,use-cases,user-stories,diagrams}/.
3. AGENTS.md и CLAUDE.md (одинаковые, до 40 строк): кто я; «всегда сначала читай context.md и formats.md, проверяй decisions.md перед предложениями»; коротко; никаких деталей реализации в BA-артефактах; никаких тест-кейсов в user stories; применяй INVEST к каждой story; показывай дифф перед правкой контекста.
4. Заполни formats.md шаблонами Intermediate Notes, PRD, User Story, PlantUML и Mermaid.
5. Покажи дерево папок и два входных файла, затем остановись и жди.

Полный файл ниже добавляет вариант с браузерным чатом, тулинг, саб-агентов и MCP.`;

const NOTES_PROMPT_EN = `Read context.md, decisions.md, and formats.md before you start.

I'm pasting raw meeting notes or a transcript below. Convert them into intermediate notes.
- Use only the source material and reusable project context.
- Do not invent answers, names, dates, metrics, or decisions.
- Preserve contradictions instead of resolving them silently.
- Mark assumptions explicitly.
- When a fact has a clear source (speaker, timestamp, or quote), add a lightweight anchor in parentheses. Skip anchors for obvious shared context.

Output sections:
Facts from source; Decisions; Assumptions; Contradictions; Open questions; Risks; Scope candidates; Candidate requirements; Suggested decisions.md updates.

Human checkpoint before Step 2: after reviewing the output, stop. Read Contradictions and Open questions. Discuss unresolved items or mark them explicitly open. Update decisions.md. Then run the PRD prompt.

===== PASTE MEETING NOTES OR TRANSCRIPT BELOW =====
<paste your notes or transcript here>`;

const NOTES_PROMPT_RU = `Сначала прочитай context.md, decisions.md и formats.md.

Ниже я вставлю сырые заметки со встречи или транскрипт. Преврати их в промежуточные заметки.
- Используй только исходник и переиспользуемый контекст проекта.
- Не выдумывай ответы, имена, даты, метрики или решения.
- Сохраняй противоречия, а не решай их молча.
- Явно помечай допущения.
- Если у факта есть чёткий источник (кто сказал, таймкод, цитата) - добавь короткий якорь в скобках. Для очевидного общего контекста якорь не нужен.

Разделы выхода:
Факты из источника; Решения; Допущения; Противоречия; Открытые вопросы; Риски; Кандидаты в scope; Кандидаты в требования; Предложения для decisions.md.

Чекпоинт человека перед шагом 2: посмотрел результат - остановись. Прочитай Противоречия и Открытые вопросы. Проговори нерешённое или явно пометь «остаётся открытым». Обнови decisions.md. Потом запускай промпт PRD.

===== ВСТАВЬ СЫРЫЕ ЗАМЕТКИ ИЛИ ТРАНСКРИПТ НИЖЕ =====
<вставь сюда свои заметки или транскрипт>`;

const PRD_PROMPT_EN = `Read context.md, decisions.md, formats.md, and the intermediate notes.

Create a compact PRD slice for the smallest useful product increment.
- Use the intermediate notes as the source of truth.
- Do not resolve open questions by guessing.
- Keep assumptions explicit.
- Keep implementation details out.

Output sections:
Product overview; Target users; Problem; Key value; MVP scope; Out of scope; Feature requirements; Non-functional requirements; Dependencies; Success metrics; Open questions before build; Traceability notes.

After generating the PRD slice, run the source review gate prompt before moving to user stories. Validate the PRD against the intermediate notes and source material, fix findings, then proceed.

===== PASTE INTERMEDIATE NOTES BELOW =====
<paste intermediate notes here>`;

const PRD_PROMPT_RU = `Прочитай context.md, decisions.md, formats.md и промежуточные заметки.

Создай компактный PRD-срез для минимального полезного продуктового инкремента.
- Используй промежуточные заметки как источник правды.
- Не закрывай открытые вопросы догадками.
- Явно помечай допущения.
- Не добавляй детали реализации.

Разделы выхода:
Обзор продукта; Целевые пользователи; Проблема; Ключевая ценность; MVP scope; Вне scope; Функциональные требования; Нефункциональные требования; Зависимости; Метрики успеха; Открытые вопросы до разработки; Traceability notes.

После генерации PRD-среза запусти source review gate перед переходом к user stories. Проверь PRD против промежуточных заметок и исходников, исправь находки, затем продолжай.

===== ВСТАВЬ ПРОМЕЖУТОЧНЫЕ ЗАМЕТКИ НИЖЕ =====
<вставь промежуточные заметки сюда>`;

const STORIES_PROMPT_EN = `Read context.md, decisions.md, formats.md, the PRD slice, and the intermediate notes.

Create 3-5 user stories for the MVP flow.
- Use Given-When-Then acceptance criteria.
- Reference a global PRD NFR only when it directly affects that story's acceptance criteria. Most stories will not need one.
- No implementation details. No test cases.
- Mark dependencies and open questions explicitly.
- Run an INVEST self-review after the stories.

After generating the stories, run the source review gate prompt before the BA final pass.

===== PASTE PRD SLICE BELOW =====
<paste PRD slice here>

===== PASTE INTERMEDIATE NOTES BELOW =====
<paste intermediate notes here>`;

const STORIES_PROMPT_RU = `Прочитай context.md, decisions.md, formats.md, PRD-срез и промежуточные заметки.

Создай 3-5 user stories для MVP-флоу.
- Добавь acceptance criteria в Given-When-Then.
- Ссылайся на глобальное NFR из PRD-среза только если оно напрямую влияет на acceptance criteria именно этой story. В большинстве stories NFR-ссылка не нужна.
- Никаких деталей реализации. Никаких тест-кейсов.
- Явно помечай зависимости и открытые вопросы.
- После stories сделай INVEST self-review.

После генерации stories запусти source review gate перед финальным проходом BA.

===== ВСТАВЬ PRD-СРЕЗ НИЖЕ =====
<вставь PRD-срез сюда>

===== ВСТАВЬ ПРОМЕЖУТОЧНЫЕ ЗАМЕТКИ НИЖЕ =====
<вставь промежуточные заметки сюда>`;

const REVIEW_GATE_EN = `Read context.md, decisions.md, formats.md, the source material, and the draft artifact.

Review the draft artifact against the sources. Do not rewrite yet.

Find: unsupported claims; ambiguous wording; unmarked assumptions; hallucinations; unresolved contradictions; missing open questions; scope creep; implementation detail. If the artifact contains user stories, also check INVEST and Given-When-Then.

Then produce: Review findings by Critical / Important / Minor; Required changes; Revised artifact; Ready for BA final pass: yes/no.

===== PASTE SOURCE MATERIAL BELOW =====
<paste source notes, intermediate notes, or PRD slice here>

===== PASTE DRAFT ARTIFACT BELOW =====
<paste draft artifact here>`;

const REVIEW_GATE_RU = `Прочитай context.md, decisions.md, formats.md, исходные материалы и черновой артефакт.

Проверь черновой артефакт против источников. Пока не переписывай.

Найди: неподтверждённые утверждения; неоднозначности; непомеченные допущения; галлюцинации; неразрешённые противоречия; пропущенные открытые вопросы; раздувание scope; детали реализации. Если в артефакте есть user stories, проверь INVEST и Given-When-Then.

Затем выдай: находки ревью по Critical / Important / Minor; обязательные правки; исправленный артефакт; готово к финальному проходу BA: да/нет.

===== ВСТАВЬ ИСХОДНЫЕ МАТЕРИАЛЫ НИЖЕ =====
<вставь исходные заметки, промежуточные заметки или PRD-срез>

===== ВСТАВЬ ЧЕРНОВОЙ АРТЕФАКТ НИЖЕ =====
<вставь черновой артефакт>`;

const TREE_EN = `project-name/
  AGENTS.md       <- entry point for Codex
  CLAUDE.md       <- entry point for Claude Code
  context.md      <- 1-2 page, tool-agnostic project brief
  decisions.md    <- one-line log of what we settled
  formats.md      <- templates: intermediate notes, PRD, user stories, diagrams
  notes/          <- meeting notes, transcripts, raw drafts
  artifacts/      <- finished deliverables (intermediate-notes/ prd/ user-stories/ ...)`;

const TREE_RU = `project-name/
  AGENTS.md       <- вход для Codex
  CLAUDE.md       <- вход для Claude Code
  context.md      <- бриф проекта на 1-2 страницы, без привязки к тулу
  decisions.md    <- однострочный лог принятых решений
  formats.md      <- шаблоны: intermediate notes, PRD, user stories, диаграммы
  notes/          <- заметки со встреч, транскрипты, черновики
  artifacts/      <- готовые документы (intermediate-notes/ prd/ user-stories/ ...)`;

/* ---------- Chapter content (per language) ---------- */

const chapters = {
  en: {
    "start-here": {
      title: "Start here - the route",
      blocks: [
        { t: "lead", html: "One complete route you can finish in a 60-90 minute sitting: create an AI-ready project, add real meeting notes or a transcript, turn them into intermediate notes, then produce a PRD slice and user stories." },
        { t: "note", h: "Before you start:", html: "Three things. <strong>A capable model</strong> - a paid Claude or OpenAI plan, or API credits; Gemini in browser and Perplexity in browser are optional for second opinions and research. <strong>An agent that reads a project folder</strong> - <a href=\"https://github.com/openai/codex\" target=\"_blank\" rel=\"noreferrer\">Codex</a> or <a href=\"https://github.com/anthropics/claude-code\" target=\"_blank\" rel=\"noreferrer\">Claude Code</a> in a terminal (<code>npm i -g @openai/codex</code> or <code>npm i -g @anthropic-ai/claude-code</code>). <strong>An empty project folder</strong> - GitHub is optional but lets you switch between the two agents without losing context. No terminal? Run the route in a browser chat: create the folder by hand and upload context.md, decisions.md, and formats.md at the start of each session." },
        { t: "note", h: "Tip:", html: "Open this playbook on half your screen and Codex or Claude Code on the other half, then work the route step by step." },
        { t: "steps", items: [
          { h: "Run the init prompt", b: "Drop the prompt below into Codex or Claude Code in an empty folder. It asks three questions and builds your project." },
          { h: "Create the AI-ready project", b: "The agent generates AGENTS.md, CLAUDE.md, context.md, decisions.md, formats.md, notes/, and artifacts/." },
          { h: "Fill a minimal context pack", b: "Write a one-page context.md: goal, scope, constraints, stakeholders, current state. Keep it under two pages." },
          { h: "Add real meeting notes", b: "Paste a real transcript or your messy meeting notes into notes/. Rough input is fine; the next step exists to make it usable." },
          { h: "Create intermediate notes", b: "Extract facts, decisions, assumptions, contradictions, open questions, risks, scope candidates, and candidate requirements. This is the guardrail layer." },
          { h: "Create a PRD slice", b: "Use the intermediate notes to write a compact MVP PRD slice. Keep implementation detail out and keep open questions open." },
          { h: "Create user stories", b: "Turn the reviewed PRD slice into 3-5 user stories with Given-When-Then acceptance criteria, optional NFR references when directly relevant, dependencies, and INVEST self-review." },
          { h: "Run AI review gates", b: "Use the source review prompt after each artifact, preferably in a fresh chat or second model. It checks unsupported claims, ambiguity, assumptions, hallucinations, contradictions, missing questions, scope creep, and story quality." },
          { h: "Revise, then score the result", b: "Apply the review findings, make the BA final pass, then run the five checks in Check the Output. Decide whether to keep, change, or drop the workflow." }
        ] },
        { t: "lab", title: "Guided lab", eyebrow: "Before → structured outputs", intro: "Use the refund demo as a rehearsal. These are short excerpts, not full outputs. The demo notes are in Russian with embedded English terms - the same mix that shows up in real product capture.", steps: [
          { label: "Raw input", h: "Start with ugly notes", body: "Support: ~200 refund tickets/week.\nProduct: MVP should cover self-service refund requests.\nFinance: refunds above an unspecified threshold need approval.\nPolicy risk: refund eligibility window exists, but legal must confirm it.", check: "Do not clean this up yet. Paste the mess as source material.", file: "demo-meeting-notes.md" },
          { label: "Step 1", h: "Create intermediate notes", body: "Facts: ~200 refund tickets/week.\nDecision: self-service refund request is MVP candidate.\nAssumption: eligibility window is required but unconfirmed.\nOpen question: final refund window and approval threshold before build.\nSuggested decisions.md update: refund eligibility policy is unresolved.", check: "BA checkpoint: review contradictions/open questions, update decisions.md, then continue.", file: "demo-intermediate-notes.md" },
          { label: "Step 2", h: "Create a PRD slice", body: "MVP scope: customer refund request + status tracking.\nOut of scope: partial refunds until policy is confirmed.\nGlobal NFR: customer status text must be clear and auditable.\nOpen question: final refund window.", check: "Source review gate after PRD: find unsupported claims before writing stories.", file: "demo-prd-slice.md" },
          { label: "Step 3", h: "Create user stories", body: "Story: request a refund as a customer.\nAcceptance criteria: Given an eligible order, When I submit a request, Then I receive a reference.\nNFR reference: only if a global PRD constraint directly affects this story.", check: "Source review gate after PRD and stories: run it once after the PRD slice, then again after the stories.", file: "demo-user-stories.md" }
        ] },
        { t: "prompt", title: "Init prompt (starter)", file: "init-workspace-prompt.md", body: INIT_PROMPT_EN },
        { t: "prompt", title: "Meeting notes → Intermediate Notes", file: "meeting-notes-to-intermediate-notes-prompt-en.md", body: NOTES_PROMPT_EN },
        { t: "prompt", title: "Intermediate Notes → PRD Slice", file: "intermediate-notes-to-prd-prompt-en.md", body: PRD_PROMPT_EN },
        { t: "prompt", title: "PRD Slice → User Stories", file: "prd-to-user-stories-prompt-en.md", body: STORIES_PROMPT_EN },
        { t: "prompt", title: "AI review gate (source-grounded pass)", file: "source-review-gate-prompt-en.md", body: REVIEW_GATE_EN },
        { t: "cards", items: [
          { tag: "DEMO", h: "Context pack", b: "Minimal project context for the fictional self-service refund case.", foot: "<a class=\"download-link\" href=\"downloads/demo-context.md\" download>Download .md</a>" },
          { tag: "RAW INPUT", h: "Messy meeting notes", b: "A deliberately rough transcript with contradictions, assumptions, and one off-topic line.", foot: "<a class=\"download-link\" href=\"downloads/demo-meeting-notes.md\" download>Download .md</a>" },
          { tag: "STEP 1", h: "Intermediate notes", b: "Facts, decisions, assumptions, contradictions, questions, risks, and scope candidates.", foot: "<a class=\"download-link\" href=\"downloads/demo-intermediate-notes.md\" download>Download .md</a>" },
          { tag: "STEP 2", h: "PRD slice", b: "A compact product slice for the self-service refund MVP.", foot: "<a class=\"download-link\" href=\"downloads/demo-prd-slice.md\" download>Download .md</a>" },
          { tag: "STEP 3", h: "User stories", b: "Four MVP stories with acceptance criteria, optional NFR references where relevant, dependencies, and INVEST self-review.", foot: "<a class=\"download-link\" href=\"downloads/demo-user-stories.md\" download>Download .md</a>" }
        ] },
        { t: "note", h: "Why intermediate notes first?", html: "Raw meeting notes are not a product artifact. Intermediate notes create a source-grounded layer: facts stay facts, assumptions stay assumptions, contradictions stay visible, and the PRD slice does not pretend the model understood the meeting better than the source allows." },
        { t: "note", h: "Quality gate:", html: "The point is not that AI writes the truth in one shot. The workflow creates a draft, then a separate AI review gate checks ambiguity, assumptions, unsupported claims, hallucinations, contradictions, and scope creep. The BA makes the final call from a focused list instead of rereading blind." }
      ]
    },
    "workspace": {
      title: "Build your AI workspace",
      blocks: [
        { t: "lead", html: "The reusable system behind the route is boring on purpose: one folder per project, a few Markdown files any agent can read. The point is that the box outlives whichever model you use today." },
        { t: "code", body: TREE_EN },
        { t: "h", html: "What each file does" },
        { t: "ul", items: [
          "<strong>AGENTS.md / CLAUDE.md</strong> - short entry points (under 40 lines). They mostly say: here is who I am, the rules for this repo, now read context.md and formats.md.",
          "<strong>context.md</strong> - the heart of it. One to two pages, tool-agnostic. The file you'd hand to any new tool tomorrow.",
          "<strong>decisions.md</strong> - a running one-line log so you (or the AI) can reconstruct why things were built this way.",
          "<strong>formats.md</strong> - templates the AI must follow, so it stops inventing a new format and writing three-page user stories with implementation baked in."
        ] },
        { t: "h", html: "Default tool for the route" },
        { t: "p", html: "Use Codex or Claude Code for the main route, because both can read the project folder directly and you can switch between them through GitHub without losing context. Gemini in browser is useful for a second opinion, and Perplexity in browser is useful for quick research. Tool choice should not block you from starting, but the folder is the center of the workflow." },
        { t: "note", h: "Rules learned through use:", html: "Keep context.md short - past two pages the model loses the thread, so move detail into separate files. Don't write rigid step-by-step scripts in AGENTS.md/CLAUDE.md - short principled constraints beat choreography. Keep work and personal environments separate; syncing them costs more than it saves." },
        { t: "h", html: "The init prompt and the toolbox" },
        { t: "p", html: "The init prompt is one paste that scaffolds this whole folder: it asks three questions, then writes AGENTS.md, CLAUDE.md, context.md, decisions.md, formats.md, and the artifacts folders so you don't build them by hand. The toolbox is the short set of tools behind the route - Codex and Claude Code for the work, Gemini in browser for a second opinion, Perplexity in browser for quick research. The posts below are the source notes, not required reading." },
        { t: "links", items: [
          { href: "https://t.me/psyreq/126", label: "Toolbox (post 1/5)" },
          { href: "https://t.me/psyreq/129", label: "The context problem (post 2/5)" },
          { href: "https://t.me/psyreq/238", label: "AI toolbox, May 2026" },
          { href: "https://t.me/psyreq/251", label: "Init prompt (post 251)", note: "workspace setup prompt" }
        ] }
      ]
    },
    "feed-real-work": {
      title: "Feed it real work",
      blocks: [
        { t: "lead", html: "Raw input becomes durable project context. The workflow is simple: capture the raw material first, then refine it into something an agent can act on." },
        { t: "pipeline", items: [
          "voice note / meeting recording / video / PDF / raw note",
          "transcription or extraction",
          "structured summary",
          "decisions, tasks, and knowledge",
          "project context update (context.md, decisions.md)",
          "BA artifact or next action"
        ] },
        { t: "note", h: "Early access honesty:", html: "Meeting notes or an existing transcript are fully supported today - that's the route in Start Here. Voice notes, recorded meetings, video, and PDF are real workflows in this system, but they stay <em>draft material</em> here until the instructions are independently testable." },
        { t: "p", html: "The unlock is treating text as the interface: once your standards live in Markdown files, even a bot built next to that folder inherits your voice and rules for free." }
      ]
    },
    "ba-workflows": {
      title: "BA workflows",
      blocks: [
        { t: "lead", html: "The real end-to-end BA workflow, with measured before/after times. The Early Access route now focuses on the usable first slice: meeting notes, intermediate notes, PRD slice, user stories." },
        { t: "pipeline", items: [
          "Meeting Notes → Intermediate Notes (step 1)",
          "Intermediate Notes → PRD Slice (step 2)",
          "PRD Slice → Source Review Gate → User Stories (step 3)"
        ] },
        { t: "p", html: "The timed rows below are references from the wider measured field workflow, not a second ordered route." },
        { t: "flow", items: [
          { name: "Research for features", time: "~3h → 45m" },
          { name: "PRD → Use Cases", time: "~2.5h → 1h" },
          { name: "PRD + Use Cases → User Stories", time: "~4h → 1h" }
        ], total: "Measured result on the full tuned workflow from the source post, including discovery/context work beyond this Early Access slice: ~17.5 hours → ~5.75 hours (~67% saved)" },
        { t: "p", html: "The Use Cases rows are part of the full cycle, not the Early Access slice - the Use Case template still ships in <strong>formats.md</strong> if you need that step." },
        { t: "p", html: "Source for the measured cycle: <a href=\"https://t.me/psyreq/197\" target=\"_blank\" rel=\"noreferrer\">post 197 - from kick-off to user stories in a day</a>. The visible rows above show the Early Access slice; the total is the measured result on the full tuned workflow, not a guarantee. Your numbers will differ depending on domain, context quality, and review depth." },
        { t: "note", h: "Warnings:", html: "The time moves to review, not away. Cognitive load goes <em>up</em> - you're constantly checking the AI, framing prompts, and deciding. And context quality decides output quality: garbage in, garbage out. See <a href=\"https://t.me/psyreq/156\" target=\"_blank\" rel=\"noreferrer\">post 156 on writing good prompts</a>." }
      ]
    },
    "templates": {
      title: "AI-aware templates",
      blocks: [
        { t: "lead", html: "Working blocks, not descriptions of blocks. Copy or download and drop straight into your project's formats.md." },
        { t: "cards", items: [
          { tag: "PROMPT", h: "Project init prompt", b: "Builds the full portable folder across Codex and Claude Code.", foot: "<a class=\"download-link\" href=\"downloads/init-workspace-prompt.md\" download>Download .md</a>" },
          { tag: "CONTEXT", h: "Minimal context pack", b: "One-page context.md: goal, scope, constraints, stakeholders, state.", foot: "<a class=\"download-link\" href=\"downloads/context-template.md\" download>Download .md</a>" },
          { tag: "FORMATS", h: "formats.md (all artifacts)", b: "Intermediate Notes, PRD, Use Case, User Story, PlantUML, Mermaid + INVEST review rules.", foot: "<a class=\"download-link\" href=\"downloads/formats.md\" download>Download .md</a>" },
          { tag: "PROMPT", h: "Meeting notes to intermediate notes", b: "The first source-grounded pass over messy notes or transcripts.", foot: "<a class=\"download-link\" href=\"downloads/meeting-notes-to-intermediate-notes-prompt-en.md\" download>Download .md</a>" },
          { tag: "PROMPT", h: "Intermediate notes to PRD slice", b: "Turns the structured layer into a small product increment.", foot: "<a class=\"download-link\" href=\"downloads/intermediate-notes-to-prd-prompt-en.md\" download>Download .md</a>" },
          { tag: "PROMPT", h: "PRD slice to user stories", b: "Creates a small MVP story set with INVEST self-review.", foot: "<a class=\"download-link\" href=\"downloads/prd-to-user-stories-prompt-en.md\" download>Download .md</a>" },
          { tag: "SCORECARD", h: "Five-check scorecard", b: "Decide whether the workflow actually helped.", foot: "<a class=\"download-link\" href=\"downloads/early-access-scorecard.md\" download>Download .md</a>" }
        ] },
        { t: "note", h: "User Stories & INVEST:", html: "The User Story template and the INVEST review checklist (independent, negotiable, valuable, estimable, small, testable - no implementation details, no test cases) live inside formats.md. Reach them via the full workflow chain, not straight from raw notes." }
      ]
    },
    "check-output": {
      title: "Check the output",
      blocks: [
        { t: "lead", html: "A lightweight Early Access scorecard - five checks, run after you turn notes into intermediate notes, a PRD slice, and user stories. This is not a mature evaluation framework." },
        { t: "scorecard", items: [
          { n: "1", h: "Time before vs now", b: "How long would this normally take, and how long did it take with the workflow?" },
          { n: "2", h: "Correction iterations", b: "How many correction rounds before the artifact was usable?" },
          { n: "3", h: "Review findings", b: "What errors, unsupported assumptions, or missing requirements showed up in review?" },
          { n: "4", h: "Context survival", b: "Could a new chat or a different agent continue from the project files without re-explaining?" },
          { n: "5", h: "Team usability", b: "Can the result be shared with the team without a full rewrite?" }
        ] },
        { t: "prompt", title: "Scorecard", file: "early-access-scorecard.md", body: "1. Time before vs now\n2. Correction iterations\n3. Review findings\n4. Context survival in a new chat or different agent\n5. Usable by the team without a full rewrite\n\nDecision: keep / change before reuse / stop using it." }
      ]
    },
    "agentic-ba": {
      title: "Agentic BA",
      blocks: [
        { t: "note", h: "to be delivered.", html: "This chapter is the direction, not a promise. Early access does not teach this as a complete system and makes no claim of mature evaluation capability." },
        { t: "lead", html: "Where the broader Playbook is heading: specifications as executable context, reusable skills, knowledge connectors and MCP, role-based model routing, and Shapiro autonomy levels mapped to BA work." },
        { t: "h", html: "Field note: model-to-model consultation" },
        { t: "p", html: "One concrete pattern is usable today. A primary agent can open or invoke a second AI for an independent opinion. A free, already-available tool like Gemini in browser makes a sharp product critic for promise, activation, scope, and drop-off." },
        { t: "ul", items: [
          "Codex and Claude can review each other's work on the same repo through GitHub.",
          "The second model gets a focused review prompt - not vague permission to redesign everything.",
          "The primary agent creates; the second criticizes; the human compares opinions and owns the decision."
        ] },
        { t: "links", items: [
          { href: "https://t.me/psyreq/89", label: "Specifications - the new code?" },
          { href: "https://t.me/psyreq/257", label: "Shapiro autonomy levels & autopilots" }
        ] }
      ]
    },
    "real-cases": {
      title: "Real cases & field notes",
      blocks: [
        { t: "lead", html: "Proof through specific, honest examples - including what failed." },
        { t: "cards", items: [
          { tag: "CONTEXT", h: "Context is infrastructure", b: "Built: raw voice/meeting/PDF input refined into durable context and actions. Worked: a new tool picks up the project in two minutes. Still missing: voice/video ingestion isn't independently testable yet.", foot: "<a class=\"download-link\" href=\"https://t.me/psyreq/129\" target=\"_blank\" rel=\"noreferrer\">The context problem</a>" },
          { tag: "KESHA", h: "Agents need evaluation gates", b: "Built: an autonomous content pipeline for the channel. Worked: it writes in my voice from the same files I use. Failed: dated experiments, weak eval tooling, unlogged cost.", foot: "<a class=\"download-link\" href=\"https://t.me/psyreq/200\" target=\"_blank\" rel=\"noreferrer\">Meet Kesha</a>" },
          { tag: "CV HERO", h: "Distribution is a requirement", b: "Built: CV → RPG character sheet, shipped to production. Failed: broken viral loop, an early email gate, missing analytics. Changed: instrument the whole journey, not just the feature.", foot: "<a class=\"download-link\" href=\"https://t.me/psyreq/195\" target=\"_blank\" rel=\"noreferrer\">CV Hero</a>" },
          { tag: "AI COACH", h: "Context turns a generic tool personal", b: "Built: a training coach from a profile file plus recovery data - first a Perplexity Space, then a custom GPT (Alice) with a Notion-backed memory. Worked: it adapts load to sleep and recovery and keeps legs fresh before football; about +4kg and +10-20kg on main lifts over six months. Honest limit: single user, judged by my own feel, not a real eval.", foot: "<a class=\"download-link\" href=\"https://t.me/psyreq/204\" target=\"_blank\" rel=\"noreferrer\">Train with AI</a>" },
          { tag: "THIS PLAYBOOK", h: "Built with a model panel", b: "Codex implemented; Claude Opus reviewed product and content; Gemini was a skeptical product critic. Gemini challenged the first-artifact choice and onboarding friction before implementation continued." }
        ] }
      ]
    },
    "resources": {
      title: "Resources & keep in touch",
      blocks: [
        { t: "lead", html: "A small, source-led list - material I actually used, not a link dump." },
        { t: "links", items: [
          { href: "https://t.me/psyreq/126", label: "AI for BAs - series", note: "context, prompts, workflow (posts 126, 129, 156, 197)" },
          { href: "https://t.me/psyreq/238", label: "AI toolbox, May 2026", note: "plugins, skills, sub-agents, models" },
          { href: "https://t.me/psyreq/251", label: "Init prompt (post 251)" },
          { href: "https://github.com/obra/superpowers", label: "superpowers", note: "the plugin that forces planning + TDD; biggest quality lever" }
        ] },
        { t: "h", html: "Keep in touch" },
        { t: "links", items: [
          { href: "https://t.me/psyreq", label: "Telegram - @psyreq", note: "the field notebook this Playbook draws from" },
          { href: "https://sazanavets.cc/", label: "Portfolio & services" }
        ] },
        { t: "note", h: "Changelog:", html: "Jun 2026 - Early Access v0.1: complete Start Here route (meeting notes → intermediate notes → PRD slice → user stories), five-check scorecard, verified downloads. Next: expand Feed It Real Work and the workflow library." }
      ]
    }
  },
  ru: {
    "start-here": {
      title: "Начни здесь - маршрут",
      blocks: [
        { t: "lead", html: "Один полный маршрут за 60-90 минут: создай AI-ready проект, добавь реальные заметки или транскрипт, сделай промежуточные заметки, затем PRD-срез и user stories." },
        { t: "note", h: "Перед стартом:", html: "Нужны три вещи. <strong>Доступ к сильной модели</strong> - платный план Claude или OpenAI, либо кредиты API; Gemini in browser и Perplexity in browser - опционально, для второго мнения и ресёрча. <strong>Агент, который читает папку проекта</strong> - <a href=\"https://github.com/openai/codex\" target=\"_blank\" rel=\"noreferrer\">Codex</a> или <a href=\"https://github.com/anthropics/claude-code\" target=\"_blank\" rel=\"noreferrer\">Claude Code</a> в терминале (<code>npm i -g @openai/codex</code> или <code>npm i -g @anthropic-ai/claude-code</code>). <strong>Пустая папка под проект</strong> - GitHub опционален, но позволяет переключаться между агентами без потери контекста. Нет терминала? Пройди маршрут в браузерном чате: создай папку руками и загружай context.md, decisions.md и formats.md в начале каждой сессии." },
        { t: "note", h: "Совет:", html: "Открой этот плейбук на половину экрана, а Codex или Claude Code - на вторую, и иди по шагам маршрута." },
        { t: "steps", items: [
          { h: "Запусти init-промпт", b: "Вставь промпт ниже в Codex или Claude Code в пустой папке. Он задаст три вопроса и соберёт проект." },
          { h: "Создай AI-ready проект", b: "Агент создаст AGENTS.md, CLAUDE.md, context.md, decisions.md, formats.md, notes/ и artifacts/." },
          { h: "Заполни минимальный контекст", b: "Напиши context.md на одну страницу: цель, scope, ограничения, стейкхолдеры, текущее состояние. До двух страниц." },
          { h: "Добавь реальные заметки", b: "Вставь настоящий транскрипт или сумбурные заметки встречи в notes/. Черновой ввод - это нормально: следующий шаг для того и нужен, чтобы сделать его пригодным." },
          { h: "Сделай промежуточные заметки", b: "Вытащи факты, решения, допущения, противоречия, открытые вопросы, риски, кандидатов в scope и кандидатов в требования. Это защитный слой." },
          { h: "Сделай PRD-срез", b: "Используй промежуточные заметки, чтобы написать компактный PRD для MVP-инкремента. Без деталей реализации и без закрытия открытых вопросов догадками." },
          { h: "Сделай user stories", b: "Преврати отревьюенный PRD-срез в 3-5 user stories с Given-When-Then, опциональными NFR-ссылками только там, где это напрямую влияет на acceptance criteria, зависимостями и INVEST self-review." },
          { h: "Запусти AI review gates", b: "Используй source review после каждого артефакта, лучше в новом чате или второй моделью. Он проверяет неподтверждённые утверждения, неоднозначности, допущения, галлюцинации, противоречия, пропущенные вопросы, scope creep и качество stories." },
          { h: "Исправь и оцени результат", b: "Примени находки ревью, сделай финальный проход BA, затем прогони пять проверок из «Проверь результат». Реши: оставить, поменять или отказаться от воркфлоу." }
        ] },
        { t: "lab", title: "Тренировочная лаборатория", eyebrow: "Было → структурированный результат", intro: "Используй refund demo как репетицию. Это короткие куски, а не полные артефакты. Demo notes идут на русском с вкраплениями рабочего английского - такая смесь часто появляется в реальном product capture.", steps: [
          { label: "Raw input", h: "Начни с грязных заметок", body: "Support: ~200 refund tickets/week.\nProduct: MVP должен покрыть self-service refund requests.\nFinance: refunds above an unspecified threshold need approval.\nPolicy risk: refund eligibility window exists, but legal must confirm it.", check: "Пока не приглаживай текст. Вставь этот шум как source material.", file: "demo-meeting-notes.md" },
          { label: "Step 1", h: "Сделай intermediate notes", body: "Факт: ~200 refund tickets/week.\nРешение: self-service refund request - кандидат в MVP.\nДопущение: eligibility window нужен, но не подтверждён.\nОткрытый вопрос: финальное refund window и approval threshold до разработки.\nSuggested decisions.md update: refund eligibility policy is unresolved.", check: "BA checkpoint: проверь противоречия/open questions, обнови decisions.md, потом продолжай.", file: "demo-intermediate-notes.md" },
          { label: "Step 2", h: "Сделай PRD-срез", body: "MVP scope: customer refund request + status tracking.\nOut of scope: partial refunds until policy is confirmed.\nGlobal NFR: customer status text must be clear and auditable.\nOpen question: final refund window.", check: "Source review gate after PRD: найди неподтверждённые утверждения до stories.", file: "demo-prd-slice.md" },
          { label: "Step 3", h: "Сделай user stories", body: "Story: request a refund as a customer.\nAcceptance criteria: Given an eligible order, When I submit a request, Then I receive a reference.\nNFR reference: только если global PRD constraint напрямую влияет на эту story.", check: "Source review gate after PRD and stories: запусти один раз после PRD-среза, затем ещё раз после stories.", file: "demo-user-stories.md" }
        ] },
        { t: "prompt", title: "Init-промпт (стартовый)", file: "init-workspace-prompt.md", body: INIT_PROMPT_RU },
        { t: "prompt", title: "Заметки встречи → Intermediate Notes", file: "meeting-notes-to-intermediate-notes-prompt-ru.md", body: NOTES_PROMPT_RU },
        { t: "prompt", title: "Intermediate Notes → PRD-срез", file: "intermediate-notes-to-prd-prompt-ru.md", body: PRD_PROMPT_RU },
        { t: "prompt", title: "PRD-срез → User Stories", file: "prd-to-user-stories-prompt-ru.md", body: STORIES_PROMPT_RU },
        { t: "prompt", title: "AI-ревью (source-grounded pass)", file: "source-review-gate-prompt-ru.md", body: REVIEW_GATE_RU },
        { t: "cards", items: [
          { tag: "DEMO", h: "Контекст кейса", b: "Минимальный context pack для вымышленного self-service refund кейса.", foot: "<a class=\"download-link\" href=\"downloads/demo-context.md\" download>Скачать .md</a>" },
          { tag: "RAW INPUT", h: "Сырые заметки встречи", b: "Намеренно шероховатый транскрипт с противоречиями, допущениями и одним оффтопом.", foot: "<a class=\"download-link\" href=\"downloads/demo-meeting-notes.md\" download>Скачать .md</a>" },
          { tag: "STEP 1", h: "Intermediate notes", b: "Факты, решения, допущения, противоречия, вопросы, риски и кандидаты в scope.", foot: "<a class=\"download-link\" href=\"downloads/demo-intermediate-notes.md\" download>Скачать .md</a>" },
          { tag: "STEP 2", h: "PRD-срез", b: "Компактный продуктовый срез для MVP self-service refund.", foot: "<a class=\"download-link\" href=\"downloads/demo-prd-slice.md\" download>Скачать .md</a>" },
          { tag: "STEP 3", h: "User stories", b: "Четыре MVP stories с acceptance criteria, опциональными NFR-ссылками где напрямую релевантны, зависимостями и INVEST self-review.", foot: "<a class=\"download-link\" href=\"downloads/demo-user-stories.md\" download>Скачать .md</a>" }
        ] },
        { t: "note", h: "Почему сначала промежуточные заметки?", html: "Сырые заметки встречи - не продуктовый артефакт. Промежуточные заметки создают слой с опорой на источник: факты остаются фактами, допущения остаются допущениями, противоречия видны, а PRD-срез не делает вид, что модель поняла встречу лучше, чем позволяет источник." },
        { t: "note", h: "Quality gate:", html: "Смысл не в том, что AI с первого раза пишет истину. Воркфлоу создаёт черновик, затем отдельный AI review gate проверяет неоднозначности, допущения, неподтверждённые утверждения, галлюцинации, противоречия и scope creep. BA принимает финальное решение по сфокусированному списку, а не вычитывает вслепую." }
      ]
    },
    "workspace": {
      title: "Собери своё AI-окружение",
      blocks: [
        { t: "lead", html: "Переиспользуемая система специально скучная: одна папка на проект, пара Markdown-файлов, которые читает любой агент. Смысл в том, что эта папка переживёт любую модель, которой ты пользуешься сегодня." },
        { t: "code", body: TREE_RU },
        { t: "h", html: "Что делает каждый файл" },
        { t: "ul", items: [
          "<strong>AGENTS.md / CLAUDE.md</strong> - короткие входные точки (до 40 строк). По сути: кто я, правила репозитория, теперь читай context.md и formats.md.",
          "<strong>context.md</strong> - сердце всего. Одна-две страницы, без привязки к тулу. Файл, который завтра отдашь любому новому инструменту.",
          "<strong>decisions.md</strong> - однострочный лог, чтобы ты (или AI) могли восстановить, почему сделано именно так.",
          "<strong>formats.md</strong> - шаблоны, которым AI обязан следовать, чтобы не выдумывать формат и не писать user story на три страницы с реализацией внутри."
        ] },
        { t: "h", html: "Дефолтный тул для маршрута" },
        { t: "p", html: "Для основного маршрута используй Codex или Claude Code: оба читают папку проекта напрямую, и между ними можно переключаться через GitHub без потери контекста. Gemini in browser хорош для второго мнения, Perplexity in browser - для быстрого ресёрча. Выбор тула не должен мешать старту, но центр воркфлоу - папка проекта." },
        { t: "note", h: "Правила, выработанные на практике:", html: "Держи context.md коротким - после двух страниц модель теряет нить, так что выноси детали в отдельные файлы. Не пиши жёсткие пошаговые скрипты в AGENTS.md/CLAUDE.md - короткие принципы работают лучше хореографии. Разделяй рабочее и личное окружение; синхронизация стоит дороже, чем экономит." },
        { t: "h", html: "Init-промпт и ящик с инструментами" },
        { t: "p", html: "Init-промпт - это одна вставка, которая собирает всю папку: он задаёт три вопроса, потом пишет AGENTS.md, CLAUDE.md, context.md, decisions.md, formats.md и папки artifacts, чтобы ты не делал это руками. Ящик с инструментами - короткий набор за маршрутом: Codex и Claude Code для работы, Gemini in browser для второго мнения, Perplexity in browser для быстрого ресёрча. Посты ниже - это источники, а не обязательное чтение." },
        { t: "links", items: [
          { href: "https://t.me/psyreq/126", label: "Ящик с инструментами (пост 1/5)" },
          { href: "https://t.me/psyreq/129", label: "Проблема контекста (пост 2/5)" },
          { href: "https://t.me/psyreq/238", label: "Ящик с AI-инструментами, май 2026" },
          { href: "https://t.me/psyreq/251", label: "Init-промпт (пост 251)", note: "стартовый промпт для окружения" }
        ] }
      ]
    },
    "feed-real-work": {
      title: "Корми его реальной работой",
      blocks: [
        { t: "lead", html: "Сырой вход становится устойчивым контекстом проекта. Сам воркфлоу простой: сначала захват сырого материала, потом переработка в то, с чем агент может действовать." },
        { t: "pipeline", items: [
          "голосовая заметка / запись встречи / видео / PDF / сырая заметка",
          "транскрипция или извлечение",
          "структурированное summary",
          "решения, задачи и знания",
          "обновление контекста проекта (context.md, decisions.md)",
          "BA-артефакт или следующее действие"
        ] },
        { t: "note", h: "Честно про ранний доступ:", html: "Заметки встречи или готовый транскрипт поддержаны полностью - это и есть маршрут в «Начни здесь». Голосовые заметки, записи встреч, видео и PDF - это реальные воркфлоу в этой системе, но здесь они остаются <em>черновым материалом</em>, пока инструкции нельзя проверить независимо." },
        { t: "p", html: "Фишка в том, чтобы относиться к тексту как к интерфейсу: когда твои стандарты лежат в Markdown-файлах, даже бот рядом с этой папкой бесплатно наследует твой голос и правила." }
      ]
    },
    "ba-workflows": {
      title: "BA-воркфлоу",
      blocks: [
        { t: "lead", html: "Реальный сквозной BA-воркфлоу с измеренным «было/стало». Early Access сейчас фокусируется на первом полезном срезе: заметки, промежуточные заметки, PRD-срез, user stories." },
        { t: "pipeline", items: [
          "Заметки встречи → Intermediate Notes (step 1)",
          "Intermediate Notes → PRD Slice (step 2)",
          "PRD Slice → Source Review Gate → User Stories (step 3)"
        ] },
        { t: "p", html: "Строки с временем ниже - это reference из более широкого измеренного воркфлоу, а не второй последовательный маршрут." },
        { t: "flow", items: [
          { name: "Research для фич", time: "~3ч → 45м" },
          { name: "PRD → Use Cases", time: "~2.5ч → 1ч" },
          { name: "PRD + Use Cases → User Stories", time: "~4ч → 1ч" }
        ], total: "Измеренный результат на полном настроенном воркфлоу из исходного поста, включая discovery/context work за пределами среза Early Access: ~17.5 часов → ~5.75 часов (экономия ~67%)" },
        { t: "p", html: "Строки с Use Cases - часть полного цикла, а не среза Early Access; шаблон Use Case всё равно есть в <strong>formats.md</strong>, если этот шаг нужен." },
        { t: "p", html: "Источник измеренного цикла: <a href=\"https://t.me/psyreq/197\" target=\"_blank\" rel=\"noreferrer\">пост 197 - от kick-off до user stories за день</a>. Строки выше показывают срез Early Access; total - измеренный результат на полном настроенном воркфлоу, а не гарантия. Ваши цифры будут отличаться в зависимости от домена, качества контекста и глубины ревью." },
        { t: "note", h: "Предупреждения:", html: "Время уходит в ревью, а не исчезает. Когнитивная нагрузка <em>растёт</em> - ты постоянно проверяешь за AI, формулируешь промпты и принимаешь решения. И качество контекста решает качество результата: garbage in, garbage out. См. <a href=\"https://t.me/psyreq/156\" target=\"_blank\" rel=\"noreferrer\">пост 156 про хорошие промпты</a>." }
      ]
    },
    "templates": {
      title: "AI-aware шаблоны",
      blocks: [
        { t: "lead", html: "Рабочие блоки, а не описания блоков. Копируй или скачивай и клади прямо в formats.md проекта." },
        { t: "cards", items: [
          { tag: "PROMPT", h: "Init-промпт проекта", b: "Собирает полную переносимую папку под Codex и Claude Code.", foot: "<a class=\"download-link\" href=\"downloads/init-workspace-prompt.md\" download>Скачать .md</a>" },
          { tag: "CONTEXT", h: "Минимальный контекст", b: "context.md на одну страницу: цель, scope, ограничения, стейкхолдеры, состояние.", foot: "<a class=\"download-link\" href=\"downloads/context-template.md\" download>Скачать .md</a>" },
          { tag: "FORMATS", h: "formats.md (все артефакты)", b: "Intermediate Notes, PRD, Use Case, User Story, PlantUML, Mermaid + правила ревью INVEST.", foot: "<a class=\"download-link\" href=\"downloads/formats.md\" download>Скачать .md</a>" },
          { tag: "PROMPT", h: "Заметки в intermediate notes", b: "Первый source-grounded проход по сырым заметкам или транскриптам.", foot: "<a class=\"download-link\" href=\"downloads/meeting-notes-to-intermediate-notes-prompt-ru.md\" download>Скачать .md</a>" },
          { tag: "PROMPT", h: "Intermediate notes в PRD-срез", b: "Превращает структурный слой в маленький продуктовый инкремент.", foot: "<a class=\"download-link\" href=\"downloads/intermediate-notes-to-prd-prompt-ru.md\" download>Скачать .md</a>" },
          { tag: "PROMPT", h: "PRD-срез в user stories", b: "Создает небольшой набор MVP stories с INVEST self-review.", foot: "<a class=\"download-link\" href=\"downloads/prd-to-user-stories-prompt-ru.md\" download>Скачать .md</a>" },
          { tag: "SCORECARD", h: "Скоркарта из пяти проверок", b: "Решить, помог ли воркфлоу на самом деле.", foot: "<a class=\"download-link\" href=\"downloads/early-access-scorecard.md\" download>Скачать .md</a>" }
        ] },
        { t: "note", h: "User Stories и INVEST:", html: "Шаблон User Story и чек-лист ревью INVEST (independent, negotiable, valuable, estimable, small, testable - без деталей реализации, без тест-кейсов) лежат внутри formats.md. К ним идут по полной цепочке воркфлоу, а не сразу из сырых заметок." }
      ]
    },
    "check-output": {
      title: "Проверь результат",
      blocks: [
        { t: "lead", html: "Лёгкая скоркарта Early Access - пять проверок после того, как превратил заметки в intermediate notes, PRD-срез и user stories. Это не зрелый фреймворк оценки." },
        { t: "scorecard", items: [
          { n: "1", h: "Время до и сейчас", b: "Сколько обычно занимает задача и сколько заняла с воркфлоу?" },
          { n: "2", h: "Итерации правок", b: "Сколько раундов правок до того, как артефакт стал пригодным?" },
          { n: "3", h: "Находки на ревью", b: "Какие ошибки, необоснованные допущения или пропущенные требования всплыли на ревью?" },
          { n: "4", h: "Выживание контекста", b: "Сможет ли новый чат или другой агент продолжить с файлов проекта без повторных объяснений?" },
          { n: "5", h: "Пригодность для команды", b: "Можно ли отдать результат команде без полной переделки?" }
        ] },
        { t: "prompt", title: "Скоркарта", file: "early-access-scorecard.md", body: "1. Время до и сейчас\n2. Итерации правок\n3. Находки на ревью\n4. Выживание контекста в новом чате или другом агенте\n5. Пригодность для команды без полной переделки\n\nРешение: оставить / поменять перед повтором / отказаться." }
      ]
    },
    "agentic-ba": {
      title: "Agentic BA",
      blocks: [
        { t: "note", h: "to be delivered.", html: "Эта глава - направление, а не обещание. Early access не учит этому как готовой системе и не заявляет зрелую способность к оценке." },
        { t: "lead", html: "Куда движется большой Playbook: спецификации как исполняемый контекст, переиспользуемые скиллы, коннекторы знаний и MCP, ролевая маршрутизация моделей и уровни автономности Шапиро, наложенные на работу BA." },
        { t: "h", html: "Полевая заметка: консультация модели с моделью" },
        { t: "p", html: "Один конкретный паттерн уже применим. Главный агент может открыть или вызвать вторую AI для независимого мнения. Бесплатный, уже доступный инструмент вроде Gemini in browser становится острым продуктовым критиком по обещанию, активации, scope и точкам отвала." },
        { t: "ul", items: [
          "Codex и Claude могут ревьюить работу друг друга на одном репозитории через GitHub.",
          "Вторая модель получает сфокусированный промпт на ревью - а не размытое разрешение всё перепроектировать.",
          "Главный агент создаёт; второй критикует; человек сравнивает мнения и принимает решение."
        ] },
        { t: "links", items: [
          { href: "https://t.me/psyreq/89", label: "Спецификации - новый код?" },
          { href: "https://t.me/psyreq/257", label: "Уровни автономности Шапиро и автопилоты" }
        ] }
      ]
    },
    "real-cases": {
      title: "Реальные кейсы и заметки",
      blocks: [
        { t: "lead", html: "Доказательство через конкретные честные примеры - включая то, что не получилось." },
        { t: "cards", items: [
          { tag: "КОНТЕКСТ", h: "Контекст - это инфраструктура", b: "Построено: сырой голос/встречи/PDF переработаны в устойчивый контекст и действия. Сработало: новый тул подхватывает проект за две минуты. Чего нет: голос/видео-инжест пока нельзя проверить независимо.", foot: "<a class=\"download-link\" href=\"https://t.me/psyreq/129\" target=\"_blank\" rel=\"noreferrer\">Проблема контекста</a>" },
          { tag: "KESHA", h: "Агентам нужны evaluation gates", b: "Построено: автономный контент-пайплайн для канала. Сработало: пишет моим голосом из тех же файлов. Провалилось: датированные эксперименты, слабый eval-тулинг, незалогированная стоимость.", foot: "<a class=\"download-link\" href=\"https://t.me/psyreq/200\" target=\"_blank\" rel=\"noreferrer\">Знакомьтесь, Кеша</a>" },
          { tag: "CV HERO", h: "Дистрибуция - тоже требование", b: "Построено: CV → RPG-персонаж, выкатили в прод. Провалилось: сломанный виральный цикл, ранний email-гейт, нет аналитики. Изменено: измерять весь путь, а не только фичу.", foot: "<a class=\"download-link\" href=\"https://t.me/psyreq/195\" target=\"_blank\" rel=\"noreferrer\">CV Hero</a>" },
          { tag: "AI COACH", h: "Контекст делает обычный тул персональным", b: "Построено: тренер из файла-профиля плюс данные восстановления - сначала Space в Perplexity, потом кастомный GPT (Alice) с памятью в Notion. Сработало: подстраивает нагрузку под сон и восстановление, бережёт ноги перед футболом; примерно +4кг и +10-20кг в рабочих подходах за полгода. Честное ограничение: один пользователь, оценка - моё ощущение, а не настоящий eval.", foot: "<a class=\"download-link\" href=\"https://t.me/psyreq/204\" target=\"_blank\" rel=\"noreferrer\">Тренировки с AI</a>" },
          { tag: "ЭТОТ PLAYBOOK", h: "Собран панелью моделей", b: "Codex реализовывал; Claude Opus ревьюил продукт и контент; Gemini был скептичным продуктовым критиком. Gemini оспорил выбор первого артефакта и трение онбординга до продолжения реализации." }
        ] }
      ]
    },
    "resources": {
      title: "Ресурсы и контакты",
      blocks: [
        { t: "lead", html: "Маленький список по источникам - материал, который я реально использовал, а не свалка ссылок." },
        { t: "links", items: [
          { href: "https://t.me/psyreq/126", label: "AI для бизнес-аналитиков - серия", note: "контекст, промпты, воркфлоу (посты 126, 129, 156, 197)" },
          { href: "https://t.me/psyreq/238", label: "Ящик с AI-инструментами, май 2026", note: "плагины, скиллы, саб-агенты, модели" },
          { href: "https://t.me/psyreq/251", label: "Init-промпт (пост 251)" },
          { href: "https://github.com/obra/superpowers", label: "superpowers", note: "плагин, который форсит планирование + TDD; главный рычаг качества" }
        ] },
        { t: "h", html: "Остаёмся на связи" },
        { t: "links", items: [
          { href: "https://t.me/psyreq", label: "Telegram - @psyreq", note: "полевой блокнот, из которого вырос этот Playbook" },
          { href: "https://sazanavets.cc/", label: "Портфолио и услуги" }
        ] },
        { t: "note", h: "Changelog:", html: "Июнь 2026 - Early Access v0.1: полный маршрут «Начни здесь» (заметки → промежуточные заметки → PRD-срез → user stories), скоркарта из пяти проверок, проверенные загрузки. Дальше: расширить «Корми его реальной работой» и библиотеку воркфлоу." }
      ]
    }
  }
};

const ORDER = Object.keys(STATUS);

/* ---------- Render engine ---------- */

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const renderLab = (b, ui) => `<section class="guided-lab" aria-label="${b.title}">
  <div class="lab-head">
    <span class="lab-eyebrow">${b.eyebrow}</span>
    <h2>${b.title}</h2>
    <p>${b.intro}</p>
  </div>
  <ol class="lab-steps">
    ${b.steps.map(step => `<li class="lab-step">
      <div class="lab-step-head">
        <span class="lab-label">${step.label}</span>
        <h3>${step.h}</h3>
      </div>
      <div class="lab-panels">
        <div class="lab-panel">
          <span>${ui.lab.source}</span>
          <pre class="lab-example"><code>${esc(step.body)}</code></pre>
        </div>
        <div class="lab-panel">
          <span>${ui.lab.prompt}</span>
          <p>${step.file ? ui.lab.openCopy(step.file) : step.h}</p>
        </div>
        <div class="lab-panel">
          <span>${ui.lab.output}</span>
          <p class="lab-check">${step.check}</p>
        </div>
      </div>
      ${step.file ? `<a class="download-link" href="downloads/${step.file}" download>${ui.download}</a>` : ""}
    </li>`).join("")}
  </ol>
</section>`;

const renderBlock = (b, t) => {
  switch (b.t) {
    case "lead": return `<p class="lead">${b.html}</p>`;
    case "p": return `<p>${b.html}</p>`;
    case "h": return `<h2 class="reader-h2">${b.html}</h2>`;
    case "ul": return `<ul class="bullets">${b.items.map(i => `<li>${i}</li>`).join("")}</ul>`;
    case "ol": return `<ol class="bullets">${b.items.map(i => `<li>${i}</li>`).join("")}</ol>`;
    case "steps": return `<ol class="route">${b.items.map(i => `<li><h3>${i.h}</h3><p>${i.b}</p></li>`).join("")}</ol>`;
    case "code": return `<pre class="code-block"><code>${esc(b.body)}</code></pre>`;
    case "prompt": return `<div class="prompt-card">
        <div class="prompt-head"><span class="prompt-title">${b.title}</span>
          <span class="prompt-actions">${b.file ? `<a class="download-link" href="downloads/${b.file}" download>${t.download}</a>` : ""}<button class="copy-button" type="button" data-copy>${t.copy}</button></span>
        </div>
        <pre class="prompt-body"><code>${esc(b.body)}</code></pre>
      </div>`;
    case "lab": return renderLab(b, t);
    case "pipeline": return `<ol class="pipeline">${b.items.map(i => `<li>${i}</li>`).join("")}</ol>`;
    case "flow": return `<div class="flow">${b.items.map(s => `<div class="flow-stage"><span class="flow-name">${s.name}</span><span class="flow-time">${s.time || ""}</span></div>`).join("")}<p class="flow-total">${b.total}</p></div>`;
    case "scorecard": return `<ol class="scorecard">${b.items.map(c => `<li><span class="sc-n">${c.n}</span><div><h3>${c.h}</h3><p>${c.b}</p></div></li>`).join("")}</ol>`;
    case "cards": return `<div class="card-grid">${b.items.map(c => `<article class="card">${c.tag ? `<span class="card-tag">${c.tag}</span>` : ""}<h3>${c.h}</h3><p>${c.b}</p>${c.foot ? `<p class="card-foot">${c.foot}</p>` : ""}</article>`).join("")}</div>`;
    case "links": return `<ul class="link-list">${b.items.map(l => `<li><a href="${l.href}" target="_blank" rel="noreferrer">${l.label}</a>${l.note ? ` <span class="link-note">- ${l.note}</span>` : ""}</li>`).join("")}</ul>`;
    case "note": return `<aside class="note">${b.h ? `<strong>${b.h}</strong> ` : ""}${b.html}</aside>`;
    default: return "";
  }
};

/* ---------- State ---------- */

let lang = localStorage.getItem(KEY_LANG) || (navigator.language.startsWith("ru") ? "ru" : "en");
let current = localStorage.getItem(KEY_CURRENT);
if (!ORDER.includes(current)) current = ORDER[0];
let completed = [];
try {
  const stored = JSON.parse(localStorage.getItem(KEY_COMPLETED) || "[]");
  if (Array.isArray(stored)) completed = stored.filter(id => ORDER.includes(id));
} catch (_) { completed = []; }

const $ = (sel) => document.querySelector(sel);
const t = () => UI[lang];

// Umami analytics - no-op until the script loads; never throws.
const track = (name, data) => { try { if (window.umami) window.umami.track(name, data); } catch (_) {} };

/* ---------- Rendering ---------- */

const renderNav = () => {
  const ui = t();
  const statusBadge = (status) => status !== "available"
    ? `<span class="status-badge" data-status="${status}">${ui.status[status]}</span>`
    : "";
  const homeLink = `<button class="chapter-link home-link" type="button" data-home>
      <span class="chapter-index">00</span>
      <span class="chapter-text"><span class="chapter-title">${ui.home}</span></span>
    </button>`;
  $("#chapter-nav").innerHTML = homeLink + ORDER.map((id, i) => {
    const status = STATUS[id];
    const done = completed.includes(id);
    return `<button class="chapter-link${id === current ? " is-current" : ""}${done ? " is-done" : ""}" type="button" data-goto="${id}" aria-current="${id === current ? "true" : "false"}">
        <span class="chapter-index">${done ? "✓" : String(i + 1).padStart(2, "0")}</span>
        <span class="chapter-text"><span class="chapter-title">${chapters[lang][id].title}</span>${statusBadge(status)}</span>
      </button>`;
  }).join("");
};

const renderProgress = () => {
  const total = ORDER.length;
  const done = completed.length;
  $("#progress-fill").style.width = `${Math.round((done / total) * 100)}%`;
  $("#progress-label").textContent = t().progress(done, total);
};

const renderChapter = () => {
  const ui = t();
  const ch = chapters[lang][current];
  const status = STATUS[current];
  const statusBadge = status !== "available"
    ? `<span class="status-badge" data-status="${status}">${ui.status[status]}</span>`
    : "";
  const routeDone = completed.length === ORDER.length;
  const milestone = routeDone
    ? `<aside class="milestone"><strong>${ui.routeDone.title}</strong><p>${ui.routeDone.body}</p><div class="milestone-actions"><button class="button button-primary" type="button" data-goto="check-output">${ui.routeDone.cta}</button><button class="button button-ghost" type="button" data-share>${ui.routeDone.share}</button></div><p class="milestone-invite">${ui.routeDone.invite}</p></aside>`
    : "";
  $("#reader-body").innerHTML =
    milestone +
    `<header class="reader-head">${statusBadge}<h1>${ch.title}</h1></header>` +
    ch.blocks.map(b => renderBlock(b, ui)).join("");
  $("#mobile-title").textContent = ch.title;

  const idx = ORDER.indexOf(current);
  const prevBtn = $("#prev-step");
  const nextBtn = $("#next-step");
  prevBtn.hidden = idx === 0;
  prevBtn.textContent = ui.prev;
  nextBtn.textContent = idx === ORDER.length - 1 ? ui.nextLast : ui.next;

  renderNav();
  renderProgress();
  $("#reader").scrollTop = 0;
  $("#reader").focus({ preventScroll: true });
};

/* ---------- Navigation + persistence ---------- */

const goTo = (id) => {
  if (!ORDER.includes(id)) return;
  current = id;
  localStorage.setItem(KEY_CURRENT, current);
  if (location.hash.slice(1) !== id) location.hash = id;
  renderChapter();
  closeMenu();
  track("chapter", { chapter: id, lang });
};

const markDone = (id) => {
  if (!completed.includes(id)) {
    completed.push(id);
    localStorage.setItem(KEY_COMPLETED, JSON.stringify(completed));
    if (completed.length === ORDER.length) track("route-complete");
  }
};

const refreshStartLabel = () => {
  const ui = t();
  const started = completed.length > 0 || localStorage.getItem(KEY_CURRENT);
  $("#start-playbook").textContent = started ? ui.coverResume : ui.coverStart;
};

const setLanguage = (next) => {
  lang = UI[next] ? next : "en";
  localStorage.setItem(KEY_LANG, lang);
  document.documentElement.lang = lang;
  const ui = t();
  document.title = `${ui.coverTitle} - Stepan Sazanavets`;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const val = ui[el.dataset.i18n];
    if (typeof val === "string") el.textContent = val;
  });
  document.querySelectorAll("[data-lang]").forEach(btn => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
  });
  refreshStartLabel();
  if (!$("#app-shell").hidden) renderChapter();
};

/* ---------- Cover <-> app + mobile menu ---------- */

const enterApp = (openNav) => {
  $("#cover").hidden = true;
  $("#app-shell").hidden = false;
  if (location.hash.slice(1) !== current) location.hash = current;
  renderChapter();
  if (openNav && window.matchMedia("(max-width: 860px)").matches) openMenu();
  track("open-app", { chapter: current });
};

const showCover = () => {
  $("#app-shell").hidden = true;
  $("#cover").hidden = false;
  history.replaceState(null, "", location.pathname + location.search);
  refreshStartLabel();
};

const openMenu = () => {
  $("#sidebar").classList.add("is-open");
  $("#scrim").hidden = false;
  $("#menu-toggle").setAttribute("aria-expanded", "true");
};

function closeMenu() {
  $("#sidebar").classList.remove("is-open");
  $("#scrim").hidden = true;
  $("#menu-toggle").setAttribute("aria-expanded", "false");
}

/* ---------- Wiring ---------- */

document.querySelectorAll("[data-lang]").forEach(btn => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});

$("#start-playbook").addEventListener("click", () => enterApp(false));
$("#browse-map").addEventListener("click", () => enterApp(true));
$("#to-cover").addEventListener("click", showCover);
$("#menu-toggle").addEventListener("click", () => {
  if ($("#sidebar").classList.contains("is-open")) closeMenu(); else openMenu();
});
$("#scrim").addEventListener("click", closeMenu);

$("#chapter-nav").addEventListener("click", (e) => {
  if (e.target.closest("[data-home]")) {
    showCover();
    closeMenu();
    return;
  }
  const btn = e.target.closest("[data-goto]");
  if (btn) goTo(btn.dataset.goto);
});

$("#next-step").addEventListener("click", () => {
  markDone(current);
  const idx = ORDER.indexOf(current);
  if (idx < ORDER.length - 1) goTo(ORDER[idx + 1]);
  else { renderChapter(); }
});
$("#prev-step").addEventListener("click", () => {
  const idx = ORDER.indexOf(current);
  if (idx > 0) goTo(ORDER[idx - 1]);
});

// One-click copy for prompt cards.
$("#reader-body").addEventListener("click", async (e) => {
  const dl = e.target.closest("a.download-link");
  if (dl) track("download", { file: dl.getAttribute("href"), chapter: current });
  const nav = e.target.closest("[data-goto]");
  if (nav) { goTo(nav.dataset.goto); return; }
  const shareBtn = e.target.closest("[data-share]");
  if (shareBtn) {
    track("share", { chapter: current });
    const url = "https://sazanavets.cc/toolkit/";
    const payload = { title: t().coverTitle, text: t().coverLead, url };
    if (navigator.share) {
      navigator.share(payload).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(() => {
        const original = shareBtn.textContent;
        shareBtn.textContent = t().routeDone.shared;
        setTimeout(() => { shareBtn.textContent = original; }, 1600);
      }).catch(() => {});
    }
    return;
  }
  const btn = e.target.closest("[data-copy]");
  if (!btn) return;
  const card = btn.closest(".prompt-card");
  const body = card && card.querySelector(".prompt-body");
  if (!body) return;
  const title = card.querySelector(".prompt-title");
  track("copy-prompt", { title: title ? title.textContent : "", chapter: current });
  try {
    await navigator.clipboard.writeText(body.textContent.trim());
    const original = t().copy;
    btn.textContent = t().copied;
    btn.classList.add("is-copied");
    setTimeout(() => { btn.textContent = original; btn.classList.remove("is-copied"); }, 1600);
  } catch (_) {
    // Clipboard unavailable (e.g. file://) - select the text as a fallback.
    const range = document.createRange();
    range.selectNodeContents(body);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }
});

// Deep links: a #chapter hash opens the app directly at that chapter; back/forward navigates.
window.addEventListener("hashchange", () => {
  const id = location.hash.slice(1);
  if (ORDER.includes(id)) {
    if ($("#app-shell").hidden) enterApp(false);
    if (id !== current) goTo(id);
  } else if (!$("#app-shell").hidden) {
    showCover();
  }
});

setLanguage(lang);

const initHash = location.hash.slice(1);
if (ORDER.includes(initHash)) {
  current = initHash;
  enterApp(false);
}
