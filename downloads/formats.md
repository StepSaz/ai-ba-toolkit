# Artifact Formats

Rules that apply to every artifact:
- No implementation details in BA artifacts. Implementation is for engineers.
- No test cases inside user stories. Test cases are a separate step.
- Use Given-When-Then for acceptance criteria where it fits.
- Always include at least one non-functional requirement per user story.

---

## BRD (Business Requirements Document)

Sections, in this order:

1. Executive Summary
2. Business Objectives
3. Problem Statement
4. Proposed Solution (high-level only)
5. Scope (In / Out)
6. Stakeholders
7. Success Criteria
8. Assumptions and Constraints
9. Next Steps

Source for BRD: meeting notes, voice memos, initial stakeholder discussion.

---

## PRD (Product Requirements Document)

Sections, in this order:

1. Product Overview
   - Vision statement
   - Target users
   - Key value proposition
2. User Personas (2–3 primary)
   - Name, role
   - Goals & motivations
   - Pain points
   - How the product helps
3. User Journey Map
   - Key touchpoints
   - Actions at each stage
   - Emotions / pain points
4. Features (detailed, per feature)
   - Name and description
   - User benefit
   - Acceptance criteria (high-level)
   - Priority (MoSCoW)
   - Dependencies
5. User Flows
   - Happy path for primary scenarios
   - Alternative flows
   - Error handling
6. Non-Functional Requirements
   - Performance
   - Security
   - Scalability
   - Usability
7. Technical Considerations
   - Integrations
   - Constraints
   - Suggested approach (high-level)
8. Success Metrics
   - KPIs
   - How they'll be measured
9. Implementation Phases
   - MVP scope
   - Phase 2, 3 …

Source for PRD: BRD + research findings.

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
- Focus on actor–system interaction.

---

## User Story

```
**Title:** [Action] as [Role] to [Benefit]

**Description:**
Brief context (2–3 sentences max):
- Who is the user
- What they want to achieve
- Why it matters

**Acceptance Criteria:**

Functional:
- [ ] Given [context] When [action] Then [outcome]
- [ ] ...

Non-Functional:
- [ ] Performance: [specific metric]
- [ ] Security: [specific requirement]
- [ ] Usability: [specific guideline]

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
- Each story independently deliverable.
- Verify against INVEST: Independent, Negotiable, Valuable, Estimable, Small, Testable.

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
