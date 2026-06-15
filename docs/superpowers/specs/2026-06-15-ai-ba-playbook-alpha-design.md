# AI BA Playbook: Alpha - Product Design

Date: 2026-06-15
Status: approved direction, awaiting written-spec review

> ## Addendum (2026-06-15) — landing → learning app, and first-artifact decision
>
> **UX decision (overrides the one-page IA below for the implemented build).** The long landing
> page is a poor learning product. The approved dark Warsaw pixel-art hero is kept as a **cover /
> entry page**. *Start Playbook* transitions into a utilitarian **learning app-shell**: a fixed
> left sidebar (chapters, maturity statuses, progress, language) and a focused reader capped at
> 800px; on mobile, a sticky top bar with an off-canvas menu and a clear next-step action.
> Chapters are non-linear and one click away. `localStorage` persists language, current chapter,
> and completed chapters. Prompts/templates are working blocks with one-click Copy and Download
> .md; long content uses route/scorecard/flow components and disclosures. The dark theme, pixel-art
> identity, fonts, and approved hero are retained; landing-style decorative bulk is removed inside
> the reader. The IA sections below are preserved as the **chapter map** that the app-shell renders.
>
> **First artifact: BRD kept (not user stories).** Gemini (product critic) recommended User Stories
> / a PRD slice as more atomic and easier to validate. Decision: keep **BRD**, because it is the
> artifact that genuinely flows from raw meeting notes and is the *first* step of the measured
> workflow (`Meeting Notes → BRD → Research → PRD → Use Cases → User Stories`); user stories sit at
> the end of that chain and producing them straight from raw notes would contradict the Playbook's
> own "garbage in, garbage out" lesson. Gemini's insight is honored by keeping the User Story
> template + INVEST review checklist prominent in `formats.md` and showing the full chain in BA
> Workflows. The route stays internally consistent: BRD is the produced Alpha artifact; the library
> retains every other format.

## Product Definition

AI BA Playbook: Alpha is an early-access, bilingual public playbook for working Business Analysts and Product Owners who already use AI but do so through disconnected chats, repeated context, and inconsistent outputs.

It shows Stepan Sazanavets' real working system through copyable artifacts, measured workflows, and honest field notes. It does not present itself as a finished methodology or a generic introduction to AI.

The Playbook has a broad long-term map, but Alpha is built around one complete activation route:

> Create an AI-ready project, load real meeting context, produce one review-ready BA artifact, and verify whether the workflow actually helped.

The route should be completable in one 60-90 minute sitting.

## Audience

### Primary User

A mid-to-senior BA or Product Owner who:

- already uses ChatGPT, Claude, Gemini, or similar tools;
- has real meetings, notes, requirements, and artifacts to process;
- repeatedly pastes context into new chats;
- receives verbose or inconsistent AI output;
- wants a reusable working system rather than a prompt collection.

### Explicit Non-Users

- complete AI beginners looking for a general introduction;
- engineers looking for a deep agent-harness or evaluation course;
- people looking only for a large prompt library;
- teams expecting a finished enterprise methodology.

## Positioning

### Name

AI BA Playbook: Alpha

### Short Promise

Turn messy meeting notes into a review-ready BA artifact in one working session, using context you can reuse afterward.

### Supporting Message

Start using AI systematically: create a project workspace, preserve context in files, feed it real work, generate useful BA artifacts, and check whether the output is actually better.

### Alpha Framing

The product must openly show its maturity:

- `Works now`: complete and usable routes and artifacts;
- `Early access`: useful chapters still being expanded or validated;
- `Coming next`: advanced topics shown only as the future product direction.

No section may imply that an untested framework or incomplete capability is mature.

## Product Principles

1. Every core chapter must produce or provide a concrete artifact.
2. Real examples and measured results take priority over abstract advice.
3. The Playbook must link to the original posts, projects, or source material supporting its claims.
4. Russian copy should use Stepan's natural voice, not translated corporate English.
5. English should preserve the same directness and specificity.
6. The Alpha must prioritize activation over completeness.
7. Unfinished work and known failures should be named honestly.

## Information Architecture

### 1. Hero

Purpose: explain the audience, Alpha status, and concrete outcome.

Required elements:

- `AI BA Playbook: Alpha`;
- concise outcome-focused promise;
- visible Early Access label;
- primary CTA: start the working route;
- secondary CTA: browse the full Playbook map.

### 2. Start Here - Works Now

Purpose: deliver the complete Alpha activation route.

The route:

1. Run the init prompt in the recommended default tool.
2. Create the AI-ready project folder.
3. Fill a minimal reusable context pack.
4. Add real meeting notes or a transcript.
5. Produce one review-ready BA artifact.
6. Evaluate the result using five simple checks.

Required artifacts:

- copyable and downloadable init prompt;
- minimal context template;
- one selected artifact template;
- one end-to-end workflow prompt;
- five-check result scorecard.

The default first artifact will be a BRD because it naturally starts from meeting notes and preserves business context. User Stories remain available in the template library and broader workflow chapter.

### 3. Build Your AI Workspace - Early Access

Purpose: explain the reusable system behind the Start Here route.

Topics:

- recommended default tool for the first route;
- short guidance for Codex, Claude Code, and chat-based Projects;
- project folder structure;
- roles of `AGENTS.md`, `CLAUDE.md`, `context.md`, `decisions.md`, and `formats.md`;
- portable context across tools;
- rules learned through use: keep context short, avoid rigid instruction files, separate work and personal environments.

Tool comparison must not block the Start Here route.

### 4. Feed It Real Work - Early Access

Purpose: show how raw inputs become structured project context.

PersonalOS is the primary real workflow example:

```text
voice note / meeting recording / video / PDF / raw note
  -> transcription or extraction
  -> structured summary
  -> decisions, tasks, and knowledge
  -> project context update
  -> BA artifact or next action
```

Alpha fully supports meeting notes or an existing transcript. Voice notes, recorded meetings, videos, and PDFs are demonstrated as real workflows but may remain early-access paths until their instructions are independently testable.

### 5. BA Workflows - Early Access

Purpose: document Stepan's real end-to-end BA workflow and provide copyable prompts.

Core workflow:

```text
Meeting Notes -> BRD -> Research -> PRD -> Use Cases -> User Stories
```

The chapter must include:

- the real prompts used at each stage;
- before-and-after time estimates from the published workflow;
- the measured overall result: approximately 17.5 hours to 5.75 hours;
- warnings about review effort, cognitive load, and context quality.

### 6. AI-Aware Templates - Works Now

Purpose: make the site a literal toolkit rather than a description of one.

Initial copyable and downloadable artifacts:

- complete project initialization prompt;
- `formats.md`;
- BRD template;
- PRD template;
- Use Case template;
- User Story template;
- PlantUML sequence skeleton;
- Mermaid flowchart skeleton;
- AI-aware User Story review checklist.

Templates that have not been verified from source files must not be invented for Alpha.

### 7. Check the Output - Works Now

Purpose: help users determine whether the system provides real value.

The first scorecard contains five checks:

1. How long did the task take before and now?
2. How many correction iterations were required?
3. What errors or missing requirements appeared during review?
4. Did the context survive a new chat or a different agent?
5. Is the result usable by the team without a full rewrite?

This is a lightweight Alpha scorecard, not a mature evaluation framework.

### 8. Agentic BA - Coming Next

Purpose: show the direction of the advanced Playbook without overwhelming the activation route.

Topics may include:

- specifications as executable context;
- reusable skills;
- knowledge connectors and MCP;
- model-to-model consultation and cross-review: Codex can ask Claude, Gemini, or another model to challenge an idea, review an artifact, or inspect code;
- role-based model routing: use one model to create, another to criticize, and a human to make the final decision;
- Shapiro autonomy levels mapped to BA work;
- agent design and evaluation.

Alpha must not teach these as a complete system or claim mature evaluation capability.

The model-to-model consultation pattern is concrete enough to appear in Alpha as a short field note, even though the broader Agentic BA chapter remains Coming Next. It should explicitly show that:

- a primary agent can open or invoke another AI for an independent opinion;
- a free or already-available model such as Gemini can be useful as a product critic;
- Claude and Codex can review each other's work;
- the second model receives a focused review prompt, not vague permission to redesign everything;
- the human compares opinions and owns the decision.

### 9. Real Cases and Field Notes - Early Access

Purpose: prove the approach through honest, specific examples.

Initial cases:

- PersonalOS: raw inputs and voice-driven work becoming durable context and actions;
- Kesha: an autonomous content pipeline, dated experiments, weak evaluation tooling, and unlogged cost;
- CV Hero: moving from prototype to deployed product, then finding a broken viral loop, early email gate, and missing analytics.
- AI BA Playbook itself: Codex used Claude Opus for product/content review and Gemini as a skeptical product critic; Gemini challenged the first artifact and onboarding friction before implementation continued.

Each case must state:

- what was built;
- what worked;
- what failed or remained missing;
- what changed afterward;
- links to the relevant public material where available.

### 10. Curated Resources

Purpose: provide a short, maintained list of source material.

Resources must be personally used, reviewed, or directly relevant. Avoid a large undifferentiated link collection.

### 11. Keep in Touch

Purpose: connect the Playbook to Stepan's broader work.

Links:

- Telegram channel and relevant posts;
- portfolio;
- LinkedIn materials where published;
- dated Playbook changelog or update note.

## Content Status Model

Every major section must display one of:

- `Works now`;
- `Early access`;
- `Coming next`.

Every time-sensitive tool recommendation must include a reviewed date.

Every quantitative claim must link to or name its source.

## Interaction Design

Alpha remains a static bilingual website.

Required interactions:

- RU/EN language switch;
- copy-to-clipboard for core prompts and templates;
- downloadable Markdown artifacts;
- clear chapter navigation;
- visible content maturity labels;
- expandable long artifacts to keep the page readable.

An interactive workspace generator is deferred. The init prompt already asks the necessary questions and customizes the setup.

## Visual Direction

Retain the approved dark pixel-art Warsaw office hero and the current overall visual identity.

The page should feel like an evolving technical field notebook, not a corporate methodology portal:

- use the existing hero as the visual anchor;
- show real file trees, workflow chains, prompts, and scorecards;
- use status labels to communicate Alpha maturity;
- avoid invented standard codes and decorative framework diagrams without evidence.

## Source Material

Primary sources for Alpha:

- published posts 89, 126, 129, 156, 195, 197, 200, 238, 251, and 257;
- `PSYREQ/MATERIALS/sources/ai-context.md`;
- `personal-os-linkedin-series/03_init_prompt.md`;
- `personal-os-linkedin-series/02_linkedin_longread.md`;
- PersonalOS profile, memory, project index, workflows, and portable skills;
- June 2026 project reviews for PersonalOS, Kesha, CV Hero, and the portfolio;
- reviewed PersonalOS inbox notes about spec-driven development and BA products.

## Alpha Scope

### Must Be Complete

- new truthful positioning and chapter map;
- complete Start Here route;
- init prompt copy and download;
- minimal context pack;
- meeting-notes-to-BRD workflow;
- BRD template;
- five-check scorecard;
- real source links;
- honest status labels;
- bilingual core route.

### May Be Partial

- complete BA workflow library;
- all template translations;
- extended PersonalOS ingestion instructions;
- complete tool-selection guide;
- all real-case writeups.

### Deferred

- interactive prompt or workspace generator;
- accounts, saved progress, or backend;
- automated transcription or file upload;
- full agentic workflow course;
- mature eval framework;
- paid product features.

## Success Criteria

Alpha is successful when a visitor can:

1. identify within one screen whether the Playbook is for them;
2. start without first comparing every AI tool;
3. create an AI-ready project using the provided prompt;
4. load real notes into a reusable context setup;
5. produce a BRD using the supplied workflow and template;
6. score the result using the five checks;
7. understand which parts are proven, experimental, or planned.

The primary activation event is:

> The visitor keeps the generated artifact and the project folder for future work.

## Content Exclusions

Remove or avoid:

- invented framework codes such as `OBS-01` through `SAFE-06`;
- generic workflows without a concrete artifact;
- descriptions of templates without the templates themselves;
- unsupported claims of mature evaluation capability;
- broad RAG, embeddings, model-serving, or agent theory without a real Stepan example;
- polished case-study slogans that hide specific failures;
- untranslated corporate English presented as Russian voice;
- uncited claims that the Playbook is based on real work.

## Validation

Before Alpha is presented as usable:

1. Run the init prompt from a clean folder using the recommended default tool.
2. Complete the Start Here route with a realistic sample transcript.
3. Verify every copy and download action.
4. Confirm the resulting BRD follows the supplied template.
5. Test the route in Russian and English.
6. Confirm every quantitative or project claim against its source.
7. Request content and design review from Claude Opus after implementation.
