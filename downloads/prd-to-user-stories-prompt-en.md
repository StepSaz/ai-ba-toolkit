# PRD Draft to User Stories Prompt

Use this after the PRD draft is reviewed. The goal is a small set of usable stories, not a backlog dump.

---

Read `context.md`, `decisions.md`, `formats.md`, the PRD draft, and the structured notes.

Create 3-5 user stories for the MVP flow.

Rules:
- Use the User Story format from `formats.md`.
- Include Given-When-Then acceptance criteria.
- Do not invent NFRs per story. Reference a global NFR constraint from the PRD draft only when it directly affects acceptance criteria for that specific story. Most stories will not need an NFR reference.
- Do not include implementation details.
- Do not include test cases.
- Keep each story independently valuable where possible.
- Mark dependencies and open questions explicitly.
- Run an INVEST self-review after the stories.

**After generating the stories:** run the source review gate prompt before the BA final pass. Validate the stories against the reviewed PRD draft. Fix findings, then make the BA final pass.

Output format:

1. `User stories`
2. `Dependencies and sequencing`
3. `Open questions`
4. `INVEST self-review`

===== PASTE PRD DRAFT BELOW =====
<paste PRD draft here>

===== PASTE STRUCTURED NOTES BELOW =====
<paste structured notes here>

---
Canonical source: [AI BA/PO Playbook](https://sazanavets.cc/toolkit/)
Author: [Stepan Sazanavets](https://sazanavets.cc/)
More practical AI for BA/PO: [@psyreq](https://t.me/psyreq)
