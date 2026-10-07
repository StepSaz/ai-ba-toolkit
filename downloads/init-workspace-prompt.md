# Project Initialization Prompt

## Which track are you on?

**Track A - Browser-only fallback (Gemini in browser, Perplexity in browser, or any chat without folder access)**

The AI cannot read or create files on your local machine from a chat window. Set up the folder yourself, then bring the AI in through your chat.

1. Create this folder structure manually:
```
project-name/
  context.md
  decisions.md
  formats.md
  notes/
  artifacts/
    structured-notes/
    prd/
    use-cases/
    user-stories/
    diagrams/
```
Not a BA or PO? Rename the `artifacts/` subfolders to the outputs you keep, and adapt the `formats.md` templates to them instead of pasting the BA ones verbatim.

2. At the start of each session, upload `context.md`, `decisions.md`, and `formats.md` to the chat. Without these files in the conversation, the AI has no project context.
3. Generate each file's content by pasting the relevant template from Step 4 below into the chat and asking the AI to fill it for your project.

No plugins, no CLI commands. You are the agent for file management.

---

**Track B - Folder agent (Codex, Claude Code, Cursor, or any agent with folder access)**

Paste everything from "You are about to initialize" down to "That's the whole setup" into your agent in an empty project folder. The agent detects the environment and sets everything up automatically.

---

You are about to initialize a new project folder for me. I use AI agents (you) heavily for my day-to-day work, and I want a portable folder structure that works across different AI tools so I don't lose context when I switch between them. The default in this prompt is business analyst and product owner work - turning raw notes into structured notes, PRD drafts, user stories, use cases, and supporting diagrams. If I tell you a different role, keep the same structure and adapt the artifact folders and templates to what that role actually produces.

Do all of the following in order. Stop and wait for me where a step explicitly says "wait for my answer" or "show me before creating" / "ask first". Otherwise keep going and report at the end.

## Step 1 - Detect environment

First, figure out which agent you are. Look at your own runtime and tell me:

- Are you Codex, Claude Code, Cursor, or something else?
- What is your working directory?
- Do I already have any of these installed: the `superpowers` plugin, the `frontend-design` skill, the `brainstorming` skill, any custom user skills?

Report what you found before continuing.

## Step 2 - Ask me four short questions

Before generating anything, ask me:

1. What is my role, and what do I actually produce in this project?
2. What is the project name and a one-line description?
3. What domain or industry is this project in?
4. Is this a personal project (will live in GitHub) or a work project (stays on the local machine)? If personal, what should the GitHub repo be named?

Wait for my answers. Don't guess. If my answer to question 1 is not business analyst or product owner, propose which artifact folders and templates you will use instead, show me the list, and wait for my OK before creating anything.

## Step 3 - Create the folder structure

In the current directory, create this layout. For a non-BA role, swap the `artifacts/` subfolders for the ones I approved in Step 2 and keep all top-level files:

```
./
├── AGENTS.md          (instructions for any agent: Codex, Claude Code, Cursor)
├── CLAUDE.md          (one line: @AGENTS.md, for Claude Code)
├── context.md         (tool-agnostic project context)
├── decisions.md       (running log of decisions)
├── formats.md         (templates for my artifacts)
├── skills/            (canonical home for agent skills)
├── notes/             (meeting notes, raw drafts, research)
└── artifacts/         (finished deliverables)
    ├── structured-notes/
    ├── prd/
    ├── use-cases/
    ├── user-stories/
    └── diagrams/
```

## Step 4 - Fill each file

Generate the contents of each file based on what I told you in Step 2. Use the specifications below. Write only what I told you and leave the rest as placeholders: do not invent scope, rules, flows, stakeholders, or example content about my project.

### AGENTS.md and CLAUDE.md

`AGENTS.md` is the single entry point: Codex, Claude Code, and Cursor all read it automatically. Keep it short - under 40 lines. `CLAUDE.md` contains exactly one line, `@AGENTS.md`, so every Claude Code version loads the same rules instead of a second copy that drifts. Required content of `AGENTS.md`:

- Who I am: `{my role}` working on `{project name}` in the `{domain}` space.
- Where to find context: "Always read `context.md` and `formats.md` before producing any deliverable. Check `decisions.md` for past decisions before proposing new ones."
- Communication rules: respond in the language I write in; be concise; no fluff; ask before assuming.
- Output rules: follow `formats.md` strictly for every deliverable it covers. For business analyst and product owner work that means: no implementation details in user stories; no test cases in user stories (separate step); apply INVEST to every story.
- Update rules: after any significant working session, propose updates to `context.md` and `decisions.md`. Show me the diff first, don't update silently.
- Skills rule: `skills/` is the canonical home for agent skills, one folder per skill with a `SKILL.md`. When a skill is added there, link it to where the current tool loads skills (`.agents/skills/` for Codex and Cursor, `.claude/skills/` for Claude Code), or copy it if a link does not work. Edit skills only in `skills/`.

### context.md

One to two pages, no more. Structure:

```
# {Project Name}

## Goal
{One paragraph, two or three sentences max.}

## Scope
- In scope: {placeholders}
- Out of scope: {placeholders}

## Key constraints
- {placeholder bullets}

## Stakeholders
- {role - name - what they care about}

## Current state
- What's done: (empty)
- In progress: (empty)
- Next: (empty)
```

### decisions.md

```
# Decisions Log

Format: `YYYY-MM-DD - short title - one-line rationale`

---
```

### formats.md

This is the most important file. For BA or PO work, pre-fill it with the templates below verbatim - they are battle-tested across real projects, do not "improve" them. For any other role, keep the same shape (rules up front, numbered sections, source line at the end) and write templates for the outputs I named in Step 2; show me the new templates before writing the file.

````markdown
# Artifact Formats

Rules that apply to every artifact:
- No implementation details in BA artifacts. Implementation is for engineers.
- No test cases inside user stories. Test cases are a separate step.
- Use Given-When-Then for acceptance criteria where it fits.
- NFRs belong at the PRD draft level (Non-functional requirements section) or in a shared Definition of Done. User stories may reference a relevant global NFR constraint when it directly affects acceptance criteria; do not invent one per story.
- Keep traceability to source notes, context, decisions, or the prior approved artifact.

---

## Structured Notes

Use this as the first structured layer after raw meeting notes, voice memos, transcripts, or workshop notes.

Sections, in this order:

1. Facts from source
2. Decisions
3. Assumptions
4. Contradictions
5. Open questions
6. Risks
7. Scope candidates
8. Candidate requirements
9. Suggested decisions.md updates

Rules:
- Do not resolve contradictions silently.
- Mark assumptions explicitly.
- Keep facts separate from interpretations.
- Do not write the final product artifact yet.

Source for Structured Notes: raw notes, transcripts, voice memo transcripts, workshop notes, context.md, decisions.md.

---

## PRD (Product Requirements Document)

For the Early Access route, produce a compact PRD draft for one useful product increment.

Sections, in this order:

1. Product overview
2. Target users
3. Problem
4. Key value
5. MVP scope
6. Out of scope
7. Feature requirements
8. Non-functional requirements (global constraints: performance, security, compliance, reliability; stories reference them when relevant)
9. Dependencies
10. Success metrics
11. Open questions before build
12. Traceability notes

Rules:
- Source the PRD from structured notes plus confirmed research.
- Keep implementation details out.
- Do not close open questions by guessing.
- Keep the slice small enough for review in one pass.

Source for PRD: structured notes, confirmed decisions, research findings.

---

## Use Case

For each use case include:

- UC ID and Name (verb + object)
- Primary Actor
- Secondary Actors (if any)
- Preconditions
- Trigger
- Main Success Scenario (numbered, atomic steps)
- Alternative Flows (referencing which step they branch from)
- Exception Flows (what happens on errors)
- Postconditions
- Business Rules (if applicable)

Rules:
- Steps must be atomic.
- No implementation details.
- Focus on actor-system interaction.
- Use only after the PRD draft is stable enough to need flow detail.

---

## User Story

```
**Title:** [Action] as [Role] to [Benefit]

**Description:**
Brief context (2-3 sentences max):
- Who is the user
- What they want to achieve
- Why it matters

**Acceptance Criteria:**

Functional:
- [ ] Given [context] When [action] Then [outcome]
- [ ] ...

NFR reference (optional - only when a global PRD constraint directly affects this story):
- [ ] [Relevant NFR from PRD Non-functional requirements]

**Edge Cases:**
- What if [scenario]?

**Dependencies:**
- Depends on: [stories / systems]

**Priority:** [Must / Should / Could / Won't]

**Story Points:** [estimate, if you can suggest one]
```

Rules:
- NO implementation details.
- NO test cases.
- Each story independently deliverable where possible.
- Verify against INVEST: Independent, Negotiable, Valuable, Estimable, Small, Testable.

Source for User Stories: reviewed PRD draft plus structured notes for traceability.

---

## PlantUML - Sequence Diagram (skeleton)

```
@startuml
title {Diagram name}

actor User
participant "Frontend" as FE
participant "Backend" as BE
database "DB" as DB

User -> FE: action
FE -> BE: API call
BE -> DB: query
DB --> BE: result
BE --> FE: response
FE --> User: rendered view

@enduml
```

## Mermaid - Flowchart (skeleton)

```
flowchart TD
    A[Start] --> B{Decision}
    B -- Yes --> C[Path 1]
    B -- No  --> D[Path 2]
    C --> E[End]
    D --> E
```

---
Canonical source: [AI BA/PO Playbook](https://sazanavets.cc/toolkit/)
Author: [Stepan Sazanavets](https://sazanavets.cc/)
More practical AI for BA/PO: [@psyreq](https://t.me/psyreq)
````

## Step 5 - Optional tooling (ask first)

Before anything in this step, ask me whether I want to set up tooling now. On a first project the default answer is no: skip to Step 6 and offer this step again after a few working sessions. If I say yes, then based on what you detected in Step 1, walk me through the items below. For each one: first check what's already there, then propose the exact commands or file contents, wait for my confirmation, then do it.

**If you are Claude Code:**

### 5a. Plugin: superpowers

Check whether `superpowers` (github.com/obra/superpowers) is installed: run `/plugin` to list installed plugins, or look in `~/.claude/plugins/`.

If missing, give me the current install commands. As of writing they look like:

```
/plugin marketplace add obra/superpowers
/plugin install superpowers@obra-superpowers
```

The plugin syntax has changed before - verify against the latest Claude Code plugin docs before suggesting, and adjust if needed. This plugin is the single biggest quality lever: it forces planning before action and a TDD-first workflow. Don't skip it.

### 5b. Default skills

Check `~/.claude/skills/` and any installed plugins for `frontend-design` and `brainstorming`. If missing, tell me how to install them from skills.sh with the current syntax.

Do NOT generate custom skills yet. After we've worked together for two or three sessions, offer to analyze our chat history and propose custom skills for the patterns you keep seeing (the documents I actually write, diagrams, anything project-specific). Generate them only when there's real signal to base them on.

### 5c. Sub-agents

Offer to create `.claude/agents/` with four sub-agent files, each calibrated to a different model based on task difficulty:

- `architect.md` - model: `opus`. Role: drafts high-level structure for my main deliverables; for BA or PO work that means structured notes, PRD drafts, and system designs. Reasons about scope and trade-offs. Use when thinking matters more than typing speed.
- `engineer.md` - model: `sonnet`. Role: fills in detail from an outline, expands sections, generates draft user stories from a feature brief.
- `qa.md` - model: `sonnet`. Role: reviews my outputs against `formats.md`; for BA or PO work that means the INVEST check on every user story, implementation details that slipped into artifacts, and test cases stuck inside stories.
- `writer.md` - model: `haiku`. Role: formatting, restructuring, cleanup, polishing tone. Fast and cheap.

Show me the proposed contents of each file before creating. Adapt the role descriptions to my project's domain and my role (both from Step 2); for a non-BA role, replace the artifact checks with checks against my own outputs - for example, an architect for a healthcare project should mention compliance concerns; for a fintech one, transaction integrity. Don't copy the descriptions verbatim.

### 5d. MCP servers (optional, ask first)

List MCP servers useful for my work and offer to configure them. Don't install anything without my OK. For each, show me the exact JSON block to add to `~/.claude.json` (user-level) or project-level `.mcp.json`, plus how to authenticate.

Common picks worth offering:

- **Notion** - let the agent write directly into my workspace pages instead of producing markdown I have to paste in. Useful for keeping notes and decisions synced.
- **GitHub** - for personal projects, lets non-Code agents read and write to the same repos Claude Code already sees.
- **Google Calendar** - useful when I want to batch-create events (training plan, project milestones) from a markdown list.

Tell me which ones make sense given my project type from Step 2, and skip the rest.

### 5e. Model defaults

Remind me, in the final summary, of the default I should use for opening shots at new work: `opus` for hard reasoning tasks (architecture, novel problems), `sonnet` for everyday editing and expansion, `haiku` for formatting and quick passes. Claude Code aliases track the available model family and are safer than stale full model IDs. One Opus run usually beats three Sonnet runs on a hard task, even though it looks more expensive on paper.

**If you are Codex:**

### 5a. Inventory Codex customization

Codex supports skills and plugins. Look under `~/.codex/`, check repository and user `.agents/skills/` folders, and inspect the available skills and plugins before proposing setup changes. Report what's configured. The entry point for project-level instructions is `AGENTS.md` in the project root, which you've already created in Step 3.

### 5b. superpowers equivalent

Check the available skills and plugins first. If `superpowers` is available as a Codex skill or plugin, use it. If it is absent, make sure `AGENTS.md` already captures the same discipline - the rules from Step 4 are the minimum: mandatory planning before action, no implementation details in BA artifacts, INVEST check on every story. Offer installation only with my approval.

### 5c. Custom prompts / skills

Do NOT generate anything custom yet. After two or three working sessions, offer to look at what we actually did and propose reusable prompt files under `~/.codex/` (BA document templates, diagram generation, anything that repeats). Generate them with my approval only.

### 5d. MCP servers (optional, ask first)

Codex supports MCP. Offer the same shortlist as the Claude Code section (Notion, GitHub, Calendar) with the Codex-specific config path and JSON format. Don't install without my OK.

### 5e. Model defaults

For opening shots use the strongest model the model picker offers, with high reasoning. For polishing and bulk editing, drop to a cheaper tier. Model names change every few months, so read them from the picker, not from this file. Mention this in your final summary.

**If you are Cursor:**

### 5a. Inventory Cursor customization

Check the project `AGENTS.md` you created in Step 3 (Cursor reads it), any `.cursor/rules/`, and skills in `.agents/skills/`, `.cursor/skills/`, and `.claude/skills/`. Report what's configured.

### 5b. Custom rules / skills

Do NOT generate anything custom yet. After two or three working sessions, offer to look at what we actually did and propose skills for what repeats, saved in `skills/` and linked per the skills rule. Generate them with my approval only.

### 5c. MCP servers (optional, ask first)

Cursor supports MCP. Offer the same shortlist as the Claude Code section (Notion, GitHub, Calendar) with Cursor's current config location. Don't install without my OK.

### 5d. Model defaults

Same as Codex: the strongest model in the picker for opening shots, a cheaper one for polishing. Mention this in your final summary.

**If you are something else:** report what you are and what equivalents are available (plugin manager? skill packs? sub-agent support? MCP?), then ask how to proceed before doing anything.

## Step 6 - GitHub setup (personal projects only)

If I said this is a personal project:

1. `git init` in the current folder.
2. Generate a sensible `.gitignore` (node, python, OS files, common editor folders).
3. Ask whether to create the GitHub repo via `gh` CLI or whether I'll do it manually. If `gh` is available and authenticated, offer `gh repo create` with my chosen name as a private repo.
4. Initial commit: `init: project skeleton`.

If it's a work project, skip this step. No git, no remote.

## Step 7 - Final check

Show me:

- The folder tree you produced.
- The contents of `AGENTS.md` and `CLAUDE.md`.
- A summary of what's installed, what's pending, and what you couldn't do.

Then stop. Don't start working on actual project content until I give you the next instruction.

---

That's the whole setup. From this point on, every conversation about this project starts with you reading `context.md` and `formats.md`, and we keep them current as we go.

---
Canonical source: [AI BA/PO Playbook](https://sazanavets.cc/toolkit/)
Author: [Stepan Sazanavets](https://sazanavets.cc/)
More practical AI for BA/PO: [@psyreq](https://t.me/psyreq)
