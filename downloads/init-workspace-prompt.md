# Project Initialization Prompt

Copy everything between the lines below into Codex CLI or Claude Code in the empty folder where you want your project to live. The agent will figure out which environment it's in and adapt the commands accordingly.

---

You are about to initialize a new project folder for me. I work as a business analyst and I use AI agents (you) heavily for writing requirements, user stories, BRDs, PRDs, use cases, and supporting diagrams. I want a portable folder structure that works across different AI tools so I don't lose context when I switch between them.

Do all of the following in order. Stop and wait for me where a step explicitly says "wait for my answer" or "show me before creating" / "ask first". Otherwise keep going and report at the end.

## Step 1 - Detect environment

First, figure out which agent you are. Look at your own runtime and tell me:

- Are you Claude Code or Codex (or something else)?
- What is your working directory?
- Do I already have any of these installed: the `superpowers` plugin, the `frontend-design` skill, the `brainstorming` skill, any custom user skills?

Report what you found before continuing.

## Step 2 - Ask me three short questions

Before generating anything, ask me:

1. What is the project name and a one-line description?
2. What domain or industry is this project in?
3. Is this a personal project (will live in GitHub) or a work project (stays on the local machine)? If personal, what should the GitHub repo be named?

Wait for my answers. Don't guess.

## Step 3 - Create the folder structure

In the current directory, create exactly this layout:

```
./
├── AGENTS.md          (instructions for Codex / OpenAI agents)
├── CLAUDE.md          (instructions for Claude Code)
├── context.md         (tool-agnostic project context)
├── decisions.md       (running log of decisions)
├── formats.md         (templates for BA artifacts)
├── notes/             (meeting notes, raw drafts, research)
└── artifacts/         (finished deliverables)
    ├── brd/
    ├── prd/
    ├── use-cases/
    ├── user-stories/
    └── diagrams/
```

## Step 4 - Fill each file

Generate the contents of each file based on what I told you in Step 2. Use the specifications below.

### AGENTS.md and CLAUDE.md

Entry points each agent reads automatically. Keep them short - under 40 lines each. Both files should contain the same content. Required content:

- Who I am: a business analyst working on `{project name}` in the `{domain}` space.
- Where to find context: "Always read `context.md` and `formats.md` before producing any deliverable. Check `decisions.md` for past decisions before proposing new ones."
- Communication rules: respond in the language I write in; be concise; no fluff; ask before assuming.
- Output rules: when producing BRD, PRD, use cases, user stories, or diagrams, follow `formats.md` strictly. No implementation details in user stories. No test cases in user stories (separate step). Apply INVEST to every story.
- Update rules: after any significant working session, propose updates to `context.md` and `decisions.md`. Show me the diff first, don't update silently.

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

This is the most important file. Pre-fill with the templates below verbatim. These are battle-tested across real projects, do not "improve" them.

````markdown
# Artifact Formats

Rules that apply to every artifact:
- No implementation details in BA artifacts. Implementation is for engineers.
- No test cases inside user stories. Test cases are a separate step.
- Use Given-When-Then for acceptance criteria where it fits.
- Always include at least one non-functional requirement per user story.

---

## BRD (Business Requirements Document)

Sections, in this order:

1. Executive Summary
2. Business Objectives
3. Problem Statement
4. Proposed Solution (high-level only)
5. Scope (In / Out)
6. Stakeholders
7. Success Criteria
8. Assumptions and Constraints
9. Next Steps

Source for BRD: meeting notes, voice memos, initial stakeholder discussion.

---

## PRD (Product Requirements Document)

Sections, in this order:

1. Product Overview
   - Vision statement
   - Target users
   - Key value proposition
2. User Personas (2–3 primary)
   - Name, role
   - Goals & motivations
   - Pain points
   - How the product helps
3. User Journey Map
   - Key touchpoints
   - Actions at each stage
   - Emotions / pain points
4. Features (detailed, per feature)
   - Name and description
   - User benefit
   - Acceptance criteria (high-level)
   - Priority (MoSCoW)
   - Dependencies
5. User Flows
   - Happy path for primary scenarios
   - Alternative flows
   - Error handling
6. Non-Functional Requirements
   - Performance
   - Security
   - Scalability
   - Usability
7. Technical Considerations
   - Integrations
   - Constraints
   - Suggested approach (high-level)
8. Success Metrics
   - KPIs
   - How they'll be measured
9. Implementation Phases
   - MVP scope
   - Phase 2, 3 …

Source for PRD: BRD + research findings.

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
- Focus on actor–system interaction.

---

## User Story

```
**Title:** [Action] as [Role] to [Benefit]

**Description:**
Brief context (2–3 sentences max):
- Who is the user
- What they want to achieve
- Why it matters

**Acceptance Criteria:**

Functional:
- [ ] Given [context] When [action] Then [outcome]
- [ ] ...

Non-Functional:
- [ ] Performance: [specific metric]
- [ ] Security: [specific requirement]
- [ ] Usability: [specific guideline]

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
- Each story independently deliverable.
- Verify against INVEST: Independent, Negotiable, Valuable, Estimable, Small, Testable.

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
````

## Step 5 - Install tooling

Based on what you detected in Step 1, walk me through the items below. For each one: first check what's already there, then propose the exact commands or file contents, wait for my confirmation, then do it.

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

Do NOT generate custom skills yet. After we've worked together for two or three sessions, offer to analyze our chat history and propose custom skills for the patterns you keep seeing (writing BA documents, generating diagrams, anything project-specific). Generate them only when there's real signal to base them on.

### 5c. Sub-agents

Offer to create `.claude/agents/` with four sub-agent files, each calibrated to a different model based on task difficulty:

- `architect.md` - model: `claude-opus-4-7`. Role: drafts high-level structure for BRDs, PRDs, system designs; reasons about scope and trade-offs. Use when thinking matters more than typing speed.
- `engineer.md` - model: `claude-sonnet-4-6`. Role: fills in detail from an outline, expands sections, generates draft user stories from a feature brief.
- `qa.md` - model: `claude-sonnet-4-6`. Role: reviews artifacts against `formats.md`, runs the INVEST check on every user story, flags implementation details that slipped into BA docs and test cases stuck inside stories.
- `writer.md` - model: `claude-haiku-4-5`. Role: formatting, restructuring, cleanup, polishing tone. Fast and cheap.

Show me the proposed contents of each file before creating. Adapt the role descriptions to my project's domain (from Step 2) - for example, an architect for a healthcare project should mention compliance concerns; for a fintech one, transaction integrity. Don't copy the descriptions verbatim.

### 5d. MCP servers (optional, ask first)

List MCP servers useful for BA work and offer to configure them. Don't install anything without my OK. For each, show me the exact JSON block to add to `~/.claude.json` (user-level) or project-level `.mcp.json`, plus how to authenticate.

Common picks worth offering:

- **Notion** - let the agent write directly into my workspace pages instead of producing markdown I have to paste in. Useful for keeping notes and decisions synced.
- **GitHub** - for personal projects, lets non-Code agents read and write to the same repos Claude Code already sees.
- **Google Calendar** - useful when I want to batch-create events (training plan, project milestones) from a markdown list.

Tell me which ones make sense given my project type from Step 2, and skip the rest.

### 5e. Model defaults

Remind me, in the final summary, of the default I should use for opening shots at new work: `claude-opus-4-7` for hard reasoning tasks (architecture, novel problems), `claude-sonnet-4-6` for everyday editing and expansion, `claude-haiku-4-5` for formatting and quick passes. One Opus run usually beats three Sonnet runs on a hard task, even though it looks more expensive on paper.

**If you are Codex CLI:**

### 5a. Inventory ~/.codex/

Codex CLI does not have a plugin manager. Look under `~/.codex/` and report what's configured (config files, prompts, skills directories if any). The entry point for project-level instructions is `AGENTS.md` in the project root, which you've already created in Step 3.

### 5b. superpowers equivalent

`superpowers` is a Claude Code plugin and doesn't run on Codex CLI directly. Instead, make sure `AGENTS.md` already captures the discipline that plugin enforces - the rules from Step 4 are the minimum: mandatory planning step before action, no implementation details in BA artifacts, INVEST check on every story. If we find a Codex-native equivalent later, we'll add it then.

### 5c. Custom prompts / skills

Do NOT generate anything custom yet. After two or three working sessions, offer to look at what we actually did and propose reusable prompt files under `~/.codex/` (BA document templates, diagram generation, anything that repeats). Generate them with my approval only.

### 5d. MCP servers (optional, ask first)

Codex CLI supports MCP. Offer the same shortlist as the Claude Code section (Notion, GitHub, Calendar) with the Codex-specific config path and JSON format. Don't install without my OK.

### 5e. Model defaults

For opening shots default to `gpt-5.5` on `exhigh` reasoning in fast mode. For polishing and bulk editing, drop to a cheaper tier. Mention this in your final summary.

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
