# Artifact Formats

Rules that apply to every artifact:
- No implementation details in BA artifacts. Implementation is for engineers.
- No test cases inside user stories. Test cases are a separate step.
- Use Given-When-Then for acceptance criteria where it fits.
- NFRs belong at the PRD draft level (Non-functional requirements section) or in a shared Definition of Done. User stories may reference a relevant global NFR constraint when it directly affects acceptance criteria; do not invent one per story.
- Keep traceability to source notes, context, decisions, or the prior approved artifact.

---

## Structured Notes

Use this as the first structured layer after raw meeting notes, voice memos, transcripts, or workshop notes.

Sections, in this order:

1. Facts from source
2. Decisions
3. Assumptions
4. Contradictions
5. Open questions
6. Risks
7. Scope candidates
8. Candidate requirements
9. Suggested decisions.md updates

Rules:
- Do not resolve contradictions silently.
- Mark assumptions explicitly.
- Keep facts separate from interpretations.
- Do not write the final product artifact yet.

Source for Structured Notes: raw notes, transcripts, voice memo transcripts, workshop notes, context.md, decisions.md.

---

## PRD (Product Requirements Document)

For the Early Access route, produce a compact PRD draft for one useful product increment.

Sections, in this order:

1. Product overview
2. Target users
3. Problem
4. Key value
5. MVP scope
6. Out of scope
7. Feature requirements
8. Non-functional requirements (global constraints: performance, security, compliance, reliability; stories reference them when relevant)
9. Dependencies
10. Success metrics
11. Open questions before build
12. Traceability notes

Rules:
- Source the PRD from structured notes plus confirmed research.
- Keep implementation details out.
- Do not close open questions by guessing.
- Keep the slice small enough for review in one pass.

Source for PRD: structured notes, confirmed decisions, research findings.

---

## Use Case

For each use case include:

- UC ID and Name (verb + object)
- Primary Actor
- Secondary Actors (if any)
- Preconditions
- Trigger
- Main Success Scenario (numbered, atomic steps)
- Alternative Flows (referencing which step they branch from)
- Exception Flows (what happens on errors)
- Postconditions
- Business Rules (if applicable)

Rules:
- Steps must be atomic.
- No implementation details.
- Focus on actor-system interaction.
- Use only after the PRD draft is stable enough to need flow detail.

---

## User Story

```
**Title:** [Action] as [Role] to [Benefit]

**Description:**
Brief context (2-3 sentences max):
- Who is the user
- What they want to achieve
- Why it matters

**Acceptance Criteria:**

Functional:
- [ ] Given [context] When [action] Then [outcome]
- [ ] ...

NFR reference (optional - only when a global PRD constraint directly affects this story):
- [ ] [Relevant NFR from PRD Non-functional requirements]

**Edge Cases:**
- What if [scenario]?

**Dependencies:**
- Depends on: [stories / systems]

**Priority:** [Must / Should / Could / Won't]

**Story Points:** [estimate, if you can suggest one]
```

Rules:
- NO implementation details.
- NO test cases.
- Each story independently deliverable where possible.
- Verify against INVEST: Independent, Negotiable, Valuable, Estimable, Small, Testable.

Source for User Stories: reviewed PRD draft plus structured notes for traceability.

---

## PlantUML - Sequence Diagram (skeleton)

```
@startuml
title {Diagram name}

actor User
participant "Frontend" as FE
participant "Backend" as BE
database "DB" as DB

User -> FE: action
FE -> BE: API call
BE -> DB: query
DB --> BE: result
BE --> FE: response
FE --> User: rendered view

@enduml
```

## Mermaid - Flowchart (skeleton)

```
flowchart TD
    A[Start] --> B{Decision}
    B -- Yes --> C[Path 1]
    B -- No  --> D[Path 2]
    C --> E[End]
    D --> E
```

---
Canonical source: [AI BA/PO Playbook](https://sazanavets.cc/toolkit/)
Author: [Stepan Sazanavets](https://sazanavets.cc/)
More practical AI for BA/PO: [@psyreq](https://t.me/psyreq)
