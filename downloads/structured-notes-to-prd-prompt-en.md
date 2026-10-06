# Structured Notes to PRD Draft Prompt

Use this after the structured notes pass **and after the human checkpoint**: you should have already reviewed the Contradictions and Open questions sections, discussed unresolved items with stakeholders or recorded them as explicitly open, and updated `decisions.md` with any decisions made. If you skipped that step, do it now before running this prompt. The goal is a compact PRD draft for one useful MVP flow, not a giant document.

---

Read `context.md`, `decisions.md`, `formats.md`, and the structured notes.

Create a PRD draft for the smallest useful product increment.

Rules:
- Use the structured notes as the source of truth.
- Do not resolve open questions by guessing. Contradictions and unresolved items from structured notes must appear explicitly in "Open questions before build"; do not silently decide them.
- Keep assumptions explicit.
- Keep implementation details out.
- Keep the slice short enough for a product owner and BA to review in one pass.

**Where it goes:** agent in the project folder - read the files I name below and save the draft to `artifacts/prd/` as `YYYY-MM-DD-short-name.md`. Browser chat - I paste the structured notes below; return the draft so I can save it.

**When the draft is ready:** stop and remind me to run the source review gate prompt before moving to user stories. Do not review your own draft in this pass: the gate runs separately, in a fresh chat or with the `ba-source-review-gate` skill.

Output format:

1. `Product overview`
2. `Target users`
3. `Problem`
4. `Key value`
5. `MVP scope`
6. `Out of scope`
7. `Feature requirements`
8. `Non-functional requirements`
9. `Dependencies`
10. `Success metrics`
11. `Open questions before build`
12. `Traceability notes`
    - Link important PRD statements back to facts, decisions, or assumptions from the structured notes.

===== PASTE STRUCTURED NOTES BELOW =====
<agent: the file path in artifacts/structured-notes/ - chat: paste the structured notes here>

---
Canonical source: [AI BA/PO Playbook](https://sazanavets.cc/toolkit/)
Author: [Stepan Sazanavets](https://sazanavets.cc/)
More practical AI for BA/PO: [@psyreq](https://t.me/psyreq)
