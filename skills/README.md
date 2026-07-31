# AI BA/PO Playbook Skills Pack

Minimal Agent Skills pack for Case 1 of the AI BA/PO Playbook.

## Skills

- `ba-structured-notes`: turn raw notes into structured notes.
- `ba-prd-draft`: create a compact PRD draft from reviewed structured notes.
- `ba-user-stories`: create 3-5 MVP user stories from a reviewed PRD draft.
- `ba-source-review-gate`: review PRD drafts and user stories against their sources.

## Usage

Install or copy these skill folders into an agent environment that supports Agent Skills. Keep the folders separate. The route depends on the review gate between PRD and stories, so do not collapse the pack into one route skill.

If you download from the Playbook site, each link is that skill's `SKILL.md`, not a full folder archive. Create this layout and save every file as `SKILL.md`:

```text
skills/
|-- ba-structured-notes/SKILL.md
|-- ba-prd-draft/SKILL.md
|-- ba-user-stories/SKILL.md
`-- ba-source-review-gate/SKILL.md
```

Use a project-local `skills/` folder for a portable project pack. Claude Code can also read user-level skills from `~/.claude/skills/`. The optional `agents/openai.yaml` files in this repo provide Codex interface metadata; the skills still work from `SKILL.md` alone.

Prompts remain the portable path for browser chats and tools without skill support. Skills are the agent-native path for folder-based workflows.

---
Canonical source: [AI BA/PO Playbook](https://sazanavets.cc/toolkit/)
Author: [Stepan Sazanavets](https://sazanavets.cc/)
More practical AI for BA/PO: [@psyreq](https://t.me/psyreq)
