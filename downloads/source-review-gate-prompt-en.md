# Source Review Gate Prompt

Use this gate at least twice in the Early Access route:
1. **After the PRD draft** - before generating user stories. Validate the PRD against structured notes and source material. Fix findings. Then proceed.
2. **After user stories** - before the BA final pass. Validate stories against the reviewed PRD draft.

A fresh chat or a second model works best for each gate run. The gate is artifact-neutral: it works the same regardless of which artifact you are reviewing.

---

Read `context.md`, `decisions.md`, `formats.md`, the source material, and the draft artifact.

Review the draft artifact against the sources. Do not rewrite yet.

Find:
1. unsupported claims - statements not present in context, decisions, notes, or the prior approved artifact.
2. Ambiguity - words or requirements that could be interpreted in multiple ways.
3. Unmarked assumptions - likely but unconfirmed statements.
4. Possible hallucinations - names, numbers, scope, constraints, metrics, or decisions without source evidence.
5. Unresolved contradictions - conflicts the artifact silently resolved.
6. Missing open questions - questions a BA should still ask.
7. Scope creep - content that does not belong to the current artifact.
8. Implementation detail - engineering detail that should be left for delivery planning.
9. User story quality - if the artifact contains stories, check INVEST and Given-When-Then.

Then produce:
- `Review findings` grouped by Critical / Important / Minor.
- `Required changes` as a short checklist.
- `Revised artifact` using only the findings above.
- `Ready for BA final pass: yes/no` with a short reason.

Agent in the project folder: read the files I name below, show me the findings first, and overwrite the draft with the revised version only after I approve. Browser chat: I paste both texts below.

===== PASTE SOURCE MATERIAL BELOW =====
<agent: file paths, e.g. notes/ and artifacts/structured-notes/ - chat: paste the source notes, structured notes, or PRD draft here>

===== PASTE DRAFT ARTIFACT BELOW =====
<agent: the draft file path - chat: paste the draft artifact here>

---
Canonical source: [AI BA/PO Playbook](https://sazanavets.cc/toolkit/)
Author: [Stepan Sazanavets](https://sazanavets.cc/)
More practical AI for BA/PO: [@psyreq](https://t.me/psyreq)
