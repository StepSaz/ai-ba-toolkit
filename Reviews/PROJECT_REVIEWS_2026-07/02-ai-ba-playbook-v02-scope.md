# AI BA/PO Playbook v0.2 scope - Playbook + Skills Pack

Date: 2026-07-02
Status: reviewed and partially implemented

## Context

Current shipped shape after 2026-07-02 implementation:

- Static bilingual EN/RU playbook.
- Current public maturity: Alpha v0.1; do not switch the public label to Early Access v0.2 yet.
- Core route: workspace setup -> add real notes -> structured notes -> PRD draft -> user stories -> source review gates -> score.
- Source of truth for current state: `README.md`, `docs/current-state.md`, `app.js`, `tests/smoke.mjs`, `AGENTS.md`.
- Stepan approved autonomous implementation using Fable's recommendation on 2026-07-02.

Implementation closed:

- `77a44a8` - first minimal Skills Pack: `ba-structured-notes`, `ba-prd-draft`, `ba-user-stories`, `ba-source-review-gate`.
- `1607843` - Guided lab split across route chapters.
- `f7f456b` - route-complete CTA reusing the single email form and tracking `email-signup`.

Still open:

- validate the skills with real runs before public v0.2 labeling;
- decide how to present or package skill downloads in the UI;
- publish/use the LinkedIn launch/follow-up angle.

Feedback signal:

- Kseniya liked the AI review gate.
- She expected skills for structured notes, PRD, and stories, because the current product exposes prompts.
- Chapter 3 creates sequencing friction: it asks the user to add real notes, but the Guided lab immediately previews later artifacts and download links, so users can jump ahead before reading the detailed chapters.

Working product decision:

- Move from small v0.1 polish to v0.2.
- Define v0.2 as Playbook + Skills Pack.
- Keep prompts as the portable fallback for any LLM.
- Add skills as the agent-native path.

## Recommended v0.2 Scope

P0 scope:

1. Reframe maturity from Alpha v0.1 to Early Access v0.2 only after skills are present locally and linked honestly.
2. Add a Skills Pack surface to the playbook without claiming a mature agentic BA system.
3. Create a first minimal skills pack:
   - `ba-structured-notes`
   - `ba-prd-draft`
   - `ba-user-stories`
   - `ba-source-review-gate`
4. Rework Chapter 3 so its only primary action is: put real notes, transcript, or extracted text into `notes/`.
5. Move the current Guided lab out of Chapter 3 or split it across the relevant chapters.
6. Update smoke tests so the new product contract is explicit.

P1 scope:

1. Add installation or copy instructions for the skills pack.
2. Add skill downloads or a packaged folder, depending on the chosen distribution format.
3. Add EN/RU explanation of prompts vs skills:
   - prompts: portable, works in any capable chat or agent.
   - skills: reusable agent behavior for Codex or Claude Code style workflows.
4. Add one example of when to use the prompt fallback instead of the skill.

P2 scope:

1. Add skill validation notes or forward-test results.
2. Add a scorecard check for whether skills reduced route friction.
3. Add a route-complete CTA that asks users to report whether they used prompts or skills.

## Skills Pack Design

Use four small skills rather than one large skill.

Reason:

- Each step has a different source contract and review boundary.
- Smaller skills are easier to trigger, test, and replace.
- A large BA mega-skill would likely hide the review gates and recreate the "AI does everything" ambiguity the playbook is trying to avoid.

Skill responsibilities:

### `ba-structured-notes`

Use when the user has raw meeting notes, a transcript, or extracted text and needs a source-grounded working layer before PRD work.

Core output:

- facts
- decisions
- assumptions
- contradictions
- open questions
- risks
- scope candidates
- candidate requirements
- suggested `decisions.md` updates

Must not:

- invent names, dates, metrics, or decisions
- resolve contradictions silently
- write the PRD

### `ba-prd-draft`

Use when the user has reviewed structured notes and needs a compact PRD draft for the smallest useful increment.

Core output:

- product overview
- target users
- problem
- key value
- MVP scope
- out of scope
- feature requirements
- non-functional requirements
- dependencies
- success metrics
- open questions before build
- traceability notes

Must not:

- close open questions by guessing
- add implementation details
- move to stories before source review

### `ba-user-stories`

Use when the user has a reviewed PRD draft and structured notes and needs 3-5 MVP user stories.

Core output:

- user stories
- Given-When-Then acceptance criteria
- dependencies
- open questions
- INVEST self-review

Must not:

- write test cases
- add implementation details
- force an NFR into every story

### `ba-source-review-gate`

Use after the PRD draft and after user stories.

Core output:

- Critical / Important / Minor findings
- required changes
- revised artifact
- ready for BA final pass: yes/no

Must check:

- unsupported claims
- ambiguous wording
- unmarked assumptions
- hallucinations
- unresolved contradictions
- missing open questions
- scope creep
- implementation detail
- INVEST and Given-When-Then when reviewing stories

## Guided Lab Decision

Recommended change: move the Guided lab out of Chapter 3.

Preferred structure:

- Chapter 3: Add real notes. Only input preparation and placement in `notes/`.
- Chapter 4: show the raw notes -> structured notes demo excerpt and download.
- Chapter 5: show structured notes -> PRD demo excerpt and download.
- Chapter 6: show PRD -> user stories demo excerpt and download.

Alternative:

- Keep one collapsed "Full demo chain" after Chapter 7 or in reference materials.

Do not keep the current Chapter 3 behavior as-is. It previews later artifacts too early and makes the primary action ambiguous.

## Public Copy Positioning

Suggested promise:

> Early Access v0.2 adds a Skills Pack for the same route. Prompts remain available for any model; skills are the reusable agent-native version for folder-based workflows.

Avoid:

- "agentic BA is ready"
- "automated PRD generation"
- "production-ready BA methodology"
- any claim that skills replace BA review

## Smoke Test Risks

Expected tests to update:

- product maturity check currently expects `Alpha · v0.1` and blocks `Early Access`.
- current docs checks say Alpha route and Guided lab in Add Real Notes.
- Guided lab test expects it to be inside `real-notes`.
- downloads array will need skill package files if they are shipped.
- no em dash or en dash rule remains non-negotiable.
- EN/RU parity must include all skill-pack positioning.

New checks to add:

- v0.2 maturity text appears in EN/RU after skill artifacts exist.
- prompts remain linked after skills are added.
- skills pack files exist and are not empty.
- Chapter 3 no longer contains later-artifact download links.
- source review gate remains repeatable after PRD and after stories.

## Fable 5 Review Prompt

Ask Fable 5 to review:

1. Is v0.2 = Playbook + Skills Pack the right product boundary, or should this remain v0.1 polish?
2. Is it too early to promise skills? If yes, what wording keeps the promise honest?
3. Should the first pack be four skills, fewer skills, or one route skill?
4. Should prompts remain first-class or become fallback only?
5. Where should the Guided lab live?
6. What are the first P0 changes to ship?
7. Which smoke-test contracts should change, and which should stay stable?

Current Fable status:

- Fable was consulted for the route-complete CTA design on 2026-07-02.
- Recommendation used: primary completion CTA should reuse the existing sidebar Netlify email form, share should become secondary, `email-signup` should be tracked only on successful submit with a `source` property.
- A later full-diff Fable review attempt hit the session limit; reset reported for 20:10 Europe/Warsaw.

## Initial Recommendation Before Fable Retry

Proceed with v0.2 planning, but do not change shipped copy to Early Access v0.2 until skill artifacts exist and pass validation.

Initial implementation order after approval:

1. DONE - Create skill artifacts locally and validate them with smoke tests.
2. DONE - Rework Guided lab placement and chapter copy.
3. PARTIAL - Update README and current-state while keeping public maturity Alpha v0.1.
4. DONE - Update smoke tests to lock the new contract.
5. DONE - Run `node tests/smoke.mjs`, `git diff --check`, and browser CTA checks.
6. DONE - Stepan approval was given in chat for Fable-recommended design and autonomous implementation.

## Fable 5 Review Result

Run:

- Date: 2026-07-02.
- Model: Claude Fable 5 through Claude Code.
- Command shape: `claude -p --model fable --effort medium --permission-mode plan --output-format json --no-session-persistence`.
- Result: success after the 14:50 Europe/Warsaw reset.
- Cost: 1.6620169999999999 USD.

Fable confirmed:

- v0.2 = Playbook + Skills Pack is the right direction.
- Skills should not be publicly promised until files exist and pass at least one demo-chain run.
- Four small skills are the right first pack.
- Do not merge PRD and stories because the review gate between them is the core product idea.
- Do not create a route-orchestrator skill yet. That belongs closer to Agentic BA.

Fable corrections to this scope:

- Treat the Chapter 3 / Guided lab fix as independent P0 work that can ship before skills as v0.1.x.
- Keep prompts first-class in public copy. Do not call them fallback. Use: prompts = portable path, skills = agent-native path.
- Skills Pack must not look like Chapter 8 Agentic BA is delivered. Say clearly that skills cover Case 1 steps only.
- Decide distribution format before public copy. Codex and Claude Code have different skill mechanics, so install instructions matter.
- Prefer skill bodies in English only; keep bilingual explanation on the site.
- Do not copy prompt paste markers into skills. Skills should read project files rather than ask users to paste blocks.

Fable recommendation for Guided lab:

- Chapter 3 keeps only the raw input demo and `demo-meeting-notes.md`, plus `demo-context.md`.
- Chapter 4 gets the structured notes demo excerpt and download.
- Chapter 5 gets the PRD demo excerpt and download.
- Chapter 6 gets the user stories demo excerpt and download.
- Do not add a collapsed full chain after Chapter 7 because it creates duplicated content and EN/RU drift risk.

Fable P0/P1/P2:

- P0: Rework Chapter 3, split lab excerpts across Chapters 4-6, update README and smoke tests. This can ship before the skills pack.
- P1: Create the four skill files, run them on the refund demo, choose distribution format, add install instructions, explain prompts vs skills, then update maturity to Early Access v0.2.
- P2: Add scorecard question about skills, route-complete CTA, and forward-test notes.

Additional risks Fable found:

- `AGENTS.md` says `Early Access (v0.1)` while README/current smoke expect Alpha v0.1. Fix this drift during maturity work and include `AGENTS.md` in maturity checks.
- Email capture says Agentic BA is next. If the next visible release is Skills Pack, that copy becomes inaccurate.
- If skills ship as a zip, current download smoke checks will not validate internal files. Prefer source files in the repo plus optional packaging, or add a zip-content check.
