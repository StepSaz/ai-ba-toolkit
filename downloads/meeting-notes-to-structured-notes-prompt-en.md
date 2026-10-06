# Meeting Notes to Structured Notes Prompt

Use this as the first Early Access workflow step. The goal is not to write the final artifact yet. The goal is to turn messy source material into a source-grounded working layer.

---

Read `context.md`, `decisions.md`, and `formats.md` before you start.

I am giving you raw meeting notes or a transcript. Convert them into structured notes.

Rules:
- Use only the source material and the reusable project context.
- Do not invent answers, names, dates, metrics, or decisions.
- Preserve contradictions instead of resolving them silently.
- Mark assumptions explicitly.
- Keep the output structured enough that a second model can use it without reading the whole transcript again.
- When a fact has a clear source in the notes (speaker name, timestamp, or a direct quote), add a lightweight anchor in parentheses, e.g. (Аня), ("200 tickets per week"), (see slide 3). Skip anchors for obvious context or widely shared statements.

Output format:

1. `Facts from source`
   - Concrete statements supported by the notes.
2. `Decisions`
   - Things the team actually settled.
3. `Assumptions`
   - Things that appear likely but were not confirmed.
4. `Contradictions`
   - Conflicting statements, unclear boundaries, or competing interpretations.
5. `Open questions`
   - Questions a BA should ask before locking scope.
6. `Risks`
   - Product, operational, legal, UX, analytics, or delivery risks.
7. `Scope candidates`
   - Possible MVP items and possible later items.
8. `Candidate requirements`
   - Early requirement statements, still traceable to the notes.
9. `Suggested decisions.md updates`
   - One-line decisions only. Do not update files silently.

Agent in the project folder: read the file I name below and save the result to `artifacts/structured-notes/` as `YYYY-MM-DD-short-name.md`. Browser chat: I paste the notes below; return the result so I can save it.

**Human checkpoint before Step 2 (PRD Draft):**
After reviewing the output above, stop before running the next prompt. Read the Contradictions and Open questions sections. For each open item: decide whether to discuss it with stakeholders, record a provisional decision, or mark it explicitly as "remains open - do not resolve in PRD." Update `decisions.md` with anything you settled. Only then run the Structured Notes → PRD Draft prompt.

===== PASTE MEETING NOTES OR TRANSCRIPT BELOW =====
<agent: the file path, e.g. notes/2026-10-06-kickoff.md - chat: paste the notes here>

---
Canonical source: [AI BA/PO Playbook](https://sazanavets.cc/toolkit/)
Author: [Stepan Sazanavets](https://sazanavets.cc/)
More practical AI for BA/PO: [@psyreq](https://t.me/psyreq)
