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

Keep `skills/` in the project as the one canonical copy, then ask your agent to install the skills from `skills/` for itself: it links them to where its tool looks - `.agents/skills/` for Codex and Cursor, `.claude/skills/` for Claude Code - and copies them where a link does not work. For every project at once, the same goes into `~/.agents/skills/` or `~/.claude/skills/`. The optional `agents/openai.yaml` files in this repo provide Codex interface metadata; the skills still work from `SKILL.md` alone.

Prompts remain the portable path for browser chats and tools without skill support. Skills are the agent-native path for folder-based workflows.

---
Canonical source: [AI BA/PO Playbook](https://sazanavets.cc/toolkit/)
Author: [Stepan Sazanavets](https://sazanavets.cc/)
More practical AI for BA/PO: [@psyreq](https://t.me/psyreq)
