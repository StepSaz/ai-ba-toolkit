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
  "real-notes": "available",
  "structured-notes": "available",
  "prd-draft": "available",
  "user-stories": "available",
  "check-output": "available",
  "skills": "available",
  "agentic-ba": "to-be-delivered",
  "real-cases": "available",
  "resources": "available"
};

const UI = {
  en: {
    coverBadge: "Early Access · v0.3",
    coverUpdated: "Updated Oct 2026",
    coverTitle: "AI BA/PO Playbook",
    coverLead: "Stop starting every AI chat with a recap of \"what happened in the last episode\". Time to set up a workflow!",
    coverStart: "Start Playbook",
    coverResume: "Resume Playbook",
    resetProgress: "Start over",
    resetConfirm: "Start over and clear your Case 1 progress?",
    close: "Close chapters",
    coverNote: "Set up your own AI project: a folder where the context lives in files, not in chat history - any chat or agent reads it and is already up to speed. Then walk one route end to end: raw notes, structured notes, PRD draft, user stories - with review gates after the PRD draft and user stories so the AI does not hallucinate. In one sitting you have both the setup and a first set of documents. Every term is unpacked on the first page. Next level: turn a repeated BA workflow into your own agent skill.",
    coverMadeBy: "Made by",
    coverAuthor: "Stepan Sazanavets",
    coverCreated: "June 2026",
    coverChannel: "@psyreq",
    feedback: "Early Access - report an issue: @stepan_builds",
    emailTitle: "New chapters by email",
    emailNote: "Leave your email - I will send Skills Pack updates and new chapters.",
    emailLabel: "Email for chapter updates",
    emailPrivacy: "Used only for playbook updates. Unsubscribe or delete request: @stepan_builds.",
    emailPlaceholder: "you@example.com",
    emailSubmit: "Notify me",
    emailDone: "Done - your email is on the list.",
    emailError: "Could not send. Try again or ping @stepan_builds.",
    menu: "Chapters",
    navCase: "Case 1",
    navNextLevel: "Next level",
    navReferences: "Reference materials",
    status: { "to-be-delivered": "to be delivered" },
    copy: "Copy",
    copied: "Copied",
    download: "Download .md",
    home: "Home / Cover",
    next: "Mark done & continue",
    nextLast: "Mark done",
    nextLevel: "Next: Agentic BA",
    nextReference: "Continue to references",
    nextResource: "Next: resources",
    prev: "Previous",
    progress: (done, total) => `${done} of ${total} chapters done`,
    lab: { source: "Source / input", prompt: "Prompt / action", output: "Output / check", openCopy: (f) => `Open or copy <code>${f}</code>.` },
    routeDone: { title: "Case 1 complete", body: "You've completed the full Case 1 route. Use the five-check scorecard on your own output to decide what to keep, change, or drop. The Skills chapter is the next level after Case 1: it turns a workflow you now run by hand into your own agent skill. Agentic BA is still to be delivered; the reference chapters are available separately.", nextChapter: "Open the Skills chapter", subscribe: "Get new chapters by email", share: "Share the playbook", shared: "Link copied", invite: "Built something with it? Share it at <a href=\"https://t.me/psyreq\" target=\"_blank\" rel=\"noreferrer\">@psyreq</a>. Found an issue? Ping <a href=\"https://t.me/stepan_builds\" target=\"_blank\" rel=\"noreferrer\">@stepan_builds</a>." }
  },
  ru: {
    coverBadge: "Ранний доступ · v0.3",
    coverUpdated: "Обновлено в октябре 2026",
    coverTitle: "AI BA/PO Playbook",
    coverLead: "Хватит начинать каждый чат с AI с пересказа \"что было в прошлой серии\". Пора настроить воркфлоу!",
    coverStart: "Начать Playbook",
    coverResume: "Продолжить Playbook",
    resetProgress: "Начать заново",
    resetConfirm: "Начать заново и сбросить прогресс Кейса 1?",
    close: "Закрыть главы",
    coverNote: "Заводим твой AI-проект: папку, где контекст лежит в файлах, а не в переписке - любой чат или агент читает её и сразу в теме. Дальше проходим один маршрут целиком: сырые заметки, структурированные заметки, PRD draft, user stories - с review-гейтами после PRD draft и user stories, чтобы AI не галлюцинировал. За один заход у тебя есть и окружение, и первый набор документов. Что значат все эти слова - на первой странице. Следующий уровень: превратить повторяющийся BA-воркфлоу в свой agent skill.",
    coverMadeBy: "",
    coverAuthor: "Степан Сазанавец",
    coverCreated: "июнь 2026",
    coverChannel: "канал @psyreq",
    feedback: "Ранний доступ - сообщить о проблеме: @stepan_builds",
    emailTitle: "Новые главы на почту",
    emailNote: "Оставь почту - пришлю обновления Skills Pack и новые главы.",
    emailLabel: "Почта для обновлений",
    emailPrivacy: "Только для обновлений плейбука. Отписка или удаление: @stepan_builds.",
    emailPlaceholder: "you@example.com",
    emailSubmit: "Подписаться",
    emailDone: "Готово - почта в списке.",
    emailError: "Не отправилось. Попробуй ещё раз или напиши @stepan_builds.",
    menu: "Главы",
    navCase: "Кейс 1",
    navNextLevel: "Следующий уровень",
    navReferences: "Справочные материалы",
    status: { "to-be-delivered": "в работе" },
    copy: "Копировать",
    copied: "Скопировано",
    download: "Скачать .md",
    home: "На главную",
    next: "Готово, дальше",
    nextLast: "Отметить готово",
    nextLevel: "Дальше: Agentic BA",
    nextReference: "К справочным главам",
    nextResource: "Дальше: ресурсы",
    prev: "Назад",
    progress: (done, total) => `${done} из ${total} глав пройдено`,
    lab: { source: "Источник / вход", prompt: "Промпт / действие", output: "Выход / проверка", openCopy: (f) => `Открой или скопируй <code>${f}</code>.` },
    routeDone: { title: "Кейс 1 пройден", body: "Ты прошёл полный маршрут Кейса 1. Прогони скоркарту из пяти проверок на своём результате и реши: оставить, поменять или отказаться. Skills-глава - следующий уровень после Кейса 1: она превращает воркфлоу, который ты сейчас гоняешь руками, в твой собственный agent skill. Agentic BA ещё не выпущена; справочные главы доступны отдельно.", nextChapter: "Открыть главу Skills", subscribe: "Получать новые главы на почту", share: "Поделиться плейбуком", shared: "Ссылка скопирована", invite: "Собрал что-то по нему? Поделись в <a href=\"https://t.me/psyreq\" target=\"_blank\" rel=\"noreferrer\">@psyreq</a>. Нашёл проблему? Пиши в <a href=\"https://t.me/stepan_builds\" target=\"_blank\" rel=\"noreferrer\">@stepan_builds</a>." }
  }
};

/* ---------- Shared, source-grounded fragments ---------- */

const INIT_PROMPT_EN = `Init prompt (starter) - for any agent that opens a folder: Codex, Claude Code, Cursor.
If you only have a browser chat, create the folder by hand and upload context.md, decisions.md, and formats.md at the start of each session. The full download covers that fallback.

You are initializing a portable, AI-ready project folder that any agent can read.

1. Ask me four things: my role and what I produce, project name + one line, the domain, and personal (lives in GitHub) or work (local only).
2. Create: AGENTS.md, CLAUDE.md, context.md, decisions.md, formats.md, skills/, notes/, and artifacts/. For BA or PO work use artifacts/{structured-notes,prd,use-cases,user-stories,diagrams}/; for any other role name the subfolders after the written outputs I keep and show me the list first.
3. AGENTS.md is the single entry point - Codex, Claude Code, and Cursor all read it. Under 40 lines: who I am; "always read context.md and formats.md first, check decisions.md before proposing"; be concise; show me a diff before editing context. For BA or PO work add: no implementation details in artifacts; no test cases in user stories; apply INVEST to every story. Also in AGENTS.md: skills/ is the canonical home for agent skills; when a skill is added there, link it to where the current tool loads skills (.agents/skills/ for Codex and Cursor, .claude/skills/ for Claude Code), or copy it if a link does not work. CLAUDE.md gets exactly one line, @AGENTS.md, so every Claude Code version loads the same rules.
4. formats.md: for BA or PO work, copy it verbatim from https://sazanavets.cc/toolkit/downloads/formats.md. If a formats.md is already in the folder, use that one; if you cannot open the link, ask me to download it into the folder. For any other role, propose the templates first. Fill context.md only with what I told you and leave the rest as placeholders: no invented scope, rules, flows, or examples.
5. Show me the folder tree and AGENTS.md, then stop and wait.

The full download adds the browser-chat flow, tooling, sub-agents, and MCP.`;

const INIT_PROMPT_RU = `Init-промпт (стартовый) - для любого агента, который открывает папку: Codex, Claude Code, Cursor.
Если под рукой только браузерный чат без доступа к папке, создай папку руками и загружай context.md, decisions.md и formats.md в начале каждой сессии. Полный файл ниже разбирает этот запасной вариант.

Ты инициализируешь переносимую AI-ready папку проекта, которую прочитает любой агент.

1. Задай мне четыре вопроса: моя роль и что я произвожу, название проекта + одна строка, домен, и личный (живёт в GitHub) или рабочий (только локально).
2. Создай: AGENTS.md, CLAUDE.md, context.md, decisions.md, formats.md, skills/, notes/ и artifacts/. Для BA- или PO-работы используй artifacts/{structured-notes,prd,use-cases,user-stories,diagrams}/; для другой роли назови подпапки по письменным результатам, которые я веду, и сначала покажи список.
3. AGENTS.md - единственная точка входа, его читают и Codex, и Claude Code, и Cursor. До 40 строк: кто я; «всегда сначала читай context.md и formats.md, проверяй decisions.md перед предложениями»; коротко; показывай дифф перед правкой контекста. Для BA- или PO-работы добавь: никаких деталей реализации в артефактах, никаких тест-кейсов в user stories, применяй INVEST к каждой story. Ещё в AGENTS.md: skills/ - каноническое место для agent skills; когда туда добавляется скилл, подключи его ссылкой туда, где текущий инструмент ищет скиллы (.agents/skills/ для Codex и Cursor, .claude/skills/ для Claude Code), а если ссылка не работает - скопируй. В CLAUDE.md ровно одна строка: @AGENTS.md - так любая версия Claude Code подхватит те же правила.
4. formats.md: для BA- или PO-работы скопируй его один в один с https://sazanavets.cc/toolkit/downloads/formats.md. Если formats.md уже лежит в папке, бери его; если ссылка не открывается, попроси меня скачать файл в папку. Для другой роли сначала предложи шаблоны. В context.md пиши только то, что я сказал, остальное оставь плейсхолдерами: никаких придуманных scope, правил, флоу или примеров.
5. Покажи дерево папок и AGENTS.md, затем остановись и жди.

Полный файл ниже добавляет вариант с браузерным чатом, тулинг, саб-агентов и MCP.`;

const NOTES_PROMPT_EN = `Read context.md, decisions.md, and formats.md before you start.

I'm giving you raw meeting notes or a transcript. Convert them into structured notes.
- Use only the source material and reusable project context.
- Do not invent answers, names, dates, metrics, or decisions.
- Preserve contradictions instead of resolving them silently.
- Mark assumptions explicitly.
- When a fact has a clear source (speaker, timestamp, or quote), add a lightweight anchor in parentheses. Skip anchors for obvious shared context.

Output sections:
Facts from source; Decisions; Assumptions; Contradictions; Open questions; Risks; Scope candidates; Candidate requirements; Suggested decisions.md updates.

Agent in the project folder: read the file I name below and save the result to artifacts/structured-notes/ as YYYY-MM-DD-short-name.md. Browser chat: I paste the notes below; return the result so I can save it.

Human checkpoint before Step 2: after reviewing the output, stop. Read Contradictions and Open questions. Discuss unresolved items or mark them explicitly open. Update decisions.md. Then run the PRD prompt.

===== PASTE MEETING NOTES OR TRANSCRIPT BELOW =====
<agent: the file path, e.g. notes/2026-10-06-kickoff.md - chat: paste the notes here>`;

const NOTES_PROMPT_RU = `Сначала прочитай context.md, decisions.md и formats.md.

Даю тебе сырые заметки со встречи или транскрипт. Преврати их в структурированные заметки.
- Используй только исходник и переиспользуемый контекст проекта.
- Не выдумывай ответы, имена, даты, метрики или решения.
- Сохраняй противоречия, а не решай их молча.
- Явно помечай допущения.
- Если у факта есть чёткий источник (кто сказал, таймкод, цитата) - добавь короткий якорь в скобках. Для очевидного общего контекста якорь не нужен.

Разделы выхода:
Факты из источника; Решения; Допущения; Противоречия; Открытые вопросы; Риски; Кандидаты в scope; Кандидаты в требования; Предложения для decisions.md.

Агент в папке проекта: прочитай файл, который я назову ниже, и сохрани результат в artifacts/structured-notes/ как ГГГГ-ММ-ДД-короткое-имя.md. Браузерный чат: заметки я вставлю ниже, верни результат, я сохраню сам.

Чекпоинт человека перед шагом 2: посмотрел результат - остановись. Прочитай Противоречия и Открытые вопросы. Проговори нерешённое или явно пометь «остаётся открытым». Обнови decisions.md. Потом запускай промпт PRD.

===== ВСТАВЬ СЫРЫЕ ЗАМЕТКИ ИЛИ ТРАНСКРИПТ НИЖЕ =====
<агент: путь к файлу, например notes/2026-10-06-kickoff.md - чат: вставь сюда заметки>`;

const PRD_PROMPT_EN = `Read context.md, decisions.md, formats.md, and the structured notes.

Create a compact PRD draft for the smallest useful product increment.
- Use the structured notes as the source of truth.
- Do not resolve open questions by guessing.
- Keep assumptions explicit.
- Keep implementation details out.

Output sections:
Product overview; Target users; Problem; Key value; MVP scope; Out of scope; Feature requirements; Non-functional requirements; Dependencies; Success metrics; Open questions before build; Traceability notes.

Agent in the project folder: read the files I name below and save the draft to artifacts/prd/ as YYYY-MM-DD-short-name.md. Browser chat: I paste the structured notes below; return the draft so I can save it.

When the draft is ready, stop and remind me to run the source review gate prompt before moving to user stories. Do not review your own draft in this pass: the gate runs separately, in a fresh chat or with the ba-source-review-gate skill.

===== PASTE STRUCTURED NOTES BELOW =====
<agent: the file path in artifacts/structured-notes/ - chat: paste the structured notes here>`;

const PRD_PROMPT_RU = `Прочитай context.md, decisions.md, formats.md и структурированные заметки.

Создай компактный PRD draft для минимального полезного продуктового инкремента.
- Используй структурированные заметки как источник правды.
- Не закрывай открытые вопросы догадками.
- Явно помечай допущения.
- Не добавляй детали реализации.

Разделы выхода:
Обзор продукта; Целевые пользователи; Проблема; Ключевая ценность; MVP scope; Вне scope; Функциональные требования; Нефункциональные требования; Зависимости; Метрики успеха; Открытые вопросы до разработки; Traceability notes.

Агент в папке проекта: прочитай файлы, которые я назову ниже, и сохрани черновик в artifacts/prd/ как ГГГГ-ММ-ДД-короткое-имя.md. Браузерный чат: структурированные заметки я вставлю ниже, верни черновик, я сохраню сам.

Когда черновик готов, остановись и напомни мне: запусти source review gate перед переходом к user stories. Свой черновик в этом же проходе не ревьюй: гейт идёт отдельно, в новом чате или скиллом ba-source-review-gate.

===== ВСТАВЬ СТРУКТУРИРОВАННЫЕ ЗАМЕТКИ НИЖЕ =====
<агент: путь к файлу в artifacts/structured-notes/ - чат: вставь сюда структурированные заметки>`;

const STORIES_PROMPT_EN = `Read context.md, decisions.md, formats.md, the PRD draft, and the structured notes.

Create 3-5 user stories for the MVP flow.
- Use Given-When-Then acceptance criteria.
- Reference a global PRD NFR only when it directly affects that story's acceptance criteria. Most stories will not need one.
- No implementation details. No test cases.
- Mark dependencies and open questions explicitly.
- Run an INVEST self-review after the stories.

Agent in the project folder: read the files I name below and save the stories to artifacts/user-stories/ as YYYY-MM-DD-short-name.md. Browser chat: I paste the PRD draft and structured notes below; return the stories so I can save them.

When the stories are ready, stop and remind me to run the source review gate prompt before the BA final pass. Do not review your own stories in this pass: the gate runs separately, in a fresh chat or with the ba-source-review-gate skill.

===== PASTE PRD DRAFT BELOW =====
<agent: the file path in artifacts/prd/ - chat: paste the reviewed PRD draft here>

===== PASTE STRUCTURED NOTES BELOW =====
<agent: the file path in artifacts/structured-notes/ - chat: paste the structured notes here>`;

const STORIES_PROMPT_RU = `Прочитай context.md, decisions.md, formats.md, PRD draft и структурированные заметки.

Создай 3-5 user stories для MVP-флоу.
- Добавь acceptance criteria в Given-When-Then.
- Ссылайся на глобальное NFR из PRD draft только если оно напрямую влияет на acceptance criteria именно этой story. В большинстве stories NFR-ссылка не нужна.
- Никаких деталей реализации. Никаких тест-кейсов.
- Явно помечай зависимости и открытые вопросы.
- После stories сделай INVEST self-review.

Агент в папке проекта: прочитай файлы, которые я назову ниже, и сохрани stories в artifacts/user-stories/ как ГГГГ-ММ-ДД-короткое-имя.md. Браузерный чат: PRD draft и структурированные заметки я вставлю ниже, верни stories, я сохраню сам.

Когда stories готовы, остановись и напомни мне: запусти source review gate перед финальным проходом BA. Свои stories в этом же проходе не ревьюй: гейт идёт отдельно, в новом чате или скиллом ba-source-review-gate.

===== ВСТАВЬ PRD DRAFT НИЖЕ =====
<агент: путь к файлу в artifacts/prd/ - чат: вставь сюда отревьюенный PRD draft>

===== ВСТАВЬ СТРУКТУРИРОВАННЫЕ ЗАМЕТКИ НИЖЕ =====
<агент: путь к файлу в artifacts/structured-notes/ - чат: вставь сюда структурированные заметки>`;

const REVIEW_GATE_EN = `Read context.md, decisions.md, formats.md, the source material, and the draft artifact.

Review the draft artifact against the sources. Do not rewrite yet.

Find: unsupported claims; ambiguous wording; unmarked assumptions; hallucinations; unresolved contradictions; missing open questions; scope creep; implementation detail. If the artifact contains user stories, also check INVEST and Given-When-Then.

Then produce: Review findings by Critical / Important / Minor; Required changes; Revised artifact; Ready for BA final pass: yes/no.

Agent in the project folder: read the files I name below, show me the findings first, and overwrite the draft with the revised version only after I approve. Browser chat: I paste both texts below.

===== PASTE SOURCE MATERIAL BELOW =====
<agent: file paths, e.g. notes/ and artifacts/structured-notes/ - chat: paste the source notes, structured notes, or PRD draft here>

===== PASTE DRAFT ARTIFACT BELOW =====
<agent: the draft file path - chat: paste the draft artifact here>`;

const REVIEW_GATE_RU = `Прочитай context.md, decisions.md, formats.md, исходные материалы и черновой артефакт.

Проверь черновой артефакт против источников. Пока не переписывай.

Найди: неподтверждённые утверждения; неоднозначности; непомеченные допущения; галлюцинации; неразрешённые противоречия; пропущенные открытые вопросы; раздувание scope; детали реализации. Если в артефакте есть user stories, проверь INVEST и Given-When-Then.

Затем выдай: находки ревью по Critical / Important / Minor; обязательные правки; исправленный артефакт; готово к финальному проходу BA: да/нет.

Агент в папке проекта: прочитай файлы, которые я назову ниже, сначала покажи находки и перезаписывай черновик исправленной версией только после моего ок. Браузерный чат: оба текста я вставлю ниже.

===== ВСТАВЬ ИСХОДНЫЕ МАТЕРИАЛЫ НИЖЕ =====
<агент: пути к файлам, например notes/ и artifacts/structured-notes/ - чат: вставь исходные заметки, структурированные заметки или PRD draft>

===== ВСТАВЬ ЧЕРНОВОЙ АРТЕФАКТ НИЖЕ =====
<агент: путь к файлу черновика - чат: вставь черновой артефакт>`;

const SKILL_CREATOR_PROMPT_EN = `Help me turn a repeated BA workflow into one focused agent skill.

First, read these sources:
1. https://agentskills.io/skill-creation/best-practices
2. https://claude.com/blog/lessons-from-building-claude-code-how-we-use-skills
Optional deep dive:
3. https://resources.anthropic.com/hubfs/The-Complete-Guide-to-Building-Skill-for-Claude.pdf

If you cannot open links, tell me and ask me to attach the files or paste the source text.

Then study my real process, examples, and corrections. Ask me for:
- raw stakeholder context or requirements - I can dictate them without preparing a specification;
- 2-3 completed examples, including at least one that needed corrections;
- repeated corrections, failure patterns, and gotchas;
- the files or systems that are sources of truth;
- one approved output example or template;
- actions that require approval and conditions where the workflow must stop.

Inspect any project files I identify before drafting. Separate source facts, my working preferences, and your assumptions. Do not invent missing rules.

Propose one skill with:
- trigger and description, including when it should and should not trigger;
- inputs;
- sources of truth;
- workflow;
- output contract or template;
- gotchas;
- approval points and stop conditions;
- validation;
- 2-3 positive test cases and at least one non-trigger case.

Show me the draft and tests first, and do not install or write the skill files until I approve.`;

const SKILL_CREATOR_PROMPT_RU = `Помоги превратить повторяющийся BA-воркфлоу в один сфокусированный agent skill.

Сначала прочитай источники:
1. https://agentskills.io/skill-creation/best-practices
2. https://claude.com/blog/lessons-from-building-claude-code-how-we-use-skills
Опциональное погружение:
3. https://resources.anthropic.com/hubfs/The-Complete-Guide-to-Building-Skill-for-Claude.pdf

Если не умеешь открывать ссылки, скажи об этом и попроси приложить файлы или вставить текст источников.

Потом изучи мой реальный процесс, примеры и коррекции. Попроси у меня:
- сырой stakeholder context или требования - я могу надиктовать их без готовой спецификации;
- 2-3 законченных примера, включая минимум один после правок;
- повторяющиеся коррекции, ошибки и грабли;
- файлы или системы, которые считаются источниками правды;
- один одобренный пример выхода или шаблон;
- действия, где нужно подтверждение, и условия, когда воркфлоу должен остановиться.

До черновика изучи указанные мной файлы проекта. Раздели факты из источников, мои рабочие предпочтения и свои допущения. Не выдумывай недостающие правила.

Предложи один skill, в котором есть:
- trigger и description, включая случаи, когда skill должен и не должен срабатывать;
- входы;
- источники правды;
- workflow;
- выходной контракт или шаблон;
- грабли;
- точки подтверждения и условия остановки;
- валидация;
- 2-3 позитивных тест-кейса и минимум один non-trigger case.

Сначала покажи черновик и тесты, и не устанавливай и не записывай файлы skill без моего подтверждения.`;

const TREE_EN = `project-name/
  AGENTS.md       <- rules for any agent: Codex, Claude Code, Cursor
  CLAUDE.md       <- one line, @AGENTS.md, for Claude Code
  context.md      <- 1-2 page, tool-agnostic project brief
  decisions.md    <- one-line log of what we settled
  formats.md      <- templates: structured notes, PRD, user stories, diagrams
  skills/         <- your agent skills, one canonical copy for any agent
  notes/          <- meeting notes, transcripts, raw drafts
  artifacts/      <- finished deliverables (structured-notes/ prd/ user-stories/ ...)`;

const TREE_RU = `project-name/
  AGENTS.md       <- правила для любого агента: Codex, Claude Code, Cursor
  CLAUDE.md       <- одна строка @AGENTS.md, для Claude Code
  context.md      <- бриф проекта на 1-2 страницы, без привязки к тулу
  decisions.md    <- однострочный лог принятых решений
  formats.md      <- шаблоны: structured notes, PRD, user stories, диаграммы
  skills/         <- твои agent skills, одна каноническая копия для любого агента
  notes/          <- заметки со встреч, транскрипты, черновики
  artifacts/      <- готовые документы (structured-notes/ prd/ user-stories/ ...)`;

/* ---------- Chapter content (per language) ---------- */

const chapters = {
  en: {
    "start-here": {
      title: "Start here - Case 1",
      blocks: [
        { t: "lead", html: "Case 1 is the first complete route out of the recap loop. In one 60-90 minute sitting you set up your own AI project - a folder where the context lives in files. Then you add real meeting notes and turn them into documents your team can actually use." },
        { t: "note", h: "What you have at the end:", html: "A working AI project folder - <code>AGENTS.md</code>, <code>CLAUDE.md</code>, <code>context.md</code>, <code>decisions.md</code>, <code>formats.md</code>, <code>notes/</code> and <code>artifacts/</code> - that any chat or agent can read, so you stop retelling the project every session. Inside it, built from your own meeting notes: structured notes, a PRD draft, and 3-5 user stories with acceptance criteria in a format a developer can pick up. Plus a five-check scorecard that tells you whether any of it was worth the time." },
        { t: "note", h: "Who this is for:", html: "BA and PO by default - the route ends in BA artifacts because that is the workflow I run and measured. But the first half is just an AI project: <a href=\"#workspace\">Chapter 2</a> sets up the folder that carries your context, and <a href=\"#real-notes\">Chapter 3</a> is how you feed real material into it. That part is the same whether you go on to write requirements, study notes, or code. If you came only for the setup, do those two chapters and stop there. The init prompt in Chapter 2 asks for your role and adapts the artifact folders and templates to it, so you do not have to edit the prompt by hand." },
        { t: "h", html: "Plain words first" },
        { t: "ul", items: [
          "<strong>AI project</strong> - an ordinary folder on your computer with a few Markdown files in it; the AI reads them instead of asking you to recap.",
          "<strong>Agent</strong> - Codex, Claude Code, or Cursor opened on that folder - it reads and writes the files itself. A browser chat also works; you upload the files at the start of each session instead.",
          "<strong>Context</strong> - what the project is, who wants it, and what is already decided.",
          "<strong>Structured notes</strong> - messy notes sorted into facts, decisions, assumptions and open questions, so nothing gets quietly invented later.",
          "<strong>PRD</strong> - Product Requirements Document: a short text describing what the product does and what is out of scope. <strong>MVP</strong> is the smallest version of it worth shipping.",
          "<strong>User story</strong> - one small piece of that product written from the user's side, plus the conditions that show it is done.",
          "<strong>Given-When-Then and INVEST</strong> - the two conventions for writing those stories. Given-When-Then is how you phrase a condition: given this situation, when the user does this, then that happens. INVEST is the self-check list - independent, negotiable, valuable, estimable, small, testable. Both live in <code>formats.md</code>.",
          "<strong>Review gate</strong> - a separate pass where you ask the AI to check its own draft against the source and list what it made up.",
          "<strong>Agent skill</strong> - a saved instruction file, so you stop re-typing the same prompt."
        ] },
        { t: "note", h: "Before you start:", html: "Two things. <strong>An agent that opens a project folder</strong> - Codex, Claude Code, or Cursor, all as desktop apps, no terminal needed. Codex comes with every ChatGPT plan, Free included; Claude Code needs a paid Claude plan; Cursor has a free Hobby plan. Free tiers have tighter limits. <a href=\"#workspace\">Chapter 2</a> shows how to pick one and open your folder in it. <strong>An empty project folder</strong> - GitHub is optional but lets you move between agents and machines without losing context. Gemini in browser and Perplexity in browser are optional for second opinions and research. No agent at all? Run the route in a browser chat: create the folder by hand and upload context.md, decisions.md, and formats.md at the start of each session." },

        { t: "note", h: "Tip:", html: "Open this playbook on half your screen and your agent on the other half, then work the route step by step." },
        { t: "h", html: "The Case 1 route" },
        { t: "steps", items: [
          { h: "Set up the AI workspace", b: "Create the project folder and fill in a short context file. One paste-in prompt does most of it. <a href=\"#workspace\">Chapter 2.</a>" },
          { h: "Add real notes", b: "Drop a real transcript or your meeting notes into notes/. Messy is fine - do not clean them up first. <a href=\"#real-notes\">Chapter 3.</a>" },
          { h: "Create structured notes", b: "Sort the mess into facts, decisions, assumptions, contradictions, open questions, risks and scope candidates. This is the layer that keeps the AI honest later. <a href=\"#structured-notes\">Chapter 4.</a>" },
          { h: "Create a PRD draft", b: "Write a short MVP product description from the structured notes, then run the review gate to see what the AI invented. <a href=\"#prd-draft\">Chapter 5.</a>" },
          { h: "Create user stories", b: "Turn the reviewed PRD draft into 3-5 user stories with Given-When-Then acceptance criteria and an INVEST self-check. <a href=\"#user-stories\">Chapter 6.</a>" },
          { h: "Score Case 1", b: "Run five checks on what came out and decide: keep the workflow, change it, or drop it. <a href=\"#check-output\">Chapter 7.</a>" }
        ] },
        { t: "note", h: "Why this is not blind trust in the AI:", html: "The AI does not get it right the first time. It writes a draft; then a separate pass - the review gate - checks it against the source notes and lists ambiguity, unmarked assumptions, unsupported claims, hallucinations, contradictions and scope creep. You make the final call from a short list instead of rereading everything blind." },
        { t: "note", h: "Prompts vs Skills Pack:", html: "Every step ships two ways. Prompts: copy into any capable chat - portable, no setup. Skills: drop into your agent so it runs the step from your project files without pasting. The Skills Pack packages the Case 1 steps as reusable agent skills. New to skills? <a href=\"#skills\">The Skills chapter</a> explains what they are and how to build your own - it is not the Agentic BA chapter, which stays to be delivered." },
        { t: "note", h: "Where you enter:", html: "No AI setup yet? Start at <a href=\"#workspace\">Chapter 2</a> - the route builds the folder and the context files from an empty directory. Already have a project the AI knows? Skip the setup, drop in fresh notes, and run the same route down to stories. Already have a PRD written some other way? Paste it in as the source, then go straight to the review gate and the stories - the route just starts later. One caveat: a PRD brought in from outside has no trail back to the original notes, so the gate checks it for consistency and INVEST rather than fidelity to the source." },
        { t: "note", html: "<a href=\"#skills\">Skills</a> is the next level after Case 1, not a route step. Real cases and Resources are not route steps either; use them as field cases, references, and contacts." }
      ]
    },
    "workspace": {
      title: "Set up the AI workspace",
      blocks: [
        { t: "lead", html: "The reusable system behind the route is boring on purpose: one folder per project, a few Markdown files any agent can read. Set it up once, and the next chat reads the project files instead of asking for another recap." },
        { t: "note", h: "After this chapter you have:", html: "A folder on your machine with <code>AGENTS.md</code>, <code>CLAUDE.md</code>, <code>context.md</code>, <code>decisions.md</code>, <code>formats.md</code> and empty <code>skills/</code>, <code>notes/</code> and <code>artifacts/</code> folders. From then on you open an agent in that folder and it already knows the project." },
        { t: "code", body: TREE_EN },
        { t: "h", html: "What each file does" },
        { t: "ul", items: [
          "<strong>AGENTS.md</strong> - the one entry point, under 40 lines. Codex, Claude Code, and Cursor all read it. It mostly says: here is who I am, the rules for this project, now read context.md and formats.md. <strong>CLAUDE.md</strong> is a single line, <code>@AGENTS.md</code>, so Claude Code loads the same file.",
          "<strong>context.md</strong> - the heart of it. One to two pages, tool-agnostic. The file you'd hand to any new tool tomorrow.",
          "<strong>decisions.md</strong> - a running one-line log so you (or the AI) can reconstruct why things were built this way.",
          "<strong>formats.md</strong> - templates the AI must follow, so it stops inventing a new format and writing three-page user stories with implementation baked in."
        ] },
        { t: "h", html: "Pick your agent" },
        { t: "p", html: "Any agent that opens a project folder and reads AGENTS.md works. The three below all do, and none of them needs a terminal. Switching later costs nothing, because the context lives in the files, not in the tool. Gemini in browser is useful for a second opinion, and Perplexity in browser for quick research." },
        { t: "cards", items: [
          { tag: "CODEX", h: "Codex in the ChatGPT desktop app", b: "Install ChatGPT, sign in, open your project folder, switch to Codex. Comes with every ChatGPT plan, Free included.", foot: "<a href=\"https://learn.chatgpt.com/docs/app\" target=\"_blank\" rel=\"noreferrer\">Get started</a>" },
          { tag: "CLAUDE CODE", h: "Claude Code in the Claude desktop app", b: "Install the Claude app, open the Code tab, pick your project folder. Needs a paid Claude plan.", foot: "<a href=\"https://code.claude.com/docs/en/desktop-quickstart\" target=\"_blank\" rel=\"noreferrer\">Get started</a>" },
          { tag: "CURSOR", h: "Cursor", b: "Install Cursor, sign in, open your project folder, work in the agent panel. Free Hobby plan to start.", foot: "<a href=\"https://cursor.com/docs/get-started/quickstart\" target=\"_blank\" rel=\"noreferrer\">Get started</a>" }
        ] },
        { t: "ol", items: [
          "<strong>Create an empty folder</strong> for the project, anywhere on your computer.",
          "<strong>Open it in your agent</strong> - open a folder or pick a project, the wording differs per app.",
          "<strong>Keep it asking before it acts.</strong> The agent asks before it edits files or runs commands: read what it wants to do, then allow it. If the app offers a mode that skips the questions, leave it off on your first project.",
          "<strong>Paste the init prompt below and send it.</strong> Next time, open the same folder - the context is in the files, nothing is lost."
        ] },
        { t: "note", h: "Rules learned through use:", html: "Keep context.md short - past two pages the model loses the thread, so move detail into separate files. Don't write rigid step-by-step scripts in AGENTS.md - short principled constraints beat choreography. Keep work and personal environments separate; syncing them costs more than it saves." },
        { t: "h", html: "The init prompt and the toolbox" },
        { t: "p", html: "The init prompt is one paste that scaffolds this whole folder: it asks four questions, then writes AGENTS.md, a one-line CLAUDE.md, context.md, decisions.md, formats.md, and the artifacts folders so you don't build them by hand. The toolbox is the short set of tools behind the route - your agent (Codex, Claude Code, or Cursor) for the work, Gemini in browser for a second opinion, Perplexity in browser for quick research. The posts below are the source notes, not required reading." },
        { t: "details", h: "Prefer the terminal?", blocks: [
          { t: "p", html: "Codex and Claude Code also run as command-line tools. Install with one command - macOS: <code>curl -fsSL https://chatgpt.com/codex/install.sh | sh</code> for Codex, <code>curl -fsSL https://claude.ai/install.sh | bash</code> for Claude Code. Windows, in PowerShell: <code>powershell -ExecutionPolicy ByPass -c \"irm https://chatgpt.com/codex/install.ps1 | iex\"</code> or <code>irm https://claude.ai/install.ps1 | iex</code>. Then in the terminal type <code>cd</code> and a space, drag your project folder into the window, press Enter, and start <code>codex</code> or <code>claude</code>. Never used a terminal? The official <a href=\"https://code.claude.com/docs/en/terminal-guide\" target=\"_blank\" rel=\"noreferrer\">terminal guide</a> walks through it, or just use the apps above." }
        ] },
        { t: "prompt", title: "Init prompt (starter)", file: "init-workspace-prompt.md", body: INIT_PROMPT_EN },
        { t: "h", html: "Skills Pack" },
        { t: "p", html: "First, what a skill is: a Markdown file that tells the agent when to act, what to read, which steps to follow, and what the output must look like. Instead of pasting a prompt, you install the file once and the agent picks it up from the project. The Skills Pack is the agent-native version of this same route - the four Case 1 steps already written as skills." },
        { t: "note", h: "Understand first, then install:", html: "Skipping the prompts on your first pass is optional, not recommended. Run the route with prompts once, so you know what good output looks like, then install the pack. Want to build your own skill from a workflow you already repeat? That is <a href=\"#skills\">the Skills chapter</a>, the next level after Case 1." },
        { t: "p", html: "Each link is that skill's SKILL.md. Save it into the project's <code>skills/</code> folder, one folder per skill, the file always named <code>SKILL.md</code>: <code>skills/ba-structured-notes/SKILL.md</code>. That folder is the one canonical copy. Then tell your agent: <em>\"Install the skills from skills/ for yourself.\"</em> It links them to where its tool looks - <code>.agents/skills/</code> for Codex and Cursor, <code>.claude/skills/</code> for Claude Code - and copies them where a link does not work. You edit a skill in one place, and switching agents is the same one sentence." },
        { t: "cards", items: [
          { tag: "SKILL", h: "ba-structured-notes", b: "Turn raw notes into source-grounded structured notes.", foot: "<a class=\"download-link\" href=\"skills/ba-structured-notes/SKILL.md\" download=\"ba-structured-notes-SKILL.md\">Download SKILL.md</a>" },
          { tag: "SKILL", h: "ba-prd-draft", b: "Create a compact PRD draft from reviewed structured notes.", foot: "<a class=\"download-link\" href=\"skills/ba-prd-draft/SKILL.md\" download=\"ba-prd-draft-SKILL.md\">Download SKILL.md</a>" },
          { tag: "SKILL", h: "ba-user-stories", b: "Create 3-5 MVP user stories from a reviewed PRD draft.", foot: "<a class=\"download-link\" href=\"skills/ba-user-stories/SKILL.md\" download=\"ba-user-stories-SKILL.md\">Download SKILL.md</a>" },
          { tag: "SKILL", h: "ba-source-review-gate", b: "Review PRD drafts and user stories against their sources.", foot: "<a class=\"download-link\" href=\"skills/ba-source-review-gate/SKILL.md\" download=\"ba-source-review-gate-SKILL.md\">Download SKILL.md</a>" }
        ] },
        { t: "cards", items: [
          { tag: "CONTEXT", h: "Minimal context pack", b: "One-page context.md: goal, scope, constraints, stakeholders, state.", foot: "<a class=\"download-link\" href=\"downloads/context-template.md\" download>Download .md</a>" },
          { tag: "FORMATS", h: "formats.md (all artifacts)", b: "Structured Notes, PRD, Use Case, User Story, PlantUML, Mermaid + INVEST review rules.", foot: "<a class=\"download-link\" href=\"downloads/formats.md\" download>Download .md</a>" }
        ] },
        { t: "links", items: [
          { href: "https://t.me/psyreq/126", label: "Toolbox (post 1/5)" },
          { href: "https://t.me/psyreq/129", label: "The context problem (post 2/5)" },
          { href: "https://t.me/psyreq/238", label: "AI toolbox, May 2026" },
          { href: "https://t.me/psyreq/251", label: "Init prompt (post 251)", note: "workspace setup prompt" }
        ] }
      ]
    },
    "real-notes": {
      title: "Add real notes",
      blocks: [
        { t: "lead", html: "Raw notes are source material, not reusable project context yet. Put meeting notes, a transcript, or any raw text you want to work from into notes/; the next chapter turns them into structured notes you can safely use for the PRD." },
        { t: "pipeline", items: [
          "Optional input preparation: voice note / meeting recording / video / PDF",
          "Codex transcription or text extraction",
          "Case 1 starts here: meeting notes / existing transcript / raw text notes",
          "structured notes",
          "decisions, tasks, and knowledge",
          "project context update (context.md, decisions.md)",
          "BA artifact or next action"
        ] },
        { t: "note", h: "Optional input preparation:", html: "Codex can transcribe voice/video and extract text from PDFs. Treat that as a separate step before the route: Case 1 starts when meeting notes, a transcript, or extracted text is ready in notes/." },
        { t: "lab", title: "Guided lab", eyebrow: "Raw input only", intro: "Use the refund demo if you do not have your own notes yet. This chapter only prepares source material; the next chapters show the structured notes, PRD draft, and stories in detail. The demo notes are in Russian with embedded English terms - the same mix that shows up in real product capture.", steps: [
          { label: "Raw input", h: "Start with ugly notes", body: "Support: ~200 refund tickets/week.\nProduct: MVP should cover self-service refund requests.\nFinance: refunds above an unspecified threshold need approval.\nPolicy risk: refund eligibility window exists, but legal must confirm it.", check: "Do not clean this up yet. Put the notes into notes/ as source material, then move to the structured notes chapter.", file: "demo-meeting-notes.md" }
        ] },
        { t: "cards", items: [
          { tag: "DEMO", h: "Context pack", b: "Minimal project context for the fictional self-service refund case.", foot: "<a class=\"download-link\" href=\"downloads/demo-context.md\" download>Download .md</a>" }
        ] }
      ]
    },
    "structured-notes": {
      title: "Create structured notes",
      blocks: [
        { t: "lead", html: "The first source-grounded pass over raw meeting notes or a transcript. Extract facts, decisions, assumptions, contradictions, open questions, risks, scope candidates, and candidate requirements before writing any artifact." },
        { t: "note", h: "Why structured notes first?", html: "Raw meeting notes are not a product artifact. Structured notes create a source-grounded layer: facts stay facts, assumptions stay assumptions, contradictions stay visible, and the PRD draft does not pretend the model understood the meeting better than the source allows." },
        { t: "prompt", title: "Meeting notes → Structured Notes", file: "meeting-notes-to-structured-notes-prompt-en.md", body: NOTES_PROMPT_EN },
        { t: "lab", title: "Guided lab", eyebrow: "Step 1 output", intro: "Now run the first workflow step on the raw refund notes. This excerpt shows the shape of the structured notes before you continue to PRD.", steps: [
          { label: "Step 1", h: "Create structured notes", body: "Facts: ~200 refund tickets/week.\nDecision: self-service refund request is MVP candidate.\nAssumption: eligibility window is required but unconfirmed.\nOpen question: final refund window and approval threshold before build.\nSuggested decisions.md update: refund eligibility policy is unresolved.", check: "BA checkpoint: review contradictions/open questions, update decisions.md, then continue.", file: "demo-structured-notes.md" }
        ] },
        { t: "cards", items: [
          { tag: "STEP 1", h: "Structured notes", b: "Facts, decisions, assumptions, contradictions, questions, risks, and scope candidates.", foot: "<a class=\"download-link\" href=\"downloads/demo-structured-notes.md\" download>Download .md</a>" }
        ] }
      ]
    },
    "prd-draft": {
      title: "Create a PRD draft",
      blocks: [
        { t: "lead", html: "Use the reviewed structured notes to write a compact MVP PRD draft. Keep implementation detail out, keep open questions open, and run the source review gate before moving to user stories." },
        { t: "prompt", title: "Structured Notes → PRD Draft", file: "structured-notes-to-prd-prompt-en.md", body: PRD_PROMPT_EN },
        { t: "lab", title: "Guided lab", eyebrow: "Step 2 output", intro: "After the structured notes are reviewed, use them as source material for the compact PRD draft. This excerpt keeps unresolved policy questions visible.", steps: [
          { label: "Step 2", h: "Create a PRD draft", body: "MVP scope: customer refund request + status tracking.\nOut of scope: partial refunds until policy is confirmed.\nGlobal NFR: customer status text must be clear and auditable.\nOpen question: final refund window.", check: "Source review gate after PRD: find unsupported claims before writing stories.", file: "demo-prd-draft.md" }
        ] },
        { t: "cards", items: [
          { tag: "STEP 2", h: "PRD draft", b: "A compact product slice for the self-service refund MVP.", foot: "<a class=\"download-link\" href=\"downloads/demo-prd-draft.md\" download>Download .md</a>" }
        ] },
        { t: "prompt", title: "AI review gate (source-grounded pass)", file: "source-review-gate-prompt-en.md", body: REVIEW_GATE_EN },
        { t: "note", h: "Run the review gate after the PRD draft:", html: "Find unsupported claims, ambiguous wording, unmarked assumptions, hallucinations, unresolved contradictions, and scope creep before writing user stories. Fix the findings, then proceed." }
      ]
    },
    "user-stories": {
      title: "Create user stories",
      blocks: [
        { t: "lead", html: "Turn the reviewed PRD draft into 3-5 user stories with Given-When-Then acceptance criteria. Reference a global PRD NFR only when it directly affects that story's acceptance criteria. Run the source review gate after the stories." },
        { t: "prompt", title: "PRD Draft → User Stories", file: "prd-to-user-stories-prompt-en.md", body: STORIES_PROMPT_EN },
        { t: "lab", title: "Guided lab", eyebrow: "Step 3 output", intro: "Only write stories after the PRD draft has passed the source review gate. This excerpt shows the expected story shape, not a shortcut from raw notes.", steps: [
          { label: "Step 3", h: "Create user stories", body: "Story: request a refund as a customer.\nAcceptance criteria: Given an eligible order, When I submit a request, Then I receive a reference.\nNFR reference: only if a global PRD constraint directly affects this story.", check: "Source review gate after stories: run it again before the BA final pass.", file: "demo-user-stories.md" }
        ] },
        { t: "cards", items: [
          { tag: "STEP 3", h: "User stories", b: "Four MVP stories with acceptance criteria, optional NFR references where relevant, dependencies, and INVEST self-review.", foot: "<a class=\"download-link\" href=\"downloads/demo-user-stories.md\" download>Download .md</a>" }
        ] },
        { t: "prompt", title: "AI review gate (source-grounded pass)", file: "source-review-gate-prompt-en.md", body: REVIEW_GATE_EN },
        { t: "note", h: "User Stories & INVEST:", html: "The User Story template and the INVEST review checklist (independent, negotiable, valuable, estimable, small, testable - no implementation details, no test cases) live inside formats.md. Reach them via the full workflow chain, not straight from raw notes." },
        { t: "note", h: "Before scoring:", html: "Apply the review findings, then make the BA final pass against the source material. Prefer a fresh chat or a second model for the review, but keep the final decision with the BA." }
      ]
    },
    "check-output": {
      title: "Score Case 1",
      blocks: [
        { t: "lead", html: "A lightweight Early Access scorecard - five checks, run after you turn notes into structured notes, a PRD draft, and user stories. This is not a mature evaluation framework." },
        { t: "scorecard", items: [
          { n: "1", h: "Time before vs now", b: "How long would this normally take, and how long did it take with the workflow?" },
          { n: "2", h: "Correction iterations", b: "How many correction rounds before the artifact was usable?" },
          { n: "3", h: "Review findings", b: "What errors, unsupported assumptions, or missing requirements showed up in review?" },
          { n: "4", h: "Context survival", b: "Could a new chat or a different agent continue from the project files without re-explaining?" },
          { n: "5", h: "Team usability", b: "Can the result be shared with the team without a full rewrite?" }
        ] },
        { t: "prompt", title: "Build your Case 1 baseline", file: "early-access-scorecard.md", body: "You are helping me benchmark Case 1. Interview me one question at a time.\n\nFirst, ask me to recall the most recent task where I turned raw notes or a transcript into a PRD and user stories without the Case 1 route. Ask what the input was, what artifacts I produced, and how long it took from source notes to a result ready for the team.\n\nThen ask separately about correction rounds, tools used, whether I had to re-explain context, and whether the result needed a full rewrite. Collect the same data for this Case 1 run.\n\nDo not invent missing values. If no comparable past task exists, state that comparison is not possible yet and save this run as the first baseline.\n\nOutput a table: metric / previous task / Case 1 / change / confidence. End with missing data and a decision: keep / change / stop." },
        { t: "h", html: "Related measured result - not a Case 1 target" },
        { t: "note", html: "Your Case 1 benchmark is the interview above. The numbers below come from Stepan's broader workflow, including discovery and Use Cases outside Case 1. Use them as context, not as a target for your run." },
        { t: "pipeline", items: [
          "Meeting Notes → Structured Notes (step 1)",
          "Structured Notes → PRD Draft (step 2)",
          "PRD Draft → Source Review Gate → User Stories (step 3)"
        ] },
        { t: "flow", items: [
          { name: "Meeting notes → requirements document", time: "~4h → 1.5h" },
          { name: "Research for features", time: "~3h → 45m" },
          { name: "Requirements document + research → PRD", time: "~4h → 1.5h" },
          { name: "PRD → Use Cases", time: "~2.5h → 1h" },
          { name: "PRD + Use Cases → User Stories", time: "~4h → 1h" }
        ], total: "Five stages from the source post, a broader workflow than this v0.3 slice. Total: ~17.5 hours → ~5.75 hours (~67% saved)" },
        { t: "p", html: "Source: <a href=\"https://t.me/psyreq/197\" target=\"_blank\" rel=\"noreferrer\">post 197 - from kick-off to user stories in a day</a>. Measured on one tuned workflow, not a guarantee. Your numbers will differ depending on domain, context quality, and review depth." },
        { t: "note", h: "Warnings:", html: "The time moves to review, not away. Cognitive load goes <em>up</em> - you are constantly checking the AI, framing prompts, and deciding. And context quality decides output quality: garbage in, garbage out. See <a href=\"https://t.me/psyreq/156\" target=\"_blank\" rel=\"noreferrer\">post 156 on writing good prompts</a>." }
      ]
    },
    "skills": {
      title: "Turn repeated BA work into skills",
      blocks: [
        { t: "lead", html: "When the task repeats and you keep giving the same corrections, stop rebuilding the prompt from memory. Capture the working method as a focused skill that an agent can discover, follow, and test." },
        { t: "note", h: "The practical rule:", html: "Repeated task + repeated corrections = a candidate for a skill. Start from real work, not a generic checklist. Completed examples, review comments, failure cases, source files, and approved outputs carry the expertise." },
        { t: "h", html: "Start with raw work, not a prepared specification" },
        { t: "p", html: "Open Codex, Claude Code, or Cursor and dictate the messy stakeholder context, requirements, examples, and corrections as they are. You do not need to prepare a specification for the skill first. Ask the agent to inspect the real files and examples, separate facts from assumptions, then show a draft and trigger tests before it writes or installs anything." },
        { t: "note", h: "Portability check:", html: "Skill packages can be portable, but host behavior is not identical. Check each host's current documentation for discovery paths, available tools, permissions, dependencies, and hooks." },
        { t: "h", html: "Anatomy of a useful skill" },
        { t: "ul", items: [
          "<strong>Trigger and description</strong> - the user phrases and task boundaries that should activate the skill, plus cases that should not.",
          "<strong>Inputs</strong> - the files, pasted material, paths, or answers the workflow needs.",
          "<strong>Sources of truth</strong> - which inputs outrank assumptions and where the agent must verify mutable facts.",
          "<strong>Workflow</strong> - the smallest ordered procedure that consistently produces the result.",
          "<strong>Output contract or template</strong> - the sections, format, and quality bar of the deliverable.",
          "<strong>Gotchas</strong> - repeated failure modes and corrections the agent is unlikely to infer.",
          "<strong>Approval and stop conditions</strong> - actions that need confirmation and missing inputs that must pause the workflow.",
          "<strong>Validation and test scenarios</strong> - checks for the output, positive trigger cases, and at least one non-trigger case."
        ] },
        { t: "h", html: "Walkthrough: ba-structured-notes" },
        { t: "steps", items: [
          { h: "Dictate the messy process", b: "Tell the agent what arrives, what you do with it, and what keeps going wrong. Example: \"I get raw meeting notes, a transcript, or extracted text. Read context.md, decisions.md, and formats.md first. Keep contradictions and legal or policy questions open. The agent keeps jumping to a PRD and inventing thresholds. I need structured notes first.\"" },
          { h: "Anchor it in real sources", b: "Point to completed structured notes, the source notes behind them, and the corrections you made. The current skill treats source notes and reusable project context as sources of truth, and refuses to fill gaps with invented names, dates, metrics, policy thresholds, or decisions." },
          { h: "Draft one bounded capability", b: "The trigger is raw meeting notes, a transcript, or extracted text before PRD work. Inputs are context.md, decisions.md, formats.md, and the identified source notes. The output contract keeps facts, decisions, assumptions, contradictions, open questions, risks, scope candidates, candidate requirements, and suggested decisions.md updates separate. It does not create a PRD or user stories." },
          { h: "Test both sides of the trigger", b: "Positive: \"Turn the transcript in notes/ into structured notes.\" Positive: \"Here are raw stakeholder notes - preserve contradictions and open questions.\" Non-trigger: \"Create a PRD draft from these reviewed structured notes.\" The last request belongs to ba-prd-draft, not this skill." }
        ] },
        { t: "cards", items: [
          { tag: "EXAMPLE", h: "ba-structured-notes", b: "Inspect the complete working skill from the Skills Pack while you follow the walkthrough. Every element above is in the file, including its validation checks and trigger tests.", foot: "<a class=\"download-link\" href=\"skills/ba-structured-notes/SKILL.md\" download=\"ba-structured-notes-SKILL.md\">Download SKILL.md</a>" }
        ] },
        { t: "h", html: "Give your agent the source material" },
        { t: "p", html: "These sources explain how to ground a skill in real work, keep it focused, disclose detail only when needed, and test the trigger. The third item is an Optional deep dive with Claude-specific details, so treat host-specific limits and paths as examples rather than universal rules." },
        { t: "links", items: [
          { href: "https://agentskills.io/skill-creation/best-practices", label: "Agent Skills - skill creation best practices", note: "main source" },
          { href: "https://claude.com/blog/lessons-from-building-claude-code-how-we-use-skills", label: "Claude - lessons from building Claude Code skills", note: "main source" },
          { href: "https://resources.anthropic.com/hubfs/The-Complete-Guide-to-Building-Skill-for-Claude.pdf", label: "The Complete Guide to Building Skills for Claude", note: "Optional deep dive" }
        ] },
        { t: "note", html: "If your agent cannot open links, attach the files or paste the source text before asking it to design the skill." },
        { t: "prompt", title: "Draft a skill from my real workflow", file: "workflow-to-skill-prompt-en.md", body: SKILL_CREATOR_PROMPT_EN },
        { t: "note", h: "Skill vs Agentic BA:", html: "A skill designs one repeatable capability. Agentic BA starts later, when an agent autonomously chooses and combines skills and sources for a broader goal. That chapter is still to be delivered." }
      ]
    },
    "agentic-ba": {
      title: "Agentic BA",
      blocks: [
        { t: "note", h: "to be delivered.", html: "This chapter is the direction, not a promise. Early Access v0.3 does not teach this as a complete system and makes no claim of mature evaluation capability." },
        { t: "lead", html: "Where the broader Playbook is heading: specifications as executable context, reusable skills, knowledge connectors and MCP, role-based model routing, and Shapiro autonomy levels mapped to BA work." },
        { t: "h", html: "Field note: when a ready-made MCP server does not exist" },
        { t: "p", html: "MCP belongs to the Agentic BA layer because, once a server is configured and authorized, it can connect an agent to external systems instead of only describing a reusable workflow. Codex, Cursor, and Claude Code can help investigate the options and build a custom MCP server when their marketplace or connector catalog has no suitable option. Give the agent the system name, its URL, the access you need, and the boundary - start read-only. Ask it to compare an official connector, a trusted ready-made server, direct API access, and a custom server before it changes anything." },
        { t: "prompt", title: "Ask an agent to find an MCP route", body: "I use [Confluence or Grafana] at [URL]. I want read-only access to this system through MCP.\n\nCheck whether an official connector or trusted ready-made MCP server exists. If not, inspect the available API and propose a custom MCP server. Compare the options, authentication, permissions, data exposed, hosting, and setup effort. Check what my current agent surface and organization policy allow.\n\nShow me the options, recommendation, risks, and approval points first. Do not request secrets in chat, install anything, change configuration, or build the server until I approve." },
        { t: "links", items: [
          { href: "https://learn.chatgpt.com/docs/extend/mcp", label: "Codex - MCP documentation" },
          { href: "https://cursor.com/docs/mcp", label: "Cursor - MCP documentation" },
          { href: "https://code.claude.com/docs/en/mcp", label: "Claude Code - MCP documentation" }
        ] },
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
        { t: "lead", html: "Reference chapter, not a route step. Proof through specific, honest examples - including what failed." },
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
        { t: "lead", html: "Reference chapter, not a route step. A small, source-led list - material I actually used, not a link dump." },
        { t: "links", items: [
          { href: "https://t.me/psyreq/126", label: "AI for BAs - series", note: "context, prompts, workflow (posts 126, 129, 156, 197)" },
          { href: "https://t.me/psyreq/238", label: "AI toolbox, May 2026", note: "plugins, skills, sub-agents, models" },
          { href: "https://t.me/psyreq/251", label: "Init prompt (post 251)" },
          { href: "https://github.com/obra/superpowers", label: "superpowers", note: "the plugin that forces planning + TDD; biggest quality lever" }
        ] },
        { t: "h", html: "Keep in touch" },
        { t: "links", items: [
          { href: "https://t.me/psyreq", label: "Telegram - @psyreq", note: "the field notebook this Playbook draws from" },
          { href: "https://t.me/stepan_builds", label: "Telegram - @stepan_builds", note: "report an issue or broken link" },
          { href: "https://sazanavets.cc/", label: "Portfolio & services" }
        ] },
        { t: "note", h: "Changelog:", html: "Oct 2026 - Early Access v0.3 fixes: the route prompts now work both in an agent inside the project folder and in a browser chat, and say where to save each result; the source review gate runs as its own pass instead of the drafting model checking itself; the init prompt copies the canonical formats.md; one-command installers replace npm. Jul 2026 - Early Access v0.3: added the <a href=\"#skills\">Skills chapter</a>, the next level after Case 1 - how a repeated BA workflow becomes your own agent skill, with a walkthrough of <code>ba-structured-notes</code> and a drafting prompt. Jul 2026 - Early Access v0.2: added the Case 1 Skills Pack and split the guided lab across the route. Jun 2026 - Alpha v0.1: Case 1 as sequential chapters, five-check scorecard, verified downloads." }
      ]
    }
  },
  ru: {
    "start-here": {
      title: "Начни здесь - Кейс 1",
      blocks: [
        { t: "lead", html: "Кейс 1 - первый законченный маршрут без пересказа прошлой серии. За один проход в 60-90 минут ты заводишь свой AI-проект - папку, в которой контекст лежит в файлах. Потом добавляешь реальные заметки со встречи и превращаешь их в документы, которыми команда реально пользуется." },
        { t: "note", h: "Что у тебя будет в конце:", html: "Рабочая папка AI-проекта - <code>AGENTS.md</code>, <code>CLAUDE.md</code>, <code>context.md</code>, <code>decisions.md</code>, <code>formats.md</code>, <code>notes/</code> и <code>artifacts/</code> - которую читает любой чат или агент, так что пересказывать проект каждую сессию больше не нужно. Внутри, из твоих же заметок со встречи: структурированные заметки, PRD draft и 3-5 user stories с критериями приёмки в формате, который разработчик берёт в работу. Плюс скоркарта из пяти проверок, по которой видно, окупилось оно или нет." },
        { t: "note", h: "Для кого это:", html: "По умолчанию для BA и PO - маршрут заканчивается BA-артефактами, потому что это воркфлоу, который я гоняю сам и замерил. Но первая половина - это просто AI-проект: <a href=\"#workspace\">Глава 2</a> собирает папку, которая держит твой контекст, а <a href=\"#real-notes\">Глава 3</a> - это как класть в неё реальный материал. Эта часть одинаковая, неважно, идёшь ты потом писать требования, конспекты или код. Пришёл только за окружением - пройди эти две главы и остановись. Init-промпт в Главе 2 сам спрашивает твою роль и подгоняет под неё папки артефактов и шаблоны, так что править промпт руками не придётся." },
        { t: "h", html: "Что значат все эти слова" },
        { t: "ul", items: [
          "<strong>AI-проект</strong> - обычная папка на компьютере, в ней несколько Markdown-файлов; AI читает их сам, а не выпрашивает пересказ.",
          "<strong>Агент</strong> - Codex, Claude Code или Cursor, открытый на этой папке: он сам читает и пишет её файлы. Браузерный чат тоже подходит, только файлы придётся загружать в начале каждой сессии.",
          "<strong>Контекст</strong> - что за проект, кому он нужен и что уже решено.",
          "<strong>Структурированные заметки</strong> - грязные заметки, разложенные на факты, решения, допущения и открытые вопросы, чтобы дальше ничего не досочинилось.",
          "<strong>PRD</strong> - Product Requirements Document: короткий текст о том, что продукт делает и что в него не входит. <strong>MVP</strong> - самая маленькая версия, которую уже есть смысл выпускать.",
          "<strong>User story</strong> - один маленький кусок продукта со стороны пользователя плюс условия, по которым видно, что он готов.",
          "<strong>Given-When-Then и INVEST</strong> - две конвенции, по которым пишут эти истории. Given-When-Then - формулировка условия: дано такое состояние, когда пользователь делает вот это, тогда происходит вот то. INVEST - список самопроверки: independent, negotiable, valuable, estimable, small, testable. Обе живут в <code>formats.md</code>.",
          "<strong>Review gate</strong> - отдельный проход, где ты просишь AI проверить собственный черновик по источнику и выписать, что он выдумал.",
          "<strong>Agent skill</strong> - сохранённый файл с инструкцией, чтобы не набивать один и тот же промпт заново."
        ] },
        { t: "note", h: "Перед стартом:", html: "Нужны две вещи. <strong>Агент, который открывает папку проекта</strong> - Codex, Claude Code или Cursor, все три есть как десктопные приложения, терминал не нужен. Codex входит в любой план ChatGPT, включая бесплатный; для Claude Code нужен платный план Claude; у Cursor есть бесплатный план Hobby. На бесплатных планах лимиты жёстче. Как выбрать агента и открыть в нём папку - в <a href=\"#workspace\">Главе 2</a>. <strong>Пустая папка под проект</strong> - GitHub опционален, но позволяет переходить между агентами и компьютерами без потери контекста. Gemini in browser и Perplexity in browser - опционально, для второго мнения и ресёрча. Агента нет совсем? Пройди маршрут в браузерном чате: создай папку руками и загружай context.md, decisions.md и formats.md в начале каждой сессии." },

        { t: "note", h: "Совет:", html: "Открой этот плейбук на половину экрана, а своего агента - на вторую, и иди по шагам маршрута." },
        { t: "h", html: "Маршрут Кейса 1" },
        { t: "steps", items: [
          { h: "Собери AI-окружение", b: "Создай папку проекта и заполни короткий файл контекста. Большую часть делает один промпт на вставку. <a href=\"#workspace\">Глава 2.</a>" },
          { h: "Добавь реальные заметки", b: "Положи настоящий транскрипт или заметки встречи в notes/. Грязные - нормально, приглаживать не надо. <a href=\"#real-notes\">Глава 3.</a>" },
          { h: "Сделай структурированные заметки", b: "Разложи эту кашу на факты, решения, допущения, противоречия, открытые вопросы, риски и кандидатов в скоуп. Этот слой дальше не даёт AI сочинять. <a href=\"#structured-notes\">Глава 4.</a>" },
          { h: "Сделай PRD draft", b: "Сделай из структурированных заметок короткое описание MVP, потом прогони review gate и найди, что AI выдумал. <a href=\"#prd-draft\">Глава 5.</a>" },
          { h: "Сделай user stories", b: "Преврати отревьюенный PRD draft в 3-5 user stories с Given-When-Then и самопроверкой по INVEST. <a href=\"#user-stories\">Глава 6.</a>" },
          { h: "Оцени Кейс 1", b: "Прогони пять проверок по результату и реши: оставить воркфлоу, поменять или отказаться. <a href=\"#check-output\">Глава 7.</a>" }
        ] },
        { t: "note", h: "Почему это не слепое доверие AI:", html: "AI с первого раза истину не пишет. Он делает черновик, а потом отдельный проход - review gate - сверяет его с исходными заметками и выписывает неоднозначности, непомеченные допущения, неподтверждённые утверждения, галлюцинации, противоречия и раздувание scope. Ты принимаешь финальное решение по короткому списку, а не вычитываешь всё вслепую." },
        { t: "note", h: "Prompts vs Skills Pack:", html: "Каждый шаг есть в двух вариантах. Prompts: копируешь в любой сильный чат - переносимо и без настройки. Skills: кладёшь в своего агента, и он запускает шаг из файлов проекта без копипасты. Skills Pack упаковывает шаги Кейса 1 в переиспользуемые agent skills. Скиллы для тебя новое? <a href=\"#skills\">Глава Skills</a> объясняет, что это и как собрать свой - это не глава Agentic BA, она пока в работе." },
        { t: "note", h: "Откуда заходишь:", html: "AI в проект ещё не заведён? Начинай с <a href=\"#workspace\">Главы 2</a> - маршрут собирает папку и файлы контекста из пустой директории. Есть проект, который AI уже знает? Пропускай настройку, подкладывай свежие заметки и иди по тому же маршруту до stories. PRD уже написан другим способом? Вставляй его как исходник и сразу иди на review gate и stories - маршрут просто стартует позже. Одна оговорка: у принесённого извне PRD нет следа к первичным заметкам, поэтому гейт проверяет его скорее на консистентность и INVEST, чем на верность источнику." },
        { t: "note", html: "<a href=\"#skills\">Skills</a> - следующий уровень после Кейса 1, а не шаг маршрута. Реальные кейсы и Ресурсы тоже не шаги маршрута; используй их как полевые кейсы, источники и контакты." }
      ]
    },
    "workspace": {
      title: "Собери AI-окружение",
      blocks: [
        { t: "lead", html: "Система нарочно скучная: одна папка на проект, пара Markdown-файлов, которые читает любой агент. Настраиваешь один раз - и следующий чат читает файлы проекта вместо очередного пересказа." },
        { t: "note", h: "После этой главы у тебя есть:", html: "Папка на твоей машине с <code>AGENTS.md</code>, <code>CLAUDE.md</code>, <code>context.md</code>, <code>decisions.md</code>, <code>formats.md</code> и пустыми <code>skills/</code>, <code>notes/</code> и <code>artifacts/</code>. Дальше ты открываешь агента в этой папке, и он уже знает проект." },
        { t: "code", body: TREE_RU },
        { t: "h", html: "Что делает каждый файл" },
        { t: "ul", items: [
          "<strong>AGENTS.md</strong> - единственная точка входа, до 40 строк. Его читают и Codex, и Claude Code, и Cursor. По сути: кто я, правила проекта, теперь читай context.md и formats.md. <strong>CLAUDE.md</strong> - одна строка <code>@AGENTS.md</code>, чтобы Claude Code грузил тот же файл.",
          "<strong>context.md</strong> - сердце всего. Одна-две страницы, без привязки к тулу. Файл, который завтра отдашь любому новому инструменту.",
          "<strong>decisions.md</strong> - однострочный лог, чтобы ты (или AI) могли восстановить, почему сделано именно так.",
          "<strong>formats.md</strong> - шаблоны, которым AI обязан следовать, чтобы не выдумывать формат и не писать user story на три страницы с реализацией внутри."
        ] },
        { t: "h", html: "Выбери агента" },
        { t: "p", html: "Подойдёт любой агент, который открывает папку проекта и читает AGENTS.md. Все три ниже это умеют, и ни одному не нужен терминал. Сменить агента потом ничего не стоит: контекст живёт в файлах, а не в инструменте. Gemini in browser хорош для второго мнения, Perplexity in browser - для быстрого ресёрча." },
        { t: "cards", items: [
          { tag: "CODEX", h: "Codex в десктопном приложении ChatGPT", b: "Поставь ChatGPT, войди, открой папку проекта, переключись на Codex. Входит в любой план ChatGPT, включая бесплатный.", foot: "<a href=\"https://learn.chatgpt.com/docs/app\" target=\"_blank\" rel=\"noreferrer\">Как начать</a>" },
          { tag: "CLAUDE CODE", h: "Claude Code в десктопном приложении Claude", b: "Поставь приложение Claude, открой вкладку Code, выбери папку проекта. Нужен платный план Claude.", foot: "<a href=\"https://code.claude.com/docs/en/desktop-quickstart\" target=\"_blank\" rel=\"noreferrer\">Как начать</a>" },
          { tag: "CURSOR", h: "Cursor", b: "Поставь Cursor, войди, открой папку проекта, работай в панели агента. Для старта есть бесплатный план Hobby.", foot: "<a href=\"https://cursor.com/docs/get-started/quickstart\" target=\"_blank\" rel=\"noreferrer\">Как начать</a>" }
        ] },
        { t: "ol", items: [
          "<strong>Создай пустую папку</strong> под проект, где угодно на компьютере.",
          "<strong>Открой её в агенте</strong> - «открыть папку» или «выбрать проект», в каждом приложении называется по-своему.",
          "<strong>Пусть спрашивает, прежде чем действовать.</strong> Перед правкой файлов или запуском команды агент спросит разрешения: прочитай, что он хочет сделать, и только потом разрешай. Если приложение предлагает режим без вопросов, на первом проекте его не включай.",
          "<strong>Вставь init-промпт ниже и отправь.</strong> В следующий раз открывай ту же папку - контекст лежит в файлах, ничего не потеряется."
        ] },
        { t: "note", h: "Правила, выработанные на практике:", html: "Держи context.md коротким - после двух страниц модель теряет нить, так что выноси детали в отдельные файлы. Не пиши жёсткие пошаговые скрипты в AGENTS.md - короткие принципы работают лучше хореографии. Разделяй рабочее и личное окружение; синхронизация стоит дороже, чем экономит." },
        { t: "h", html: "Init-промпт и набор инструментов" },
        { t: "p", html: "Init-промпт - это одна вставка, которая собирает всю папку: он задаёт четыре вопроса, потом пишет AGENTS.md, однострочный CLAUDE.md, context.md, decisions.md, formats.md и папки artifacts, чтобы ты не делал это руками. Набор инструментов - короткий список того, на чём стоит маршрут: твой агент (Codex, Claude Code или Cursor) для работы, Gemini in browser для второго мнения, Perplexity in browser для быстрого ресёрча. Посты ниже - это источники, а не обязательное чтение." },
        { t: "details", h: "Привык к терминалу?", blocks: [
          { t: "p", html: "Codex и Claude Code работают и как консольные инструменты. Ставятся одной командой - macOS: <code>curl -fsSL https://chatgpt.com/codex/install.sh | sh</code> для Codex, <code>curl -fsSL https://claude.ai/install.sh | bash</code> для Claude Code. Windows, в PowerShell: <code>powershell -ExecutionPolicy ByPass -c \"irm https://chatgpt.com/codex/install.ps1 | iex\"</code> или <code>irm https://claude.ai/install.ps1 | iex</code>. Потом в терминале набери <code>cd</code> и пробел, перетащи папку проекта в окно, нажми Enter и запусти <code>codex</code> или <code>claude</code>. Терминал впервые? Есть официальный <a href=\"https://code.claude.com/docs/en/terminal-guide\" target=\"_blank\" rel=\"noreferrer\">гайд по терминалу</a>, а проще - бери приложения выше." }
        ] },
        { t: "prompt", title: "Init-промпт (стартовый)", file: "init-workspace-prompt.md", body: INIT_PROMPT_RU },
        { t: "h", html: "Skills Pack" },
        { t: "p", html: "Сначала о том, что такое skill: это Markdown-файл, который говорит агенту, когда включаться, что прочитать, по каким шагам идти и как должен выглядеть результат. Вместо копипасты промпта ты один раз кладёшь файл, и агент подхватывает его из проекта. Skills Pack - agent-native версия того же маршрута, четыре шага Кейса 1 уже оформленные как скиллы." },
        { t: "note", h: "Сначала пойми, потом ставь:", html: "Пропустить промпты на первом проходе можно, но не советую. Пройди маршрут на промптах один раз, чтобы понимать, как выглядит хороший результат, и уже потом ставь пак. Хочешь собрать свой скилл из воркфлоу, который сам повторяешь? Это <a href=\"#skills\">глава Skills</a>, следующий уровень после Кейса 1." },
        { t: "p", html: "Каждая ссылка скачивает SKILL.md конкретного скилла. Сохрани его в папку проекта <code>skills/</code>, отдельная папка на каждый скилл, файл всегда называется <code>SKILL.md</code>: <code>skills/ba-structured-notes/SKILL.md</code>. Это единственная каноническая копия. Дальше скажи агенту: <em>«Подключи себе скиллы из skills/».</em> Он сделает ссылки туда, где их ищет его инструмент - <code>.agents/skills/</code> для Codex и Cursor, <code>.claude/skills/</code> для Claude Code, - а где ссылка не работает, скопирует. Правишь скилл в одном месте, а смена агента - та же одна фраза." },
        { t: "cards", items: [
          { tag: "SKILL", h: "ba-structured-notes", b: "Превращает сырые заметки в source-grounded structured notes.", foot: "<a class=\"download-link\" href=\"skills/ba-structured-notes/SKILL.md\" download=\"ba-structured-notes-SKILL.md\">Скачать SKILL.md</a>" },
          { tag: "SKILL", h: "ba-prd-draft", b: "Создаёт компактный PRD draft из отревьюенных structured notes.", foot: "<a class=\"download-link\" href=\"skills/ba-prd-draft/SKILL.md\" download=\"ba-prd-draft-SKILL.md\">Скачать SKILL.md</a>" },
          { tag: "SKILL", h: "ba-user-stories", b: "Создаёт 3-5 MVP user stories из отревьюенного PRD draft.", foot: "<a class=\"download-link\" href=\"skills/ba-user-stories/SKILL.md\" download=\"ba-user-stories-SKILL.md\">Скачать SKILL.md</a>" },
          { tag: "SKILL", h: "ba-source-review-gate", b: "Ревьюит PRD drafts и user stories против источников.", foot: "<a class=\"download-link\" href=\"skills/ba-source-review-gate/SKILL.md\" download=\"ba-source-review-gate-SKILL.md\">Скачать SKILL.md</a>" }
        ] },
        { t: "cards", items: [
          { tag: "CONTEXT", h: "Минимальный контекст", b: "context.md на одну страницу: цель, scope, ограничения, стейкхолдеры, состояние.", foot: "<a class=\"download-link\" href=\"downloads/context-template.md\" download>Скачать .md</a>" },
          { tag: "FORMATS", h: "formats.md (все артефакты)", b: "Структурированные заметки, PRD, Use Case, User Story, PlantUML, Mermaid + правила ревью INVEST.", foot: "<a class=\"download-link\" href=\"downloads/formats.md\" download>Скачать .md</a>" }
        ] },
        { t: "links", items: [
          { href: "https://t.me/psyreq/126", label: "Ящик с инструментами (пост 1/5)" },
          { href: "https://t.me/psyreq/129", label: "Проблема контекста (пост 2/5)" },
          { href: "https://t.me/psyreq/238", label: "Ящик с AI-инструментами, май 2026" },
          { href: "https://t.me/psyreq/251", label: "Init-промпт (пост 251)", note: "стартовый промпт для окружения" }
        ] }
      ]
    },
    "real-notes": {
      title: "Добавь реальные заметки",
      blocks: [
        { t: "lead", html: "Сырые заметки - это исходник, а не переиспользуемый контекст проекта. Клади заметки встречи, транскрипт или любой сырой текст, с которым хочешь работать, в notes/; следующая глава превращает их в структурированные заметки для PRD." },
        { t: "pipeline", items: [
          "Опциональная подготовка входа: voice note / запись встречи / video / PDF",
          "транскрипция или извлечение текста через Codex",
          "Кейс 1 начинается здесь: заметки встречи / готовый транскрипт / сырые текстовые заметки",
          "структурированные заметки",
          "решения, задачи и знания",
          "обновление контекста проекта (context.md, decisions.md)",
          "BA-артефакт или следующее действие"
        ] },
        { t: "note", h: "Опциональная подготовка входа:", html: "Codex умеет транскрибировать voice/video и извлекать текст из PDF. Считай это отдельным шагом перед маршрутом: Кейс 1 начинается, когда заметки встречи, транскрипт или извлечённый текст уже лежат в notes/." },
        { t: "lab", title: "Разбор на демо", eyebrow: "Только сырой вход", intro: "Используй refund demo, если своих заметок пока нет. Эта глава только готовит исходник; structured notes, PRD draft и stories подробно идут в следующих главах. Demo notes идут на русском с вкраплениями рабочего английского - такая смесь часто появляется в реальном product capture.", steps: [
          { label: "Сырой вход", h: "Начни с грязных заметок", body: "Саппорт: ~200 тикетов на возвраты в неделю.\nПродукт: MVP должен покрыть самостоятельный запрос на возврат.\nФинансы: возвраты выше пока не названного порога требуют аппрува.\nРиск по правилам: окно возврата есть, но legal должен подтвердить его.", check: "Пока не приглаживай текст. Положи заметки в notes/ как исходник, затем переходи к главе про structured notes.", file: "demo-meeting-notes.md" }
        ] },
        { t: "cards", items: [
          { tag: "DEMO", h: "Контекст кейса", b: "Минимальный context pack для вымышленного self-service refund кейса.", foot: "<a class=\"download-link\" href=\"downloads/demo-context.md\" download>Скачать .md</a>" }
        ] }
      ]
    },
    "structured-notes": {
      title: "Сделай структурированные заметки",
      blocks: [
        { t: "lead", html: "Первый source-grounded проход по сырым заметкам или транскрипту. Вытащи факты, решения, допущения, противоречия, открытые вопросы, риски, кандидатов в scope и кандидатов в требования - перед тем как писать любой артефакт." },
        { t: "note", h: "Почему сначала структурированные заметки?", html: "Сырые заметки встречи - не продуктовый артефакт. Структурированные заметки создают слой с опорой на источник: факты остаются фактами, допущения остаются допущениями, противоречия видны, а PRD draft не делает вид, что модель поняла встречу лучше, чем позволяет источник." },
        { t: "prompt", title: "Заметки встречи → Структурированные заметки", file: "meeting-notes-to-structured-notes-prompt-ru.md", body: NOTES_PROMPT_RU },
        { t: "lab", title: "Разбор на демо", eyebrow: "Выход шага 1", intro: "Теперь запусти первый шаг воркфлоу на сырых refund notes. Этот кусок показывает форму structured notes до перехода к PRD.", steps: [
          { label: "Шаг 1", h: "Сделай структурированные заметки", body: "Факт: ~200 refund tickets/week.\nРешение: self-service refund request - кандидат в MVP.\nДопущение: eligibility window нужен, но не подтверждён.\nОткрытый вопрос: финальное refund window и approval threshold до разработки.\nSuggested decisions.md update: refund eligibility policy is unresolved.", check: "Чекпоинт BA: проверь противоречия и открытые вопросы, обнови decisions.md, потом продолжай.", file: "demo-structured-notes.md" }
        ] },
        { t: "cards", items: [
          { tag: "ШАГ 1", h: "Структурированные заметки", b: "Факты, решения, допущения, противоречия, вопросы, риски и кандидаты в scope.", foot: "<a class=\"download-link\" href=\"downloads/demo-structured-notes.md\" download>Скачать .md</a>" }
        ] }
      ]
    },
    "prd-draft": {
      title: "Сделай PRD draft",
      blocks: [
        { t: "lead", html: "Используй отревьюенные структурированные заметки для компактного PRD draft. Без деталей реализации, без закрытия открытых вопросов догадками - и запусти source review gate перед переходом к user stories." },
        { t: "prompt", title: "Structured Notes → PRD draft", file: "structured-notes-to-prd-prompt-ru.md", body: PRD_PROMPT_RU },
        { t: "lab", title: "Разбор на демо", eyebrow: "Выход шага 2", intro: "После ревью structured notes используй их как источник для компактного PRD draft. Этот кусок оставляет нерешённые policy-вопросы видимыми.", steps: [
          { label: "Шаг 2", h: "Сделай PRD draft", body: "MVP scope: customer refund request + status tracking.\nOut of scope: partial refunds until policy is confirmed.\nGlobal NFR: customer status text must be clear and auditable.\nOpen question: final refund window.", check: "Source review gate после PRD: найди неподтверждённые утверждения до stories.", file: "demo-prd-draft.md" }
        ] },
        { t: "cards", items: [
          { tag: "ШАГ 2", h: "PRD draft", b: "Компактный продуктовый срез для MVP self-service refund.", foot: "<a class=\"download-link\" href=\"downloads/demo-prd-draft.md\" download>Скачать .md</a>" }
        ] },
        { t: "prompt", title: "AI-ревью (source-grounded pass)", file: "source-review-gate-prompt-ru.md", body: REVIEW_GATE_RU },
        { t: "note", h: "Запусти ревью-гейт после PRD draft:", html: "Найди неподтверждённые утверждения, неоднозначности, непомеченные допущения, галлюцинации, неразрешённые противоречия и раздувание scope до написания user stories. Исправь находки, потом продолжай." }
      ]
    },
    "user-stories": {
      title: "Сделай user stories",
      blocks: [
        { t: "lead", html: "Преврати отревьюенный PRD draft в 3-5 user stories с Given-When-Then acceptance criteria. Ссылайся на глобальное NFR только если оно напрямую влияет на acceptance criteria этой story. Запусти source review gate после stories." },
        { t: "prompt", title: "PRD draft → User Stories", file: "prd-to-user-stories-prompt-ru.md", body: STORIES_PROMPT_RU },
        { t: "lab", title: "Разбор на демо", eyebrow: "Выход шага 3", intro: "Пиши stories только после source review gate для PRD draft. Этот кусок показывает ожидаемую форму story, а не короткий путь из сырых заметок.", steps: [
          { label: "Шаг 3", h: "Сделай user stories", body: "Story: request a refund as a customer.\nAcceptance criteria: Given an eligible order, When I submit a request, Then I receive a reference.\nNFR reference: только если global PRD constraint напрямую влияет на эту story.", check: "Source review gate после stories: запусти его ещё раз перед финальным проходом BA.", file: "demo-user-stories.md" }
        ] },
        { t: "cards", items: [
          { tag: "ШАГ 3", h: "User stories", b: "Четыре MVP stories с acceptance criteria, опциональными NFR-ссылками где напрямую релевантны, зависимостями и INVEST self-review.", foot: "<a class=\"download-link\" href=\"downloads/demo-user-stories.md\" download>Скачать .md</a>" }
        ] },
        { t: "prompt", title: "AI-ревью (source-grounded pass)", file: "source-review-gate-prompt-ru.md", body: REVIEW_GATE_RU },
        { t: "note", h: "User Stories и INVEST:", html: "Шаблон User Story и чек-лист ревью INVEST (independent, negotiable, valuable, estimable, small, testable - без деталей реализации, без тест-кейсов) лежат внутри formats.md. К ним идут по полной цепочке воркфлоу, а не сразу из сырых заметок." },
        { t: "note", h: "Перед оценкой:", html: "Примени находки ревью, затем сделай финальный проход BA по исходным материалам. Для ревью лучше взять свежий чат или вторую модель, но финальное решение остаётся за BA." }
      ]
    },
    "check-output": {
      title: "Оцени Кейс 1",
      blocks: [
        { t: "lead", html: "Лёгкая скоркарта раннего доступа - пять проверок после того, как превратил заметки в structured notes, PRD draft и user stories. Это не зрелый фреймворк оценки." },
        { t: "scorecard", items: [
          { n: "1", h: "Время до и сейчас", b: "Сколько обычно занимает задача и сколько заняла с воркфлоу?" },
          { n: "2", h: "Итерации правок", b: "Сколько раундов правок до того, как артефакт стал пригодным?" },
          { n: "3", h: "Находки на ревью", b: "Какие ошибки, необоснованные допущения или пропущенные требования всплыли на ревью?" },
          { n: "4", h: "Выживание контекста", b: "Сможет ли новый чат или другой агент продолжить с файлов проекта без повторных объяснений?" },
          { n: "5", h: "Пригодность для команды", b: "Можно ли отдать результат команде без полной переделки?" }
        ] },
        { t: "prompt", title: "Собери свой baseline Кейса 1", file: "early-access-scorecard-ru.md", body: "Ты помогаешь мне собрать benchmark Кейса 1. Задавай мне по одному вопросу.\n\nСначала попроси вспомнить последнюю задачу, где я превращал сырые заметки или транскрипт в PRD и user stories без маршрута Кейса 1. Спроси, что было на входе, какие артефакты я сделал и сколько времени занял путь от исходных заметок до результата, готового для команды.\n\nЗатем отдельно спроси про количество раундов правок, использованные инструменты, приходилось ли заново объяснять контекст и потребовалась ли полная переделка результата. Собери те же данные для текущего прохождения Кейса 1.\n\nНе выдумывай отсутствующие значения. Если сопоставимого прошлого кейса нет, скажи, что сравнение пока невозможно, и сохрани это прохождение как первый baseline.\n\nВыведи таблицу: метрика / прошлый кейс / Кейс 1 / изменение / уверенность. В конце перечисли недостающие данные и дай решение: оставить / изменить / отказаться." },
        { t: "h", html: "Связанный измеренный результат - не цель для Кейса 1" },
        { t: "note", html: "Benchmark Кейса 1 - это интервью выше. Цифры ниже получены в более широком воркфлоу Степана, включая discovery и Use Cases за пределами Кейса 1. Это контекст, а не целевой показатель для твоего прохождения." },
        { t: "pipeline", items: [
          "Заметки встречи → Structured Notes (step 1)",
          "Structured Notes → PRD Draft (step 2)",
          "PRD Draft → Source Review Gate → User Stories (step 3)"
        ] },
        { t: "flow", items: [
          { name: "Заметки встречи → документ требований", time: "~4ч → 1.5ч" },
          { name: "Research для фич", time: "~3ч → 45м" },
          { name: "Документ требований + research → PRD", time: "~4ч → 1.5ч" },
          { name: "PRD → Use Cases", time: "~2.5ч → 1ч" },
          { name: "PRD + Use Cases → User Stories", time: "~4ч → 1ч" }
        ], total: "Пять этапов из исходного поста - это шире, чем срез v0.3. Итого: ~17.5 часов → ~5.75 часов (экономия ~67%)" },
        { t: "p", html: "Источник: <a href=\"https://t.me/psyreq/197\" target=\"_blank\" rel=\"noreferrer\">пост 197 - от kick-off до user stories за день</a>. Измеренный результат на одном настроенном воркфлоу, не гарантия. Твои цифры будут отличаться в зависимости от домена, качества контекста и глубины ревью." },
        { t: "note", h: "Предупреждения:", html: "Время уходит в ревью, а не исчезает. Когнитивная нагрузка <em>растёт</em> - ты постоянно проверяешь за AI, формулируешь промпты и принимаешь решения. И качество контекста решает качество результата: garbage in, garbage out. См. <a href=\"https://t.me/psyreq/156\" target=\"_blank\" rel=\"noreferrer\">пост 156 про хорошие промпты</a>." }
      ]
    },
    "skills": {
      title: "Преврати повторяющуюся BA-работу в skills",
      blocks: [
        { t: "lead", html: "Если задача повторяется и ты снова даёшь одни и те же коррекции, хватит каждый раз восстанавливать промпт по памяти. Закрепи рабочий способ в сфокусированном skill, который агент сможет распознать, выполнить и проверить." },
        { t: "note", h: "Практическое правило:", html: "Повторяется задача + повторяются коррекции = кандидат в skill. Начинай не с универсального чек-листа, а с реальной работы. Законченные примеры, комментарии с ревью, провалы, исходные файлы и одобренные результаты и есть экспертиза." },
        { t: "h", html: "Начинай с сырой работы, а не с готовой спецификации" },
        { t: "p", html: "Открой Codex, Claude Code или Cursor и надиктуй сырой stakeholder context, требования, примеры и коррекции как есть. Заранее писать спецификацию для skill не нужно. Попроси агента изучить реальные файлы и примеры, отделить факты от допущений, затем показать черновик и trigger-тесты до записи или установки файлов." },
        { t: "note", h: "Проверка переносимости:", html: "Skill можно переносить между хостами, но поведение хостов не одинаковое. Сверяйся с актуальной документацией каждого инструмента: где он ищет skills, какие даёт инструменты и права, как работает с зависимостями и hooks." },
        { t: "h", html: "Анатомия полезного skill" },
        { t: "ul", items: [
          "<strong>Триггер и description</strong> - пользовательские формулировки и границы задачи, при которых skill должен сработать, плюс случаи, когда не должен.",
          "<strong>Входы</strong> - файлы, вставленный материал, пути или ответы, без которых воркфлоу не стартует.",
          "<strong>Источники правды</strong> - что важнее допущений и где агент обязан перепроверять изменяемые факты.",
          "<strong>Workflow</strong> - минимальная последовательность действий, которая стабильно приводит к результату.",
          "<strong>Выходной контракт или шаблон</strong> - разделы, формат и планка качества результата.",
          "<strong>Грабли</strong> - повторяющиеся ошибки и коррекции, которые агент сам не угадает.",
          "<strong>Подтверждения и условия остановки</strong> - действия, где нужно согласие, и недостающие входы, при которых надо остановиться.",
          "<strong>Валидация и тестовые сценарии</strong> - проверки выхода, позитивные trigger-кейсы и минимум один non-trigger case."
        ] },
        { t: "h", html: "Walkthrough: ba-structured-notes" },
        { t: "steps", items: [
          { h: "Надиктуй грязный процесс", b: "Расскажи агенту, что приходит на вход, что ты с этим делаешь и где он постоянно ошибается. Например: \"Я получаю сырые заметки, транскрипт или извлечённый текст. Сначала читай context.md, decisions.md и formats.md. Не закрывай противоречия и legal/policy вопросы догадками. Агент постоянно перескакивает к PRD и выдумывает thresholds. Сначала мне нужны structured notes.\"" },
          { h: "Привяжи процесс к реальным источникам", b: "Покажи готовые structured notes, исходные заметки и свои коррекции. Текущий skill считает источниками правды исходные заметки и переиспользуемый контекст проекта, а пробелы не заполняет выдуманными именами, датами, метриками, policy thresholds или решениями." },
          { h: "Спроектируй одну ограниченную способность", b: "Триггер - сырые заметки, транскрипт или извлечённый текст до работы над PRD. Входы - context.md, decisions.md, formats.md и указанные исходные заметки. В выходе отдельно остаются факты, решения, допущения, противоречия, открытые вопросы, риски, кандидаты в scope, кандидаты в требования и предложения для decisions.md. Skill не создаёт PRD или user stories." },
          { h: "Проверь обе стороны триггера", b: "Позитивный кейс: \"Преврати транскрипт из notes/ в structured notes\". Ещё один: \"Вот сырые stakeholder notes - сохрани противоречия и открытые вопросы\". Non-trigger: \"Собери PRD draft из этих отревьюенных structured notes\". Последняя задача относится к ba-prd-draft, а не к этому skill." }
        ] },
        { t: "cards", items: [
          { tag: "ПРИМЕР", h: "ba-structured-notes", b: "Открой полный рабочий skill из Skills Pack и сверяйся с ним по ходу walkthrough. Все элементы выше есть в файле, включая проверки валидации и trigger-тесты.", foot: "<a class=\"download-link\" href=\"skills/ba-structured-notes/SKILL.md\" download=\"ba-structured-notes-SKILL.md\">Скачать SKILL.md</a>" }
        ] },
        { t: "h", html: "Дай агенту исходные материалы" },
        { t: "p", html: "Эти источники объясняют, как собирать skill из реальной работы, держать его сфокусированным, подгружать детали только когда они нужны и тестировать триггер. Третий материал - опциональное погружение с деталями для Claude, поэтому конкретные лимиты и пути считай примерами одного хоста, а не универсальными правилами." },
        { t: "links", items: [
          { href: "https://agentskills.io/skill-creation/best-practices", label: "Agent Skills - лучшие практики создания skills", note: "основной источник" },
          { href: "https://claude.com/blog/lessons-from-building-claude-code-how-we-use-skills", label: "Claude - чему научились на skills для Claude Code", note: "основной источник" },
          { href: "https://resources.anthropic.com/hubfs/The-Complete-Guide-to-Building-Skill-for-Claude.pdf", label: "The Complete Guide to Building Skills for Claude", note: "опциональное погружение" }
        ] },
        { t: "note", html: "Если агент не умеет открывать ссылки, приложи файлы или вставь текст источников до проектирования skill." },
        { t: "prompt", title: "Собери черновик skill из моего реального процесса", file: "workflow-to-skill-prompt-ru.md", body: SKILL_CREATOR_PROMPT_RU },
        { t: "note", h: "Skill и Agentic BA:", html: "Skill проектирует одну повторяемую способность. Agentic BA начинается позже, когда агент автономно выбирает и комбинирует skills и источники ради более широкой цели. Эта глава пока в работе." }
      ]
    },
    "agentic-ba": {
      title: "Agentic BA",
      blocks: [
        { t: "note", h: "В работе.", html: "Эта глава - направление, а не обещание. Ранний доступ v0.3 не учит этому как готовой системе и не обещает, что умеет это оценивать." },
        { t: "lead", html: "Куда движется большой Playbook: спецификации как исполняемый контекст, переиспользуемые скиллы, коннекторы знаний и MCP, ролевая маршрутизация моделей и уровни автономности Шапиро в приложении к работе BA." },
        { t: "h", html: "Полевая заметка: когда готового MCP server нет" },
        { t: "p", html: "MCP относится к слою Agentic BA, потому что после настройки сервера и авторизации может подключить агента к внешним системам, а не просто описать повторяемый workflow. Codex, Cursor и Claude Code могут помочь найти вариант и собрать custom MCP server, если в marketplace или каталоге коннекторов нет подходящего решения. Дай агенту название системы, URL, нужный доступ и границу - начинай с read-only. Попроси сравнить официальный коннектор, проверенный готовый server, прямую работу через API и custom server до любых изменений." },
        { t: "prompt", title: "Попроси агента найти путь через MCP", body: "Я использую [Confluence или Grafana] по адресу [URL]. Хочу дать агенту read-only доступ к этой системе через MCP.\n\nПроверь, есть ли официальный коннектор или проверенный готовый MCP server. Если нет, изучи доступный API и предложи custom MCP server. Сравни варианты, авторизацию, права, доступные данные, хостинг и сложность настройки. Проверь ограничения моей текущей агентной системы и политики организации.\n\nСначала покажи варианты, рекомендацию, риски и точки подтверждения. Не проси секреты в чате, ничего не устанавливай, не меняй конфиг и не собирай server без моего подтверждения." },
        { t: "links", items: [
          { href: "https://learn.chatgpt.com/docs/extend/mcp", label: "Codex - документация по MCP" },
          { href: "https://cursor.com/docs/mcp", label: "Cursor - документация по MCP" },
          { href: "https://code.claude.com/docs/en/mcp", label: "Claude Code - документация по MCP" }
        ] },
        { t: "h", html: "Полевая заметка: консультация модели с моделью" },
        { t: "p", html: "Один конкретный паттерн уже применим. Главный агент может открыть или вызвать вторую модель для независимого мнения. Бесплатный, уже доступный инструмент вроде Gemini in browser становится злым продуктовым критиком по обещанию, активации, scope и точкам отвала." },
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
        { t: "lead", html: "Справочная глава, не шаг маршрута. Доказательство через конкретные честные примеры - включая то, что не получилось." },
        { t: "cards", items: [
          { tag: "КОНТЕКСТ", h: "Контекст - это инфраструктура", b: "Построено: сырой голос/встречи/PDF переработаны в устойчивый контекст и действия. Сработало: новый тул подхватывает проект за две минуты. Чего нет: загрузку голоса и видео пока нельзя проверить независимо.", foot: "<a class=\"download-link\" href=\"https://t.me/psyreq/129\" target=\"_blank\" rel=\"noreferrer\">Проблема контекста</a>" },
          { tag: "KESHA", h: "Агентам нужны evaluation gates", b: "Построено: автономный контент-пайплайн для канала. Сработало: пишет моим голосом из тех же файлов. Провалилось: устаревшие эксперименты, слабый eval-тулинг, незалогированная стоимость.", foot: "<a class=\"download-link\" href=\"https://t.me/psyreq/200\" target=\"_blank\" rel=\"noreferrer\">Знакомьтесь, Кеша</a>" },
          { tag: "CV HERO", h: "Дистрибуция - тоже требование", b: "Построено: CV → RPG-персонаж, выкатили в прод. Провалилось: сломанный виральный цикл, ранний email-гейт, нет аналитики. Изменено: измерять весь путь, а не только фичу.", foot: "<a class=\"download-link\" href=\"https://t.me/psyreq/195\" target=\"_blank\" rel=\"noreferrer\">CV Hero</a>" },
          { tag: "AI COACH", h: "Контекст делает обычный тул персональным", b: "Построено: тренер из файла-профиля плюс данные восстановления - сначала Space в Perplexity, потом кастомный GPT (Alice) с памятью в Notion. Сработало: подстраивает нагрузку под сон и восстановление, бережёт ноги перед футболом; примерно +4кг и +10-20кг в рабочих подходах за полгода. Честное ограничение: один пользователь, оценка - моё ощущение, а не настоящий eval.", foot: "<a class=\"download-link\" href=\"https://t.me/psyreq/204\" target=\"_blank\" rel=\"noreferrer\">Тренировки с AI</a>" },
          { tag: "ЭТОТ PLAYBOOK", h: "Собран несколькими моделями", b: "Codex реализовывал; Claude Opus ревьюил продукт и контент; Gemini был скептичным продуктовым критиком. Gemini оспорил выбор первого артефакта и места, где новичок застревает, до продолжения реализации." }
        ] }
      ]
    },
    "resources": {
      title: "Ресурсы и контакты",
      blocks: [
        { t: "lead", html: "Справочная глава, не шаг маршрута. Маленький список по источникам - материал, который я реально использовал, а не свалка ссылок." },
        { t: "links", items: [
          { href: "https://t.me/psyreq/126", label: "AI для бизнес-аналитиков - серия", note: "контекст, промпты, воркфлоу (посты 126, 129, 156, 197)" },
          { href: "https://t.me/psyreq/238", label: "Ящик с AI-инструментами, май 2026", note: "плагины, скиллы, саб-агенты, модели" },
          { href: "https://t.me/psyreq/251", label: "Init-промпт (пост 251)" },
          { href: "https://github.com/obra/superpowers", label: "superpowers", note: "плагин, который форсит планирование + TDD; главный рычаг качества" }
        ] },
        { t: "h", html: "Остаёмся на связи" },
        { t: "links", items: [
          { href: "https://t.me/psyreq", label: "Telegram - @psyreq", note: "полевой блокнот, из которого вырос этот Playbook" },
          { href: "https://t.me/stepan_builds", label: "Telegram - @stepan_builds", note: "сообщить о проблеме или битой ссылке" },
          { href: "https://sazanavets.cc/", label: "Портфолио и услуги" }
        ] },
        { t: "note", h: "Changelog:", html: "Октябрь 2026 - правки Раннего доступа v0.3: промпты маршрута работают и в агенте внутри папки проекта, и в браузерном чате, и говорят, куда сохранять результат; source review gate идёт отдельным проходом, а не самопроверкой той же модели; init-промпт копирует канонический formats.md; вместо npm - установка одной командой. Июль 2026 - Ранний доступ v0.3: добавлена <a href=\"#skills\">глава Skills</a>, следующий уровень после Кейса 1 - как повторяющийся BA-воркфлоу становится твоим agent skill, с разбором <code>ba-structured-notes</code> и промптом для черновика. Июль 2026 - Ранний доступ v0.2: добавлен Skills Pack для Кейса 1, guided lab разнесена по маршруту. Июнь 2026 - Альфа v0.1: Кейс 1 как последовательные главы, скоркарта из пяти проверок, проверенные загрузки." }
      ]
    }
  }
};

const ORDER = Object.keys(STATUS);
const CASE_ROUTE = ORDER.slice(0, ORDER.indexOf("skills"));
const NEXT_LEVEL_CHAPTERS = ["skills", "agentic-ba"];
// Skills can be marked done, but stays out of the seven-chapter Case 1 progress.
const COMPLETABLE = [...CASE_ROUTE, "skills"];
const REFERENCE_CHAPTERS = ["real-cases", "resources"];
const LEGACY_CHAPTER_IDS = {
  "feed-real-work": "real-notes",
  "ba-workflows": "structured-notes",
  "intermediate-notes": "structured-notes",
  "templates": "workspace"
};
const normalizeChapterId = (id) => LEGACY_CHAPTER_IDS[id] || id;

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
    case "details": return `<details class="note details-block"><summary><strong>${b.h}</strong></summary>${b.blocks.map(x => renderBlock(x, t)).join("")}</details>`;
    default: return "";
  }
};

/* ---------- State ---------- */

// With site data blocked every localStorage access throws and the Playbook would
// not render at all. Fall back to an in-memory store for this visit.
(() => {
  try { window.localStorage.getItem(KEY_LANG); return; } catch (_) { /* blocked */ }
  const mem = new Map();
  try {
    Object.defineProperty(window, "localStorage", {
      configurable: true,
      value: {
        getItem: (k) => (mem.has(k) ? mem.get(k) : null),
        setItem: (k, v) => { mem.set(k, String(v)); },
        removeItem: (k) => { mem.delete(k); },
      },
    });
  } catch (_) { /* leave it; nothing better to do */ }
})();

const urlLang = new URLSearchParams(location.search).get("lang");
let lang = (urlLang === "en" || urlLang === "ru") ? urlLang : (localStorage.getItem(KEY_LANG) || "ru");
let current = normalizeChapterId(localStorage.getItem(KEY_CURRENT));
if (!ORDER.includes(current)) current = ORDER[0];
let completed = [];
let emailSource = "sidebar";
try {
  const stored = JSON.parse(localStorage.getItem(KEY_COMPLETED) || "[]");
  if (Array.isArray(stored)) completed = [...new Set(stored.map(normalizeChapterId))].filter(id => COMPLETABLE.includes(id));
} catch (_) { completed = []; }
localStorage.setItem(KEY_CURRENT, current);
localStorage.setItem(KEY_COMPLETED, JSON.stringify(completed));

const $ = (sel) => document.querySelector(sel);
const t = () => UI[lang];

// PostHog analytics - no-op outside production; never throws.
const track = (name, data) => { try { if (window.posthog) window.posthog.capture(name, data); } catch (_) {} };
const trackLanding = () => {
  try {
    const params = new URLSearchParams(location.search);
    const landingData = { path: location.pathname, chapter: current, lang };
    ["utm_source", "utm_medium", "utm_campaign"].forEach(key => {
      const value = params.get(key);
      if (value) landingData[key] = value;
    });
    track("landing", landingData);
  } catch (_) {}
};

/* ---------- Rendering ---------- */

const renderNav = () => {
  const ui = t();
  const statusBadge = (status) => status !== "available"
    ? `<span class="status-badge" data-status="${status}">${ui.status[status]}</span>`
    : "";
  const renderChapterLink = (id, { index = null, showIndex = true } = {}) => {
    const done = COMPLETABLE.includes(id) && completed.includes(id);
    // Next-level chapters carry no number, but a completed one still gets the tick in that slot.
    const hasMarker = showIndex || done;
    const indexMarkup = hasMarker
      ? `<span class="chapter-index">${done ? "✓" : String(index).padStart(2, "0")}</span>`
      : "";
    return `<button class="chapter-link${hasMarker ? "" : " chapter-link-no-index"}${id === current ? " is-current" : ""}${done ? " is-done" : ""}" type="button" data-goto="${id}" aria-current="${id === current ? "true" : "false"}">
        ${indexMarkup}
        <span class="chapter-text"><span class="chapter-title">${chapters[lang][id].title}</span>${statusBadge(STATUS[id])}</span>
      </button>`;
  };
  const renderNavGroup = (label, links) => `<div class="chapter-group" role="group" aria-label="${label}">
      <p class="chapter-group-label">${label}</p>${links}
    </div>`;
  const homeLink = `<button class="chapter-link home-link" type="button" data-home>
      <span class="chapter-index">00</span>
      <span class="chapter-text"><span class="chapter-title">${ui.home}</span></span>
    </button>`;
  const caseLinks = CASE_ROUTE.map((id, i) => renderChapterLink(id, { index: i + 1 })).join("");
  const nextLevelLinks = NEXT_LEVEL_CHAPTERS.map(id => renderChapterLink(id, { showIndex: false })).join("");
  const referenceLinks = REFERENCE_CHAPTERS.map(id => renderChapterLink(id, { showIndex: false })).join("");
  const groupedLinks = renderNavGroup(ui.navCase, caseLinks)
    + renderNavGroup(ui.navNextLevel, nextLevelLinks)
    + renderNavGroup(ui.navReferences, referenceLinks);
  $("#chapter-nav").innerHTML = homeLink + groupedLinks;
  $("#cover-chapter-nav").innerHTML = groupedLinks;
};

const renderProgress = () => {
  const total = CASE_ROUTE.length;
  const done = CASE_ROUTE.filter(id => completed.includes(id)).length;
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
  const routeDone = CASE_ROUTE.every(id => completed.includes(id));
  const completedScore = routeDone && current === CASE_ROUTE[CASE_ROUTE.length - 1];
  const milestone = completedScore
    ? `<aside class="milestone"><strong>${ui.routeDone.title}</strong><p>${ui.routeDone.body}</p><div class="milestone-actions"><button class="button button-primary" type="button" data-goto="skills">${ui.routeDone.nextChapter}</button><button class="button button-ghost" type="button" data-subscribe>${ui.routeDone.subscribe}</button><button class="button button-ghost" type="button" data-share>${ui.routeDone.share}</button></div><p class="milestone-invite">${ui.routeDone.invite}</p></aside>`
    : "";
  $("#reader-body").innerHTML =
    milestone +
    `<header class="reader-head">${statusBadge}<h1>${ch.title}</h1></header>` +
    ch.blocks.map(b => renderBlock(b, ui)).join("");
  $("#mobile-title").textContent = ch.title;

  const idx = ORDER.indexOf(current);
  const prevBtn = $("#prev-step");
  const nextBtn = $("#next-step");
  const doneBtn = $("#mark-done");
  prevBtn.hidden = idx === 0;
  prevBtn.textContent = ui.prev;
  // Skills is markable but outside the route, so it gets its own primary action
  // and demotes the link into the still undelivered Agentic BA chapter.
  doneBtn.hidden = current !== "skills" || completed.includes("skills");
  doneBtn.textContent = ui.nextLast;
  nextBtn.hidden = completedScore || current === REFERENCE_CHAPTERS[REFERENCE_CHAPTERS.length - 1];
  nextBtn.classList.toggle("button-primary", current !== "skills");
  nextBtn.classList.toggle("button-ghost", current === "skills");
  nextBtn.textContent = status !== "available"
    ? ui.nextReference
    : current === "skills"
      ? ui.nextLevel
    : current === REFERENCE_CHAPTERS[0]
      ? ui.nextResource
      : current === CASE_ROUTE[CASE_ROUTE.length - 1]
      ? ui.nextLast
      : ui.next;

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
  if (!COMPLETABLE.includes(id)) return;
  if (!completed.includes(id)) {
    completed.push(id);
    localStorage.setItem(KEY_COMPLETED, JSON.stringify(completed));
    if (CASE_ROUTE.every(routeId => completed.includes(routeId))) track("route-complete");
  }
};

const refreshStartLabel = () => {
  const ui = t();
  const started = completed.length > 0 || current !== CASE_ROUTE[0];
  $("#start-playbook").textContent = started ? ui.coverResume : ui.coverStart;
  $("#reset-progress").hidden = !started;
};

const resetProgress = () => {
  if (!window.confirm(t().resetConfirm)) return;
  completed = [];
  current = CASE_ROUTE[0];
  localStorage.removeItem(KEY_CURRENT);
  localStorage.removeItem(KEY_COMPLETED);
  history.replaceState(null, "", location.pathname + location.search);
  refreshStartLabel();
};

// Email capture texts that data-i18n cannot cover: placeholder + last status message.
const syncEmailCapture = () => {
  const ui = t();
  $("#email-capture-input").placeholder = ui.emailPlaceholder;
  const status = $("#email-capture-status");
  if (status.dataset.key) status.textContent = ui[status.dataset.key];
};

const setLanguage = (next) => {
  lang = UI[next] ? next : "ru";
  localStorage.setItem(KEY_LANG, lang);
  document.documentElement.lang = lang;
  const ui = t();
  document.title = `${ui.coverTitle} - Stepan Sazanavets`;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const val = ui[el.dataset.i18n];
    if (typeof val === "string") el.textContent = val;
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => {
    const val = ui[el.dataset.i18nAria];
    if (typeof val === "string") el.setAttribute("aria-label", val);
  });
  document.querySelectorAll("[data-lang]").forEach(btn => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
  });
  refreshStartLabel();
  syncEmailCapture();
  if (!$("#app-shell").hidden) renderChapter();
  else if (!$("#cover-chapter-picker").hidden) renderNav();
};

/* ---------- Cover <-> app + mobile menu ---------- */

const openCoverPicker = () => {
  renderNav();
  $("#cover-picker-scrim").hidden = false;
  $("#cover-chapter-picker").hidden = false;
  $("#cover-chapters").setAttribute("aria-expanded", "true");
  $("#cover-picker-close").focus();
};

const closeCoverPicker = (restoreFocus = true) => {
  $("#cover-picker-scrim").hidden = true;
  $("#cover-chapter-picker").hidden = true;
  $("#cover-chapters").setAttribute("aria-expanded", "false");
  if (restoreFocus) $("#cover-chapters").focus();
};

const enterChapterFromCover = (id) => {
  if (!ORDER.includes(id)) return;
  current = id;
  localStorage.setItem(KEY_CURRENT, current);
  closeCoverPicker(false);
  enterApp();
  track("chapter", { chapter: id, lang });
};

const enterApp = () => {
  $("#cover").hidden = true;
  $("#app-shell").hidden = false;
  if (location.hash.slice(1) !== current) location.hash = current;
  renderChapter();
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
  btn.addEventListener("click", () => {
    if (btn.dataset.lang !== lang) track("language-toggle", { to: btn.dataset.lang, from: lang });
    setLanguage(btn.dataset.lang);
  });
});

// Outbound clicks - loop-back to portfolio / channel / contacts (anywhere on the page).
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="http"]');
  if (!a) return;
  try {
    const url = new URL(a.href);
    const isPortfolio = url.origin === location.origin && url.pathname === "/";
    if (url.origin !== location.origin || isPortfolio) track("outbound", { url: a.href, chapter: current });
  } catch (_) {}
});

$("#start-playbook").addEventListener("click", enterApp);
$("#cover-chapters").addEventListener("click", openCoverPicker);
$("#cover-picker-close").addEventListener("click", () => closeCoverPicker());
$("#cover-picker-scrim").addEventListener("click", () => closeCoverPicker());
$("#reset-progress").addEventListener("click", resetProgress);
$("#to-cover").addEventListener("click", showCover);
$("#menu-toggle").addEventListener("click", () => {
  if ($("#sidebar").classList.contains("is-open")) closeMenu(); else openMenu();
});
$("#scrim").addEventListener("click", closeMenu);

// Email capture: static Netlify form submitted via fetch so the reader stays in place.
$("#email-capture").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  const status = $("#email-capture-status");
  $("#email-capture-lang").value = lang;
  try {
    const res = await fetch(location.pathname, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(new FormData(form)).toString()
    });
    if (!res.ok) throw new Error(String(res.status));
    status.dataset.key = "emailDone";
    track("email-signup", { source: emailSource, lang });
    emailSource = "sidebar";
    form.reset();
  } catch (_) {
    status.dataset.key = "emailError";
  }
  status.hidden = false;
  syncEmailCapture();
});

$("#chapter-nav").addEventListener("click", (e) => {
  if (e.target.closest("[data-home]")) {
    showCover();
    closeMenu();
    return;
  }
  const btn = e.target.closest("[data-goto]");
  if (btn) goTo(btn.dataset.goto);
});

$("#cover-chapter-nav").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-goto]");
  if (btn) enterChapterFromCover(btn.dataset.goto);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !$("#cover-chapter-picker").hidden) closeCoverPicker();
});

$("#next-step").addEventListener("click", () => {
  if (CASE_ROUTE.includes(current)) {
    markDone(current);
    if (current === CASE_ROUTE[CASE_ROUTE.length - 1]) {
      renderChapter();
      return;
    }
  }
  const idx = ORDER.indexOf(current);
  if (idx < ORDER.length - 1) goTo(ORDER[idx + 1]);
  else { renderChapter(); }
});
$("#mark-done").addEventListener("click", () => {
  markDone(current);
  renderChapter();
});
$("#prev-step").addEventListener("click", () => {
  const idx = ORDER.indexOf(current);
  if (idx > 0) goTo(ORDER[idx - 1]);
});

// One-click copy for prompt cards.
$("#reader-body").addEventListener("click", async (e) => {
  const dl = e.target.closest("a.download-link");
  if (dl && dl.hasAttribute("download")) track("download", { file: dl.getAttribute("href"), chapter: current });
  const nav = e.target.closest("[data-goto]");
  if (nav) { goTo(nav.dataset.goto); return; }
  const shareBtn = e.target.closest("[data-share]");
  const subscribeBtn = e.target.closest("[data-subscribe]");
  if (subscribeBtn) {
    emailSource = "milestone";
    const form = $("#email-capture");
    const input = $("#email-capture-input");
    const isMobile = window.matchMedia("(max-width: 860px)").matches;
    if (isMobile) openMenu();
    setTimeout(() => {
      form.scrollIntoView({ behavior: "smooth", block: "center" });
      input.focus({ preventScroll: true });
    }, isMobile ? 260 : 0);
    return;
  }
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
  const rawId = location.hash.slice(1);
  const id = normalizeChapterId(rawId);
  if (ORDER.includes(id)) {
    if ($("#app-shell").hidden) enterApp();
    if (id !== current || rawId !== id) goTo(id);
  } else if (!$("#app-shell").hidden) {
    showCover();
  }
});

setLanguage(lang);

const initHash = normalizeChapterId(location.hash.slice(1));
if (ORDER.includes(initHash)) {
  current = initHash;
  localStorage.setItem(KEY_CURRENT, current);
}
trackLanding();
if (ORDER.includes(initHash)) {
  enterApp();
}
