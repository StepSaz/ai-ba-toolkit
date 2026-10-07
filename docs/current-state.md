# AI BA/PO Playbook - current state

Last updated: 2026-10-06.

## Public surface

- Public name: **AI BA/PO Playbook**.
- Public maturity: **Early Access v0.3**.
- Canonical launch URL: `https://sazanavets.cc/toolkit/` with the trailing slash.
- Both `/toolkit` and `/toolkit/` are supported. A head script normalizes `/toolkit` to `/toolkit/` before the Playbook renders; the canonical tag also points to `/toolkit/`.
- Direct custom domain `toolkit.sazanavets.cc` is configured in Netlify, but is not considered production-ready until DNS resolves publicly. Current launch URL remains `https://sazanavets.cc/toolkit/`.
- The approved Warsaw pixel-art cover image remains unchanged: `assets/hero-warsaw-office.png`.
- Default language is Russian (2026-10-06): a first visit opens RU regardless of browser language; a reader's EN/RU choice is remembered in localStorage. Page meta and the social preview stay English.
- `?lang=en` or `?lang=ru` in the URL overrides the default and the remembered choice, for sharing an English link.
- Agent-neutral onboarding (2026-10-07): the workspace chapter has a "Pick your agent" card row - Codex in the ChatGPT desktop app, Claude Code in the Claude desktop app, Cursor - and four shared steps (empty folder, open it, keep approvals on, paste the init prompt). The terminal path is a short collapsed "Prefer the terminal?" block with the install commands. `AGENTS.md` is the single entry point all three read; `CLAUDE.md` is one line, `@AGENTS.md`. The project `skills/` folder is the one canonical copy of skills; the agent links it into `.agents/skills/` (Codex, Cursor) or `.claude/skills/` (Claude Code) when asked to install them. The full init prompt has a Cursor branch and no pinned model IDs.
- The Agentic BA status label reads `to be delivered` in EN and `в работе` in RU.
- Social preview uses the lightweight `1200x630` JPEG: `assets/og-ai-ba-playbook.jpg`.

## Git and deployment

- GitHub source of truth: `https://github.com/StepSaz/ai-ba-toolkit` (private).
- Production branch: `main`.
- Netlify project: `ai-ba-toolkit-stepan`.
- Netlify CI/CD is connected to GitHub and deploys from `main`.
- Build command: no build command.
- Publish directory: repo root (`.`).
- Git-connected production deploys are verified from `main`; use Netlify Deploys or GitHub commit history for the latest exact deploy id.
- Manual `netlify deploy --prod --dir .` was used during launch prep. Use it only for emergency/local recovery; normal production changes should go through `main`.

## Product promise

The cover leads with the folder, not with the jargon: "set up your own AI project - a folder where the context lives in files, not in chat history". The old opener ("AI-ready project", "the flow onboards AI from scratch") was cut on 2026-09-15 after reader feedback that the cover was unreadable to anyone who did not already speak BA. The promise is not just "meeting notes to PRD to stories". The product shows how to:

- start an AI-ready BA/PO project;
- put reusable project context into files;
- produce the first working artifact set;
- keep updating PRD and user stories without restarting from a blank chat.
- use either portable prompts or the minimal Skills Pack for the same Case 1 route.

Chapter 1, **Start Here**, is **Case 1**: the outcome ("What you have at the end"), the audience ("Who this is for"), a plain-words list that decodes AI project, agent, context, structured notes, PRD, MVP, user story, Given-When-Then, INVEST, review gate and agent skill, then prerequisites, prompts vs Skills Pack, and the route map. The outcome and audience blocks come before the route, and the glossary comes before the first chapter that uses the terms. The workspace chapter opens with what the reader physically has after it, and Start Here says in as many words that the first half is just an AI project: a reader who came only for the setup can stop after Chapter 3. The init prompt was made role-neutral on 2026-09-15: it no longer opens by calling the reader a business analyst, it asks for the role as its first question, and BA/PO stays its default shape - the artifact folders and `formats.md` templates adapt to any other answer. The change is in `INIT_PROMPT_EN` / `INIT_PROMPT_RU` in `app.js` and in the shipped `downloads/init-workspace-prompt.md`. Chapters 2-7 are the sequential chapters of Case 1: workspace setup, add real notes, create structured notes, create a PRD draft, create user stories, score the result. The Skills chapter is the next level after Case 1 and stays outside Case 1 progress. Agentic BA follows it and is not delivered yet. Real cases, resources, and contacts are reference chapters, not route steps. Only Case 1 chapters carry sidebar numbers, so public copy names the later chapters instead of numbering them.

The Skills Pack includes `ba-structured-notes`, `ba-prd-draft`, `ba-user-stories`, and `ba-source-review-gate`. Prompts remain the portable path for any capable chat. Skills are the agent-native path for Codex or Claude Code style folder workflows. The Skills Pack is not the Agentic BA chapter, which stays marked `to be delivered`.

The working Skills chapter explains how repeated BA tasks and corrections become a focused skill. It starts from raw dictated stakeholder context rather than requiring a prepared specification, walks through `ba-structured-notes`, and covers the full skill anatomy and trigger tests. It also separates one repeatable skill capability from the future Agentic BA layer that would autonomously choose and combine skills and sources.

The undelivered Agentic BA chapter owns MCP guidance. Its current field note shows how to give an agent a system name and URL, ask it to compare an official connector, a trusted ready-made MCP server, direct API access, and a custom server, then review authentication, permissions, risks, and approval points before setup. This is discovery guidance, not a delivered Agentic BA workflow.

The chapter is reachable from inside the product, not only from the sidebar: Start Here links it twice, the Skills Pack section in the workspace chapter links it after explaining what a skill is, the Case 1 completion milestone opens it with its primary action, and the changelog links it. Its drafting prompt is downloadable as `workflow-to-skill-prompt-en.md` / `-ru.md`. Every skill in the pack carries a `Validation` section and `Trigger Tests` with a positive and a non-trigger case, so the shipped example matches the anatomy the chapter teaches.

Skills is the only non-route chapter that can be marked done. It has its own primary action in the reader footer, gets a tick in the sidebar, and never changes the seven-chapter Case 1 counter. On the Skills chapter the link into the undelivered Agentic BA chapter is demoted to a ghost button.

Voice, video, and PDF are supported as an optional Codex transcription or text-extraction step before Case 1. The route itself starts from meeting notes, an existing transcript, or extracted text. The Case 1 scorecard builds a personal baseline through an AI interview; the sourced `~17.5h -> ~5.75h` result is visually and verbally separated as evidence from the broader workflow, not a target for Case 1.

Route prompts (2026-10-06) work in both modes: an agent inside the project folder reads the file path the user names and saves to `artifacts/<type>/YYYY-MM-DD-short-name.md`; a browser chat gets pasted text. The PRD and stories prompts stop after the draft and tell the user to run the source review gate separately (fresh chat or `ba-source-review-gate`), because a first-user run showed the agent silently self-reviewing when the gate prompt was not in the folder. The starter init prompt copies the canonical `downloads/formats.md` and leaves context.md placeholders unfilled instead of inventing flows. Start Here installs agents with the official one-command installers, not npm. In the full init download, tooling (Step 5) is opt-in and defaults to skipped on a first project.

The Score Case 1 table lists all five stages of post 197 so the rows add up to the ~17.5h -> ~5.75h total; the first and third stages are labelled "requirements document".

The measured time-saving claim stays inside Score Case 1, where it is sourced and framed as one tuned workflow: `~17.5h -> ~5.75h (~67%)`, sourced to `https://t.me/psyreq/197`. Do not turn it into a general guarantee on the cover.

## Analytics

- PostHog runs in the dedicated **AI BA Toolkit** EU project (project ID `207000`) on the `sazanavets.cc` production domain only.
- Tracking uses cookieless server hash mode with `cookieless_mode: "always"`, so PostHog does not store cookies or analytics data in local/session storage and no consent banner is required.
- Autocapture, automatic pageview/pageleave events, and session replay are disabled. Only the manual funnel events below are sent.
- `landing` is captured once on each full page load, before a deep link can open the reader. It carries `path`, the entry `chapter`, `lang`, and any present `utm_source`, `utm_medium`, and `utm_campaign` values.
- Funnel coverage includes `landing`, `open-app`, `chapter`, `download`, `share`, `route-complete`, `email-signup`, `language-toggle`, `outbound`, and `copy-prompt` events.
- `landing -> open-app` measures cover conversion. UTM-tagged links preserve campaign attribution while PostHog's automatic referrer properties remain available for untagged traffic.
- Only links with the HTML `download` attribute emit `download`; external case and contact links emit `outbound` instead.
- The repository verifies event wiring, not ingestion. Event ingestion and reporting must be checked in the PostHog project.

## Chapter availability

All chapters are usable in Early Access except **Agentic BA**.

- Working chapters render without status badges.
- Skills is a working next-level chapter outside the seven-chapter Case 1 progress.
- Agentic BA is the only chapter marked `to be delivered`.
- The old public labels `WIP`, `In progress`, `В работе`, `Works now`, `Draft`, `Coming next`, `Работает`, `Черновик`, and `В планах` should not reappear in the shipped UI.

## Source policy

- No invented templates, metrics, names, or readiness claims.
- Every quantitative claim links its source.
- Russian copy should sound like Stepan, not translated corporate English.
- Only hyphen `-`; no em dash or en dash in shipped text.
- No PersonalOS label and no iGaming/NDA examples in the shipped surface.

## Verification

Run before and after any change:

```bash
node tests/smoke.mjs
git diff --check
```

The smoke suite checks downloads, Skills Pack files, app-shell structure, availability labels, sourced bilingual content, copy support, persistence keys, required source links, public naming, Netlify review-file blocking, and old generic-content removal.

GitHub Actions also runs the smoke suite on `main` and pull requests.
