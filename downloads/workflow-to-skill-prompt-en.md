# Prompt: repeated workflow to agent skill

Use this after Case 1, when a task repeats and you keep giving the agent the same corrections. Run it in Codex, Claude Code, or Cursor, inside the project whose files the skill will read. You do not need to prepare a specification first - dictate the messy process and let the agent interview you.

The agent must show a draft and its trigger tests before writing or installing any file.

---

Help me turn a repeated BA workflow into one focused agent skill.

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

Show me the draft and tests first, and do not install or write the skill files until I approve.

---
Canonical source: [AI BA/PO Playbook](https://sazanavets.cc/toolkit/)
Author: [Stepan Sazanavets](https://sazanavets.cc/)
More practical AI for BA/PO: [@psyreq](https://t.me/psyreq)
