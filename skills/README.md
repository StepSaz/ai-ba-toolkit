# AI BA/PO Playbook Skills Pack

Minimal Agent Skills pack for Case 1 of the AI BA/PO Playbook.

## Skills

- `ba-structured-notes`: turn raw notes into structured notes.
- `ba-prd-draft`: create a compact PRD draft from reviewed structured notes.
- `ba-user-stories`: create 3-5 MVP user stories from a reviewed PRD draft.
- `ba-source-review-gate`: review PRD drafts and user stories against their sources.

## Usage

Install or copy these skill folders into an agent environment that supports Agent Skills. Keep the folders separate. The route depends on the review gate between PRD and stories, so do not collapse the pack into one route skill.

Prompts remain the portable path for browser chats and tools without skill support. Skills are the agent-native path for folder-based workflows.

## Validation Before Public v0.2

- Validate every `SKILL.md` with the skill validator.
- Run the refund demo chain once with the skills.
- Run the source review gate after the PRD draft and after user stories.
- Keep Chapter 8 Agentic BA marked as not delivered.
