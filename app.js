"use strict";

/* AI BA Playbook: Alpha — utilitarian learning app-shell.
   Cover (approved pixel-art hero) -> focused chapter reader.
   Dependency-free. State (language, current chapter, completed) lives in localStorage. */

const KEY_LANG = "playbook-lang";
const KEY_CURRENT = "playbook-current";
const KEY_COMPLETED = "playbook-completed";

// Maturity status per chapter — single source of truth, honest about Alpha.
const STATUS = {
  "start-here": "works-now",
  "workspace": "early-access",
  "feed-real-work": "early-access",
  "ba-workflows": "early-access",
  "templates": "works-now",
  "check-output": "works-now",
  "agentic-ba": "coming-next",
  "real-cases": "early-access",
  "resources": "works-now"
};

const UI = {
  en: {
    coverBadge: "Early access",
    coverUpdated: "Updated Jun 2026",
    coverTitle: "AI BA Playbook: Alpha",
    coverLead: "Turn messy meeting notes into a review-ready BA artifact in one working session, using context you can reuse afterward.",
    coverStart: "Start Playbook",
    coverResume: "Resume Playbook",
    coverBrowse: "Browse the map",
    coverNote: "Built from real product work, not prompt folklore. Honest about what is proven, experimental, or planned.",
    menu: "Chapters",
    status: { "works-now": "Works now", "early-access": "Early access", "coming-next": "Coming next" },
    copy: "Copy",
    copied: "Copied",
    download: "Download .md",
    next: "Mark done & continue",
    nextLast: "Mark done",
    prev: "Previous",
    progress: (done, total) => `${done} of ${total} chapters done`
  },
  ru: {
    coverBadge: "Ранний доступ",
    coverUpdated: "Обновлено в июне 2026",
    coverTitle: "AI BA Playbook: Alpha",
    coverLead: "Превратите сырые заметки со встречи в готовый к ревью BA-артефакт за одну рабочую сессию — на контексте, который потом переиспользуете.",
    coverStart: "Начать Playbook",
    coverResume: "Продолжить Playbook",
    coverBrowse: "Открыть карту",
    coverNote: "Собрано из реальной продуктовой работы, а не из мифов о промптах. Честно про то, что проверено, что в эксперименте, а что только в планах.",
    menu: "Главы",
    status: { "works-now": "Работает", "early-access": "Ранний доступ", "coming-next": "В планах" },
    copy: "Копировать",
    copied: "Скопировано",
    download: "Скачать .md",
    next: "Готово, дальше",
    nextLast: "Отметить готово",
    prev: "Назад",
    progress: (done, total) => `${done} из ${total} глав пройдено`
  }
};

/* ---------- Shared, source-grounded fragments ---------- */

const INIT_PROMPT_EN = `You are initializing a portable, AI-ready project folder for a business analyst.
Work across tools: write BOTH AGENTS.md (Codex) and CLAUDE.md (Claude Code).

1. Ask me three things: project name + one line, the domain, and personal (lives in GitHub) or work (local only).
2. Create: AGENTS.md, CLAUDE.md, context.md, decisions.md, formats.md, notes/, and artifacts/{brd,prd,use-cases,user-stories,diagrams}/.
3. AGENTS.md and CLAUDE.md (same content, under 40 lines): who I am; "always read context.md and formats.md first, check decisions.md before proposing"; be concise; no implementation details in BA artifacts; no test cases in user stories; apply INVEST to every story; show me a diff before editing context.
4. Pre-fill formats.md with the BRD, PRD, Use Case, User Story, PlantUML and Mermaid templates.
5. Show me the folder tree and the two entry files, then stop and wait.

Full battle-tested version (tooling, sub-agents, MCP) is the download below.`;

const INIT_PROMPT_RU = `Ты инициализируешь переносимую AI-ready папку проекта для бизнес-аналитика.
Работай кросс-тульно: создай И AGENTS.md (Codex), И CLAUDE.md (Claude Code).

1. Задай мне три вопроса: название проекта + одна строка, домен, и личный (живёт в GitHub) или рабочий (только локально).
2. Создай: AGENTS.md, CLAUDE.md, context.md, decisions.md, formats.md, notes/ и artifacts/{brd,prd,use-cases,user-stories,diagrams}/.
3. AGENTS.md и CLAUDE.md (одинаковые, до 40 строк): кто я; «всегда сначала читай context.md и formats.md, проверяй decisions.md перед предложениями»; коротко; никаких деталей реализации в BA-артефактах; никаких тест-кейсов в user stories; применяй INVEST к каждой story; показывай дифф перед правкой контекста.
4. Заполни formats.md шаблонами BRD, PRD, Use Case, User Story, PlantUML и Mermaid.
5. Покажи дерево папок и два входных файла, затем остановись и жди.

Полная боевая версия (тулинг, саб-агенты, MCP) — в файле ниже.`;

const WORKFLOW_PROMPT_EN = `Read context.md and formats.md before you start.

I'm pasting raw meeting notes below. Turn them into a review-ready BRD.
- Follow the BRD format in formats.md exactly: nine sections, in order.
- High-level only. No implementation details.
- Mark every assumption explicitly. List the open questions you could not answer from the notes.
- Keep it tight enough that a stakeholder can read it in five minutes.

After the draft, propose one-line updates to decisions.md for anything we settled.

MEETING NOTES:
<paste your notes or transcript here>`;

const WORKFLOW_PROMPT_RU = `Сначала прочитай context.md и formats.md.

Ниже я вставлю сырые заметки со встречи. Преврати их в готовый к ревью BRD.
- Точно следуй формату BRD из formats.md: девять разделов, по порядку.
- Только высокий уровень. Никаких деталей реализации.
- Явно помечай каждое допущение. Перечисли открытые вопросы, на которые в заметках нет ответа.
- Держи объём таким, чтобы стейкхолдер прочитал за пять минут.

После черновика предложи однострочные записи в decisions.md по всему, что мы зафиксировали.

ЗАМЕТКИ СО ВСТРЕЧИ:
<вставь сюда свои заметки или транскрипт>`;

const TREE_EN = `project-name/
  AGENTS.md       <- entry point for Codex
  CLAUDE.md       <- entry point for Claude Code
  context.md      <- 1-2 page, tool-agnostic project brief
  decisions.md    <- one-line log of what we settled
  formats.md      <- templates: BRD, PRD, use case, user story, diagrams
  notes/          <- meeting notes, transcripts, raw drafts
  artifacts/      <- finished deliverables (brd/ prd/ ...)`;

const TREE_RU = `project-name/
  AGENTS.md       <- вход для Codex
  CLAUDE.md       <- вход для Claude Code
  context.md      <- бриф проекта на 1-2 страницы, без привязки к тулу
  decisions.md    <- однострочный лог принятых решений
  formats.md      <- шаблоны: BRD, PRD, use case, user story, диаграммы
  notes/          <- заметки со встреч, транскрипты, черновики
  artifacts/      <- готовые документы (brd/ prd/ ...)`;

/* ---------- Chapter content (per language) ---------- */

const chapters = {
  en: {
    "start-here": {
      title: "Start here — the route",
      blocks: [
        { t: "lead", html: "One complete route you can finish in a 60–90 minute sitting: create an AI-ready project, load real meeting context, produce one review-ready BRD, and check whether it actually helped." },
        { t: "steps", items: [
          { h: "Run the init prompt", b: "Drop the prompt below into Codex CLI or Claude Code in an empty folder. It asks three questions and builds your project." },
          { h: "Create the AI-ready project", b: "The agent generates AGENTS.md, CLAUDE.md, context.md, decisions.md, formats.md, notes/, and artifacts/." },
          { h: "Fill a minimal context pack", b: "Write a one-page context.md: goal, scope, constraints, stakeholders, current state. Keep it under two pages." },
          { h: "Add real meeting notes", b: "Paste a real transcript or your meeting notes into notes/. This is the input the BRD is built from." },
          { h: "Produce one review-ready BRD", b: "Run the workflow prompt below with the BRD template. High-level, no implementation detail, assumptions marked." },
          { h: "Score the result", b: "Run the five checks in Check the Output. Decide whether to keep, change, or drop the workflow." }
        ] },
        { t: "prompt", title: "Init prompt (starter)", file: "init-workspace-prompt.md", body: INIT_PROMPT_EN },
        { t: "prompt", title: "Meeting notes → BRD (workflow prompt)", file: "meeting-notes-to-brd-prompt-en.md", body: WORKFLOW_PROMPT_EN },
        { t: "note", h: "Why BRD first?", html: "The BRD is the artifact that genuinely flows from raw meeting notes — it is the first step of the measured workflow. User Stories are more atomic to validate, but they sit at the <em>end</em> of the chain (after research, PRD, and use cases). The full chain and the User Story template are in BA Workflows and Templates." }
      ]
    },
    "workspace": {
      title: "Build your AI workspace",
      blocks: [
        { t: "lead", html: "The reusable system behind the route is boring on purpose: one folder per project, a few Markdown files any agent can read. The point is that the box outlives whichever model you use today." },
        { t: "code", body: TREE_EN },
        { t: "h", html: "What each file does" },
        { t: "ul", items: [
          "<strong>AGENTS.md / CLAUDE.md</strong> — short entry points (under 40 lines). They mostly say: here is who I am, the rules for this repo, now read context.md and formats.md.",
          "<strong>context.md</strong> — the heart of it. One to two pages, tool-agnostic. The file you'd hand to any new tool tomorrow.",
          "<strong>decisions.md</strong> — a running one-line log so you (or the AI) can reconstruct why things were built this way.",
          "<strong>formats.md</strong> — templates the AI must follow, so it stops inventing a new format and writing three-page user stories with implementation baked in."
        ] },
        { t: "h", html: "Default tool for the route" },
        { t: "p", html: "Codex CLI or Claude Code, because both read the folder directly and you can switch between them through GitHub without losing context. Chat-based Projects (Claude / ChatGPT) work too — upload the same files. Tool choice should not block you from starting." },
        { t: "note", h: "Rules learned through use:", html: "Keep context.md short — past two pages the model loses the thread; move detail into separate files. Don't write rigid step-by-step scripts in AGENTS.md/CLAUDE.md — short principled constraints beat choreography. Keep work and personal environments separate; syncing them costs more than it saves." },
        { t: "links", items: [
          { href: "https://t.me/psyreq/126", label: "Toolbox (post 1/5)" },
          { href: "https://t.me/psyreq/129", label: "The context problem (post 2/5)" },
          { href: "https://t.me/psyreq/238", label: "AI toolbox, May 2026" },
          { href: "https://t.me/psyreq/251", label: "The init prompt", note: "the magic-pill workspace prompt" }
        ] }
      ]
    },
    "feed-real-work": {
      title: "Feed it real work",
      blocks: [
        { t: "lead", html: "Raw input becomes durable project context. PersonalOS is the real workflow this is modelled on — capture, then refine into something an agent can act on." },
        { t: "pipeline", items: [
          "voice note / meeting recording / video / PDF / raw note",
          "transcription or extraction",
          "structured summary",
          "decisions, tasks, and knowledge",
          "project context update (context.md, decisions.md)",
          "BA artifact or next action"
        ] },
        { t: "note", h: "Alpha honesty:", html: "Meeting notes or an existing transcript are fully supported today — that is the route in Start Here. Voice notes, recorded meetings, video, and PDF are real PersonalOS workflows, but they stay <em>early access</em> here until the instructions are independently testable." },
        { t: "p", html: "The unlock is treating text as the interface: once your standards live in Markdown files, even a bot built next to that folder inherits your voice and rules for free." }
      ]
    },
    "ba-workflows": {
      title: "BA workflows",
      blocks: [
        { t: "lead", html: "The real end-to-end BA workflow, with measured before/after times. This is the chain the Start Here BRD plugs into." },
        { t: "flow", items: [
          { name: "Meeting Notes → BRD", time: "the Alpha route" },
          { name: "Research for features", time: "~3h → 45m" },
          { name: "BRD + research → PRD", time: "~4h → 1.5h" },
          { name: "PRD → Use Cases", time: "~2.5h → 1h" },
          { name: "PRD + Use Cases → User Stories", time: "~4h → 1h" }
        ], total: "Full documentation cycle: ~17.5 hours → ~5.75 hours (~67% saved)" },
        { t: "p", html: "Source for the measured cycle: <a href=\"https://t.me/psyreq/197\" target=\"_blank\" rel=\"noreferrer\">post 197 — from kick-off to user stories in a day</a>." },
        { t: "note", h: "Warnings:", html: "The time moves to review, not away. Cognitive load goes <em>up</em> — you're constantly checking the AI, framing prompts, and deciding. And context quality decides output quality: garbage in, garbage out. See <a href=\"https://t.me/psyreq/156\" target=\"_blank\" rel=\"noreferrer\">post 156 on writing good prompts</a>." }
      ]
    },
    "templates": {
      title: "AI-aware templates",
      blocks: [
        { t: "lead", html: "Working blocks, not descriptions of blocks. Copy or download and drop straight into your project's formats.md." },
        { t: "cards", items: [
          { tag: "PROMPT", h: "Project init prompt", b: "Builds the full portable folder across Codex and Claude Code.", foot: "<a class=\"download-link\" href=\"downloads/init-workspace-prompt.md\" download>Download .md</a>" },
          { tag: "CONTEXT", h: "Minimal context pack", b: "One-page context.md: goal, scope, constraints, stakeholders, state.", foot: "<a class=\"download-link\" href=\"downloads/context-template.md\" download>Download .md</a>" },
          { tag: "FORMATS", h: "formats.md (all artifacts)", b: "BRD, PRD, Use Case, User Story, PlantUML, Mermaid + INVEST review rules.", foot: "<a class=\"download-link\" href=\"downloads/formats.md\" download>Download .md</a>" },
          { tag: "BRD", h: "BRD template", b: "Nine sections in order, sourced from meeting notes. The Alpha artifact.", foot: "<a class=\"download-link\" href=\"downloads/brd-template.md\" download>Download .md</a>" },
          { tag: "SCORECARD", h: "Five-check scorecard", b: "Decide whether the workflow actually helped.", foot: "<a class=\"download-link\" href=\"downloads/alpha-scorecard.md\" download>Download .md</a>" }
        ] },
        { t: "note", h: "User Stories & INVEST:", html: "The User Story template and the INVEST review checklist (independent, negotiable, valuable, estimable, small, testable — no implementation details, no test cases) live inside formats.md. Reach them via the full workflow chain, not straight from raw notes." }
      ]
    },
    "check-output": {
      title: "Check the output",
      blocks: [
        { t: "lead", html: "A lightweight Alpha scorecard — five checks, run after you turn notes into an artifact. This is not a mature evaluation framework." },
        { t: "scorecard", items: [
          { n: "1", h: "Time before vs now", b: "How long would this normally take, and how long did it take with the workflow?" },
          { n: "2", h: "Correction iterations", b: "How many correction rounds before the artifact was usable?" },
          { n: "3", h: "Review findings", b: "What errors, unsupported assumptions, or missing requirements showed up in review?" },
          { n: "4", h: "Context survival", b: "Could a new chat or a different agent continue from the project files without re-explaining?" },
          { n: "5", h: "Team usability", b: "Can the result be shared with the team without a full rewrite?" }
        ] },
        { t: "prompt", title: "Scorecard", file: "alpha-scorecard.md", body: "1. Time before vs now\n2. Correction iterations\n3. Review findings\n4. Context survival in a new chat or different agent\n5. Usable by the team without a full rewrite\n\nDecision: keep / change before reuse / stop using it." }
      ]
    },
    "agentic-ba": {
      title: "Agentic BA",
      blocks: [
        { t: "note", h: "Coming next.", html: "This chapter is the direction, not a promise. Alpha does not teach this as a complete system and makes no claim of mature evaluation capability." },
        { t: "lead", html: "Where the broader Playbook is heading: specifications as executable context, reusable skills, knowledge connectors and MCP, role-based model routing, and Shapiro autonomy levels mapped to BA work." },
        { t: "h", html: "Field note: model-to-model consultation" },
        { t: "p", html: "One concrete pattern is usable today. A primary agent can open or invoke a second AI for an independent opinion — and a free, already-available model like Gemini makes a sharp product critic for promise, activation, scope, and drop-off." },
        { t: "ul", items: [
          "Codex and Claude can review each other's work on the same repo through GitHub.",
          "The second model gets a focused review prompt — not vague permission to redesign everything.",
          "The primary agent creates; the second criticizes; the human compares opinions and owns the decision."
        ] },
        { t: "links", items: [
          { href: "https://t.me/psyreq/89", label: "Specifications — the new code?" },
          { href: "https://t.me/psyreq/257", label: "Shapiro autonomy levels & autopilots" }
        ] }
      ]
    },
    "real-cases": {
      title: "Real cases & field notes",
      blocks: [
        { t: "lead", html: "Proof through specific, honest examples — including what failed." },
        { t: "cards", items: [
          { tag: "PERSONALOS", h: "Context is infrastructure", b: "Built: raw voice/meeting/PDF input refined into durable context and actions. Worked: a new tool picks up the project in two minutes. Still missing: voice/video ingestion isn't independently testable yet." },
          { tag: "KESHA", h: "Agents need evaluation gates", b: "Built: an autonomous content pipeline for the channel. Worked: it writes in my voice from the same files I use. Failed: dated experiments, weak eval tooling, unlogged cost.", foot: "<a class=\"download-link\" href=\"https://t.me/psyreq/200\" target=\"_blank\" rel=\"noreferrer\">Meet Kesha</a>" },
          { tag: "CV HERO", h: "Distribution is a requirement", b: "Built: CV → RPG character sheet, shipped to production. Failed: broken viral loop, an early email gate, missing analytics. Changed: instrument the whole journey, not just the feature.", foot: "<a class=\"download-link\" href=\"https://t.me/psyreq/195\" target=\"_blank\" rel=\"noreferrer\">CV Hero</a>" },
          { tag: "THIS PLAYBOOK", h: "Built with a model panel", b: "Codex implemented; Claude Opus reviewed product and content; Gemini was a skeptical product critic. Gemini challenged the first-artifact choice and onboarding friction before implementation continued." }
        ] }
      ]
    },
    "resources": {
      title: "Resources & keep in touch",
      blocks: [
        { t: "lead", html: "A small, source-led list — material I actually used, not a link dump." },
        { t: "links", items: [
          { href: "https://t.me/psyreq/126", label: "AI for BAs — series", note: "context, prompts, workflow (posts 126, 129, 156, 197)" },
          { href: "https://t.me/psyreq/238", label: "AI toolbox, May 2026", note: "plugins, skills, sub-agents, models" },
          { href: "https://t.me/psyreq/251", label: "The init prompt" },
          { href: "https://github.com/obra/superpowers", label: "superpowers", note: "the plugin that forces planning + TDD; biggest quality lever" }
        ] },
        { t: "h", html: "Keep in touch" },
        { t: "links", items: [
          { href: "https://t.me/psyreq", label: "Telegram — @psyreq", note: "the field notebook this Playbook draws from" },
          { href: "https://sazanavets.cc/", label: "Portfolio & services" }
        ] },
        { t: "note", h: "Changelog:", html: "Jun 2026 — Alpha: complete Start Here route (meeting notes → BRD), five-check scorecard, verified downloads. Next: expand Feed It Real Work and the workflow library." }
      ]
    }
  },
  ru: {
    "start-here": {
      title: "Начни здесь — маршрут",
      blocks: [
        { t: "lead", html: "Один полный маршрут за 60–90 минут: создай AI-ready проект, загрузи реальный контекст встречи, сделай готовый к ревью BRD и проверь, помогло ли это на самом деле." },
        { t: "steps", items: [
          { h: "Запусти init-промпт", b: "Вставь промпт ниже в Codex CLI или Claude Code в пустой папке. Он задаст три вопроса и соберёт проект." },
          { h: "Создай AI-ready проект", b: "Агент создаст AGENTS.md, CLAUDE.md, context.md, decisions.md, formats.md, notes/ и artifacts/." },
          { h: "Заполни минимальный контекст", b: "Напиши context.md на одну страницу: цель, scope, ограничения, стейкхолдеры, текущее состояние. До двух страниц." },
          { h: "Добавь реальные заметки", b: "Вставь настоящий транскрипт или заметки со встречи в notes/. Это вход, из которого собирается BRD." },
          { h: "Сделай готовый к ревью BRD", b: "Запусти workflow-промпт ниже с шаблоном BRD. Высокий уровень, без реализации, допущения помечены." },
          { h: "Оцени результат", b: "Прогони пять проверок из «Проверь результат». Реши: оставить, поменять или отказаться от воркфлоу." }
        ] },
        { t: "prompt", title: "Init-промпт (стартовый)", file: "init-workspace-prompt.md", body: INIT_PROMPT_RU },
        { t: "prompt", title: "Заметки встречи → BRD (workflow-промпт)", file: "meeting-notes-to-brd-prompt-ru.md", body: WORKFLOW_PROMPT_RU },
        { t: "note", h: "Почему сначала BRD?", html: "BRD — это артефакт, который реально вырастает из сырых заметок встречи: это первый шаг измеренного воркфлоу. User Stories валидировать атомарнее, но они стоят в <em>конце</em> цепочки (после research, PRD и use cases). Полная цепочка и шаблон User Story — в «BA-воркфлоу» и «Шаблонах»." }
      ]
    },
    "workspace": {
      title: "Собери своё AI-окружение",
      blocks: [
        { t: "lead", html: "Переиспользуемая система специально скучная: одна папка на проект, пара Markdown-файлов, которые читает любой агент. Смысл в том, что коробка переживает любую сегодняшнюю модель." },
        { t: "code", body: TREE_RU },
        { t: "h", html: "Что делает каждый файл" },
        { t: "ul", items: [
          "<strong>AGENTS.md / CLAUDE.md</strong> — короткие входные точки (до 40 строк). По сути: кто я, правила репозитория, теперь читай context.md и formats.md.",
          "<strong>context.md</strong> — сердце всего. Одна-две страницы, без привязки к тулу. Файл, который завтра отдашь любому новому инструменту.",
          "<strong>decisions.md</strong> — однострочный лог, чтобы ты (или AI) могли восстановить, почему сделано именно так.",
          "<strong>formats.md</strong> — шаблоны, которым AI обязан следовать, чтобы не выдумывать формат и не писать user story на три страницы с реализацией внутри."
        ] },
        { t: "h", html: "Дефолтный тул для маршрута" },
        { t: "p", html: "Codex CLI или Claude Code — оба читают папку напрямую, и между ними можно переключаться через GitHub без потери контекста. Чат-Projects (Claude / ChatGPT) тоже подойдут — загрузи те же файлы. Выбор тула не должен мешать старту." },
        { t: "note", h: "Правила, выработанные на практике:", html: "Держи context.md коротким — после двух страниц модель теряет нить; выноси детали в отдельные файлы. Не пиши жёсткие пошаговые скрипты в AGENTS.md/CLAUDE.md — короткие принципы работают лучше хореографии. Разделяй рабочее и личное окружение; синхронизация стоит дороже, чем экономит." },
        { t: "links", items: [
          { href: "https://t.me/psyreq/126", label: "Ящик с инструментами (пост 1/5)" },
          { href: "https://t.me/psyreq/129", label: "Проблема контекста (пост 2/5)" },
          { href: "https://t.me/psyreq/238", label: "Ящик с AI-инструментами, май 2026" },
          { href: "https://t.me/psyreq/251", label: "Init-промпт", note: "«волшебная таблетка» для окружения" }
        ] }
      ]
    },
    "feed-real-work": {
      title: "Корми его реальной работой",
      blocks: [
        { t: "lead", html: "Сырой вход становится устойчивым контекстом проекта. PersonalOS — реальный воркфлоу, по которому это построено: сначала захват, потом переработка в то, с чем агент может действовать." },
        { t: "pipeline", items: [
          "голосовая заметка / запись встречи / видео / PDF / сырая заметка",
          "транскрипция или извлечение",
          "структурированное summary",
          "решения, задачи и знания",
          "обновление контекста проекта (context.md, decisions.md)",
          "BA-артефакт или следующее действие"
        ] },
        { t: "note", h: "Честно про Alpha:", html: "Заметки встречи или готовый транскрипт поддержаны полностью — это и есть маршрут в «Начни здесь». Голосовые заметки, записи встреч, видео и PDF — это реальные воркфлоу PersonalOS, но здесь они остаются в <em>раннем доступе</em>, пока инструкции нельзя проверить независимо." },
        { t: "p", html: "Главный разлом — относиться к тексту как к интерфейсу: когда твои стандарты лежат в Markdown-файлах, даже бот рядом с этой папкой бесплатно наследует твой голос и правила." }
      ]
    },
    "ba-workflows": {
      title: "BA-воркфлоу",
      blocks: [
        { t: "lead", html: "Реальный сквозной BA-воркфлоу с измеренным «было/стало». Это цепочка, в которую встраивается BRD из «Начни здесь»." },
        { t: "flow", items: [
          { name: "Заметки встречи → BRD", time: "маршрут Alpha" },
          { name: "Research для фич", time: "~3ч → 45м" },
          { name: "BRD + research → PRD", time: "~4ч → 1.5ч" },
          { name: "PRD → Use Cases", time: "~2.5ч → 1ч" },
          { name: "PRD + Use Cases → User Stories", time: "~4ч → 1ч" }
        ], total: "Полный цикл документации: ~17.5 часов → ~5.75 часов (экономия ~67%)" },
        { t: "p", html: "Источник измеренного цикла: <a href=\"https://t.me/psyreq/197\" target=\"_blank\" rel=\"noreferrer\">пост 197 — от kick-off до user stories за день</a>." },
        { t: "note", h: "Предупреждения:", html: "Время уходит в ревью, а не исчезает. Когнитивная нагрузка <em>растёт</em> — ты постоянно проверяешь за AI, формулируешь промпты и принимаешь решения. И качество контекста решает качество результата: garbage in, garbage out. См. <a href=\"https://t.me/psyreq/156\" target=\"_blank\" rel=\"noreferrer\">пост 156 про хорошие промпты</a>." }
      ]
    },
    "templates": {
      title: "AI-aware шаблоны",
      blocks: [
        { t: "lead", html: "Рабочие блоки, а не описания блоков. Копируй или скачивай и клади прямо в formats.md проекта." },
        { t: "cards", items: [
          { tag: "PROMPT", h: "Init-промпт проекта", b: "Собирает полную переносимую папку под Codex и Claude Code.", foot: "<a class=\"download-link\" href=\"downloads/init-workspace-prompt.md\" download>Скачать .md</a>" },
          { tag: "CONTEXT", h: "Минимальный контекст", b: "context.md на одну страницу: цель, scope, ограничения, стейкхолдеры, состояние.", foot: "<a class=\"download-link\" href=\"downloads/context-template.md\" download>Скачать .md</a>" },
          { tag: "FORMATS", h: "formats.md (все артефакты)", b: "BRD, PRD, Use Case, User Story, PlantUML, Mermaid + правила ревью INVEST.", foot: "<a class=\"download-link\" href=\"downloads/formats.md\" download>Скачать .md</a>" },
          { tag: "BRD", h: "Шаблон BRD", b: "Девять разделов по порядку, из заметок встречи. Артефакт Alpha.", foot: "<a class=\"download-link\" href=\"downloads/brd-template.md\" download>Скачать .md</a>" },
          { tag: "SCORECARD", h: "Скоркарта из пяти проверок", b: "Решить, помог ли воркфлоу на самом деле.", foot: "<a class=\"download-link\" href=\"downloads/alpha-scorecard.md\" download>Скачать .md</a>" }
        ] },
        { t: "note", h: "User Stories и INVEST:", html: "Шаблон User Story и чек-лист ревью INVEST (independent, negotiable, valuable, estimable, small, testable — без деталей реализации, без тест-кейсов) лежат внутри formats.md. К ним идут по полной цепочке воркфлоу, а не сразу из сырых заметок." }
      ]
    },
    "check-output": {
      title: "Проверь результат",
      blocks: [
        { t: "lead", html: "Лёгкая скоркарта Alpha — пять проверок после того, как превратил заметки в артефакт. Это не зрелый фреймворк оценки." },
        { t: "scorecard", items: [
          { n: "1", h: "Время до и сейчас", b: "Сколько обычно занимает задача и сколько заняла с воркфлоу?" },
          { n: "2", h: "Итерации правок", b: "Сколько раундов правок до того, как артефакт стал пригодным?" },
          { n: "3", h: "Находки на ревью", b: "Какие ошибки, необоснованные допущения или пропущенные требования всплыли на ревью?" },
          { n: "4", h: "Выживание контекста", b: "Сможет ли новый чат или другой агент продолжить с файлов проекта без повторных объяснений?" },
          { n: "5", h: "Пригодность для команды", b: "Можно ли отдать результат команде без полной переделки?" }
        ] },
        { t: "prompt", title: "Скоркарта", file: "alpha-scorecard.md", body: "1. Время до и сейчас\n2. Итерации правок\n3. Находки на ревью\n4. Выживание контекста в новом чате или другом агенте\n5. Пригодность для команды без полной переделки\n\nРешение: оставить / поменять перед повтором / отказаться." }
      ]
    },
    "agentic-ba": {
      title: "Agentic BA",
      blocks: [
        { t: "note", h: "В планах.", html: "Эта глава — направление, а не обещание. Alpha не учит этому как готовой системе и не заявляет зрелую способность к оценке." },
        { t: "lead", html: "Куда движется большой Playbook: спецификации как исполняемый контекст, переиспользуемые скиллы, коннекторы знаний и MCP, ролевая маршрутизация моделей и уровни автономности Шапиро, наложенные на работу BA." },
        { t: "h", html: "Полевая заметка: консультация модели с моделью" },
        { t: "p", html: "Один конкретный паттерн уже применим. Главный агент может открыть или вызвать вторую AI для независимого мнения — и бесплатная, уже доступная модель вроде Gemini становится острым продуктовым критиком по обещанию, активации, scope и точкам отвала." },
        { t: "ul", items: [
          "Codex и Claude могут ревьюить работу друг друга на одном репозитории через GitHub.",
          "Вторая модель получает сфокусированный промпт на ревью — а не размытое разрешение всё перепроектировать.",
          "Главный агент создаёт; второй критикует; человек сравнивает мнения и принимает решение."
        ] },
        { t: "links", items: [
          { href: "https://t.me/psyreq/89", label: "Спецификации — новый код?" },
          { href: "https://t.me/psyreq/257", label: "Уровни автономности Шапиро и автопилоты" }
        ] }
      ]
    },
    "real-cases": {
      title: "Реальные кейсы и заметки",
      blocks: [
        { t: "lead", html: "Доказательство через конкретные честные примеры — включая то, что не получилось." },
        { t: "cards", items: [
          { tag: "PERSONALOS", h: "Контекст — это инфраструктура", b: "Построено: сырой голос/встречи/PDF переработаны в устойчивый контекст и действия. Сработало: новый тул подхватывает проект за две минуты. Чего нет: голос/видео-инжест пока нельзя проверить независимо." },
          { tag: "KESHA", h: "Агентам нужны evaluation gates", b: "Построено: автономный контент-пайплайн для канала. Сработало: пишет моим голосом из тех же файлов. Провалилось: датированные эксперименты, слабый eval-тулинг, незалогированная стоимость.", foot: "<a class=\"download-link\" href=\"https://t.me/psyreq/200\" target=\"_blank\" rel=\"noreferrer\">Знакомьтесь, Кеша</a>" },
          { tag: "CV HERO", h: "Дистрибуция — тоже требование", b: "Построено: CV → RPG-персонаж, выкатили в прод. Провалилось: сломанный виральный цикл, ранний email-гейт, нет аналитики. Изменено: измерять весь путь, а не только фичу.", foot: "<a class=\"download-link\" href=\"https://t.me/psyreq/195\" target=\"_blank\" rel=\"noreferrer\">CV Hero</a>" },
          { tag: "ЭТОТ PLAYBOOK", h: "Собран панелью моделей", b: "Codex реализовывал; Claude Opus ревьюил продукт и контент; Gemini был скептичным продуктовым критиком. Gemini оспорил выбор первого артефакта и трение онбординга до продолжения реализации." }
        ] }
      ]
    },
    "resources": {
      title: "Ресурсы и контакты",
      blocks: [
        { t: "lead", html: "Маленький список по источникам — материал, который я реально использовал, а не свалка ссылок." },
        { t: "links", items: [
          { href: "https://t.me/psyreq/126", label: "AI для бизнес-аналитиков — серия", note: "контекст, промпты, воркфлоу (посты 126, 129, 156, 197)" },
          { href: "https://t.me/psyreq/238", label: "Ящик с AI-инструментами, май 2026", note: "плагины, скиллы, саб-агенты, модели" },
          { href: "https://t.me/psyreq/251", label: "Init-промпт" },
          { href: "https://github.com/obra/superpowers", label: "superpowers", note: "плагин, который форсит планирование + TDD; главный рычаг качества" }
        ] },
        { t: "h", html: "Остаёмся на связи" },
        { t: "links", items: [
          { href: "https://t.me/psyreq", label: "Telegram — @psyreq", note: "полевой блокнот, из которого вырос этот Playbook" },
          { href: "https://sazanavets.cc/", label: "Портфолио и услуги" }
        ] },
        { t: "note", h: "Changelog:", html: "Июнь 2026 — Alpha: полный маршрут «Начни здесь» (заметки → BRD), скоркарта из пяти проверок, проверенные загрузки. Дальше: расширить «Корми его реальной работой» и библиотеку воркфлоу." }
      ]
    }
  }
};

const ORDER = Object.keys(STATUS);

/* ---------- Render engine ---------- */

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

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
    case "pipeline": return `<ol class="pipeline">${b.items.map(i => `<li>${i}</li>`).join("")}</ol>`;
    case "flow": return `<div class="flow">${b.items.map(s => `<div class="flow-stage"><span class="flow-name">${s.name}</span><span class="flow-time">${s.time || ""}</span></div>`).join("")}<p class="flow-total">${b.total}</p></div>`;
    case "scorecard": return `<ol class="scorecard">${b.items.map(c => `<li><span class="sc-n">${c.n}</span><div><h3>${c.h}</h3><p>${c.b}</p></div></li>`).join("")}</ol>`;
    case "cards": return `<div class="card-grid">${b.items.map(c => `<article class="card">${c.tag ? `<span class="card-tag">${c.tag}</span>` : ""}<h3>${c.h}</h3><p>${c.b}</p>${c.foot ? `<p class="card-foot">${c.foot}</p>` : ""}</article>`).join("")}</div>`;
    case "links": return `<ul class="link-list">${b.items.map(l => `<li><a href="${l.href}" target="_blank" rel="noreferrer">${l.label}</a>${l.note ? ` <span class="link-note">— ${l.note}</span>` : ""}</li>`).join("")}</ul>`;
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

/* ---------- Rendering ---------- */

const renderNav = () => {
  const ui = t();
  $("#chapter-nav").innerHTML = ORDER.map((id, i) => {
    const status = STATUS[id];
    const done = completed.includes(id);
    return `<button class="chapter-link${id === current ? " is-current" : ""}${done ? " is-done" : ""}" type="button" data-goto="${id}" aria-current="${id === current ? "true" : "false"}">
        <span class="chapter-index">${done ? "✓" : String(i + 1).padStart(2, "0")}</span>
        <span class="chapter-text"><span class="chapter-title">${chapters[lang][id].title}</span><span class="status-badge" data-status="${status}">${ui.status[status]}</span></span>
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
  $("#reader-body").innerHTML =
    `<header class="reader-head"><span class="status-badge" data-status="${status}">${ui.status[status]}</span><h1>${ch.title}</h1></header>` +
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
  renderChapter();
  closeMenu();
};

const markDone = (id) => {
  if (!completed.includes(id)) {
    completed.push(id);
    localStorage.setItem(KEY_COMPLETED, JSON.stringify(completed));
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
  document.title = `${ui.coverTitle} — Stepan Sazanavets`;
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
  renderChapter();
  if (openNav && window.matchMedia("(max-width: 860px)").matches) openMenu();
};

const showCover = () => {
  $("#app-shell").hidden = true;
  $("#cover").hidden = false;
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
  const btn = e.target.closest("[data-copy]");
  if (!btn) return;
  const card = btn.closest(".prompt-card");
  const body = card && card.querySelector(".prompt-body");
  if (!body) return;
  try {
    await navigator.clipboard.writeText(body.textContent.trim());
    const original = t().copy;
    btn.textContent = t().copied;
    btn.classList.add("is-copied");
    setTimeout(() => { btn.textContent = original; btn.classList.remove("is-copied"); }, 1600);
  } catch (_) {
    // Clipboard unavailable (e.g. file://) — select the text as a fallback.
    const range = document.createRange();
    range.selectNodeContents(body);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }
});

setLanguage(lang);
