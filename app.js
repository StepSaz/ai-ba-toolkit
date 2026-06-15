const content = {
  en: {
    documentTitle: "AI BA Toolkit — Stepan Sazanavets",
    metaDescription: "Practical workflows, templates, and field notes for business analysts working with AI systems and agents.",
    skipLink: "Skip to content",
    navWorkflows: "Workflows", navPrinciples: "Principles", navTemplates: "Templates",
    heroUtility: "FIELD MANUAL / UPDATED JUN 2026",
    heroTitle: "Business analysis for systems that can think, act, and fail.",
    heroLead: "Practical workflows, quality checks, and reusable artifacts for analysts working with AI products and coding agents.",
    heroPrimary: "Start with a workflow", heroSecondary: "Read the principles",
    heroStatus: "Built from real product work, not prompt folklore",
    thesisLabel: "THE SHIFT",
    thesisTitle: "AI does not remove analysis. It makes weak analysis expensive faster.",
    thesisBody: "When agents can implement a vague idea in minutes, the analyst’s leverage moves upstream: framing the problem, layering context, defining observable behavior, and building review loops.",
    thesisAccent: "Your specification is no longer just documentation. It is executable context.",
    workflowsLabel: "USE IT MONDAY MORNING", workflowsTitle: "Five workflows that survive contact with real work",
    workflowsIntro: "Each workflow ends with an artifact a team can review, test, or implement.",
    principlesLabel: "QUALITY GATES", principlesTitle: "AI-aware requirements are different",
    principlesIntro: "For an AI feature, “the system returns the correct answer” is not testable enough. These are baseline requirements, not optional polish.",
    templatesLabel: "ARTIFACTS", templatesTitle: "Reusable starting points",
    templatesIntro: "The first release is deliberately focused. More practical templates will be added as they prove useful in real projects.",
    agenticLabel: "AGENTIC BA", agenticTitle: "Design the loop, not just the prompt",
    agenticBody: "Useful agents need a bounded objective, layered instructions, the right tools, permission rules, observable traces, evaluation criteria, and a clear human decision point.",
    casesLabel: "FIELD NOTES", casesTitle: "Lessons from systems I actually built",
    closingLabel: "KEEP IN TOUCH", closingTitle: "This toolkit grows through practice.",
    closingBody: "I am Stepan Sazanavets, a Senior Business Analyst and AI consultant building products with AI-assisted development.",
    closingPortfolio: "Open my portfolio", closingTelegram: "Telegram channel",
    footer: "A living field manual for AI-enabled analysis.",
    workflows: [
      ["Frame before prompting", "Turn a vague request into a bounded problem: actor, desired outcome, constraints, risks, and evidence of success.", "Output: problem frame + open questions"],
      ["Layer the specification", "Move from vision to behavior to implementation context. Keep every layer small enough for a human and an agent to review.", "Output: layered, agent-ready spec"],
      ["Generate, then interrogate", "Use AI for the first draft, then attack assumptions, missing paths, contradictions, and unverifiable claims.", "Output: reviewed artifact + decision log"],
      ["Prototype and learn in parallel", "Let a working prototype expose requirement gaps while the specification records confirmed behavior and unresolved choices.", "Output: prototype + synchronized spec"],
      ["Evaluate the system, not one answer", "Define a representative dataset, scoring rules, failure categories, fallback behavior, and a human review threshold.", "Output: eval set + release gate"]
    ],
    principles: [
      ["OBS-01", "Observable behavior", "Acceptance criteria describe what a user or connected system can observe, never a hidden prompt."],
      ["REL-02", "Fallback path", "Define behavior for unavailable models, low confidence, empty output, and tool failure."],
      ["REP-03", "Reproducibility", "Record model version, prompt version, inputs, tools, and whether the issue is intermittent."],
      ["PERF-04", "Latency and cost", "Separate functional behavior from TTFT, total latency, token usage, and cost limits."],
      ["EVAL-05", "Quality measurement", "Use examples, datasets, rubrics, and thresholds instead of “looks good” reviews."],
      ["SAFE-06", "Human authority", "Name the decisions AI may make, the ones it may recommend, and the ones reserved for a person."]
    ],
    templates: [
      ["USER STORY", "AI-aware acceptance criteria", "Observable behavior, model failure, latency, human review, and concrete examples."],
      ["DEV TASK", "AI investigation task", "Research question, experiment design, dataset, evaluation method, and decision gate."],
      ["BUG REPORT", "LLM regression report", "Model and prompt versions, reproducibility, traces, expected behavior, and impact."],
      ["SYSTEM", "Agent loop blueprint", "Objective, context, tools, permissions, memory, observability, evals, and escalation."]
    ],
    agentic: ["Bound the objective and stopping condition", "Treat context as designed infrastructure", "Grant the minimum useful permissions", "Make traces and decisions reviewable", "Evaluate before increasing autonomy"],
    cases: [
      ["PERSONALOS", "Context is infrastructure", "A shared context layer is more reliable than hoping every chat remembers the same decisions.", "Lesson: separate raw input, reviewed knowledge, and durable memory."],
      ["KESHA", "Agents need evaluation gates", "A content agent improves through dated experiments, representative cases, and explicit rollback rules.", "Lesson: autonomy without evaluation is just fast uncertainty."],
      ["CV HERO", "Distribution is a requirement", "A technically finished product is not finished when nobody reaches the first useful result.", "Lesson: instrument the complete user journey."]
    ]
  },
  ru: {
    documentTitle: "AI BA Toolkit — Степан Сазанавец",
    metaDescription: "Практические воркфлоу, шаблоны и полевые заметки для бизнес-аналитиков, работающих с AI-системами и агентами.",
    skipLink: "Перейти к содержимому",
    navWorkflows: "Воркфлоу", navPrinciples: "Принципы", navTemplates: "Шаблоны",
    heroUtility: "ПОЛЕВОЕ РУКОВОДСТВО / ОБНОВЛЕНО В ИЮНЕ 2026",
    heroTitle: "Бизнес-анализ для систем, которые умеют думать, действовать и ошибаться.",
    heroLead: "Практические воркфлоу, проверки качества и переиспользуемые артефакты для аналитиков, работающих с AI-продуктами и coding agents.",
    heroPrimary: "Выбрать воркфлоу", heroSecondary: "Прочитать принципы",
    heroStatus: "Основано на реальных продуктах, а не мифах о промптах",
    thesisLabel: "ИЗМЕНЕНИЕ РОЛИ",
    thesisTitle: "AI не убирает анализ. Он быстрее делает слабый анализ дорогим.",
    thesisBody: "Когда агент может реализовать расплывчатую идею за несколько минут, ценность аналитика смещается вверх: правильно поставить задачу, наслоить контекст, определить наблюдаемое поведение и построить циклы проверки.",
    thesisAccent: "Спецификация теперь не просто документация. Это исполняемый контекст.",
    workflowsLabel: "МОЖНО ПРИМЕНИТЬ В ПОНЕДЕЛЬНИК", workflowsTitle: "Пять воркфлоу, выдерживающих столкновение с реальностью",
    workflowsIntro: "Каждый воркфлоу заканчивается артефактом, который команда может проверить, протестировать или реализовать.",
    principlesLabel: "КОНТРОЛЬ КАЧЕСТВА", principlesTitle: "Требования к AI-фичам отличаются",
    principlesIntro: "Для AI-фичи фраза «система возвращает правильный ответ» недостаточно проверяема. Эти пункты — базовые требования, а не дополнительная полировка.",
    templatesLabel: "АРТЕФАКТЫ", templatesTitle: "Переиспользуемые отправные точки",
    templatesIntro: "Первая версия намеренно сфокусирована. Новые практические шаблоны будут добавляться после проверки в реальных проектах.",
    agenticLabel: "AGENTIC BA", agenticTitle: "Проектируй цикл, а не только промпт",
    agenticBody: "Полезному агенту нужны ограниченная цель, слоёные инструкции, правильные инструменты, правила доступа, наблюдаемые трейсы, критерии оценки и понятная точка принятия решения человеком.",
    casesLabel: "ПОЛЕВЫЕ ЗАМЕТКИ", casesTitle: "Уроки из систем, которые я действительно построил",
    closingLabel: "ОСТАЁМСЯ НА СВЯЗИ", closingTitle: "Этот toolkit развивается через практику.",
    closingBody: "Я Степан Сазанавец, Senior Business Analyst и AI-консультант. Сам создаю продукты с помощью AI-assisted development.",
    closingPortfolio: "Открыть портфолио", closingTelegram: "Telegram-канал",
    footer: "Живое руководство по бизнес-анализу с AI.",
    workflows: [
      ["Сначала рамка, потом промпт", "Преврати расплывчатый запрос в ограниченную задачу: актор, результат, ограничения, риски и признаки успеха.", "Результат: problem frame + открытые вопросы"],
      ["Наслаивай спецификацию", "Двигайся от видения к поведению и затем к контексту реализации. Каждый слой должен быть достаточно мал для проверки человеком и агентом.", "Результат: слоёная agent-ready спецификация"],
      ["Сгенерируй, затем атакуй", "Используй AI для первого черновика, затем проверяй допущения, пропущенные пути, противоречия и непроверяемые утверждения.", "Результат: проверенный артефакт + decision log"],
      ["Прототипируй и уточняй параллельно", "Рабочий прототип находит пробелы в требованиях, а спецификация фиксирует подтверждённое поведение и нерешённые выборы.", "Результат: прототип + синхронизированная спецификация"],
      ["Оценивай систему, а не один ответ", "Определи репрезентативный набор кейсов, правила оценки, категории ошибок, fallback и порог человеческой проверки.", "Результат: eval set + release gate"]
    ],
    principles: [
      ["OBS-01", "Наблюдаемое поведение", "Acceptance criteria описывают то, что видит пользователь или связанная система, а не скрытый промпт."],
      ["REL-02", "Fallback-сценарий", "Определи поведение при недоступной модели, низкой уверенности, пустом ответе и сбое инструмента."],
      ["REP-03", "Воспроизводимость", "Фиксируй версии модели и промпта, входные данные, инструменты и intermittent-характер ошибки."],
      ["PERF-04", "Latency и стоимость", "Отделяй функциональное поведение от TTFT, общей задержки, расхода токенов и лимитов стоимости."],
      ["EVAL-05", "Измерение качества", "Используй примеры, датасеты, рубрики и пороги вместо ревью «вроде нормально»."],
      ["SAFE-06", "Решение за человеком", "Определи, что AI может решать, что может рекомендовать, а что остаётся только за человеком."]
    ],
    templates: [
      ["USER STORY", "AI-aware acceptance criteria", "Наблюдаемое поведение, сбой модели, latency, human review и конкретные примеры."],
      ["DEV TASK", "AI investigation task", "Вопрос исследования, дизайн эксперимента, датасет, метод оценки и decision gate."],
      ["BUG REPORT", "Отчёт о регрессии LLM", "Версии модели и промпта, воспроизводимость, трейсы, ожидаемое поведение и влияние."],
      ["SYSTEM", "Blueprint цикла агента", "Цель, контекст, инструменты, права, память, наблюдаемость, evals и эскалация."]
    ],
    agentic: ["Ограничь цель и условие остановки", "Проектируй контекст как инфраструктуру", "Выдавай минимально достаточные права", "Делай трейсы и решения проверяемыми", "Оценивай до увеличения автономности"],
    cases: [
      ["PERSONALOS", "Контекст — это инфраструктура", "Общий слой контекста надёжнее надежды, что каждый чат запомнит одинаковые решения.", "Урок: разделяй сырой вход, проверенные знания и долговременную память."],
      ["KESHA", "Агентам нужны evaluation gates", "Контент-агент улучшается через датированные эксперименты, репрезентативные кейсы и явные правила отката.", "Урок: автономность без оценки — просто быстрая неопределённость."],
      ["CV HERO", "Дистрибуция — тоже требование", "Технически готовый продукт не готов, если никто не доходит до первого полезного результата.", "Урок: измеряй весь пользовательский путь."]
    ]
  }
};

const renderLists = (copy) => {
  document.querySelector("#workflow-list").innerHTML = copy.workflows.map((item, index) => `
    <article class="workflow"><span class="workflow-number">0${index + 1}</span><div><h3>${item[0]}</h3><p>${item[1]}</p></div><span class="workflow-output">${item[2]}</span></article>`).join("");
  document.querySelector("#principle-grid").innerHTML = copy.principles.map(item => `
    <article class="principle"><span class="principle-code">${item[0]}</span><h3>${item[1]}</h3><p>${item[2]}</p></article>`).join("");
  document.querySelector("#template-rail").innerHTML = copy.templates.map(item => `
    <article class="template"><span class="template-type">${item[0]}</span><h3>${item[1]}</h3><p>${item[2]}</p></article>`).join("");
  document.querySelector("#agentic-list").innerHTML = copy.agentic.map(item => `<li>${item}</li>`).join("");
  document.querySelector("#case-grid").innerHTML = copy.cases.map(item => `
    <article class="case"><span>${item[0]}</span><h3>${item[1]}</h3><p>${item[2]}</p><p class="case-lesson">${item[3]}</p></article>`).join("");
};

const setLanguage = (language) => {
  const lang = content[language] ? language : "en";
  const copy = content[lang];
  document.documentElement.lang = lang;
  document.title = copy.documentTitle;
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) metaDescription.setAttribute("content", copy.metaDescription);
  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.textContent = copy[element.dataset.i18n];
  });
  document.querySelectorAll("[data-lang]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  });
  renderLists(copy);
  localStorage.setItem("ai-ba-toolkit-language", lang);
};

document.querySelectorAll("[data-lang]").forEach(button => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});

setLanguage(localStorage.getItem("ai-ba-toolkit-language") || (navigator.language.startsWith("ru") ? "ru" : "en"));

const sections = [...document.querySelectorAll("section[id]")];
const navLinks = [...document.querySelectorAll(".nav-links a[href^='#']")];
if (sections.length && navLinks.length) {
  const updateNav = () => {
    const y = window.scrollY + 130;
    let current = null;
    sections.forEach(s => { if (s.offsetTop <= y) current = s.id; });
    navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${current}`));
  };
  window.addEventListener("scroll", updateNav, { passive: true });
  updateNav();
}
