# Demo User Stories: Self-Service Refund

Source: `demo-prd-draft.md` + `demo-structured-notes.md`.

## User stories

### Story 1 - Submit refund request

**Title:** Request a refund as a customer to avoid opening a support ticket

**Description:**
An existing customer wants to request a refund for a recent order through the web flow. This reduces manual support back-and-forth and gives the customer a clear next step.

**Acceptance Criteria:**

Functional:
- [ ] Given I am an eligible customer with a recent order When I start a refund request Then I can submit the request from the web flow.
- [ ] Given my request is submitted When the flow completes Then I receive a visible confirmation and refund reference.
- [ ] Given eligibility cannot be confirmed from the available policy When I try to submit Then the flow does not promise approval and shows the next review step.

NFR reference (optional):
- [ ] Usability: confirmation text clearly explains what happens next.
- [ ] Reliability: a submitted request remains visible after page refresh.

**Edge Cases:**
- What if the order is outside the legal refund window?
- What if the customer submits the same order twice?

**Dependencies:**
- Depends on confirmed refund eligibility rules.

**Priority:** Must

**Story Points:** 5

### Story 2 - Track refund status

**Title:** Track refund status as a customer to avoid repeated follow-up messages

**Description:**
A customer wants to see the latest refund status after submitting a request. This should reduce "where is my refund?" tickets.

**Acceptance Criteria:**

Functional:
- [ ] Given I submitted a refund request When I open the refund status view Then I can see the latest status.
- [ ] Given the request needs finance approval When I check the status Then I can see that review is pending without seeing internal finance details.
- [ ] Given the request is completed When I check the status Then I can see the completion state.

NFR reference (optional):
- [ ] Usability: status labels are understandable without support explanation.

**Edge Cases:**
- What if status is temporarily unavailable?

**Dependencies:**
- Depends on defined customer-facing statuses.

**Priority:** Must

**Story Points:** 3

### Story 3 - View refund request as support

**Title:** View refund request status as a support agent to answer customer questions faster

**Description:**
A support agent needs to find the latest refund request status and reference ID when a customer contacts support. This helps avoid manual investigation.

**Acceptance Criteria:**

Functional:
- [ ] Given a customer provides a refund reference When I search for it Then I can see the latest request status.
- [ ] Given a refund is pending finance approval When I view the request Then I can identify that it is waiting for approval.
- [ ] Given the request has an exception When I view it Then I can see that additional handling is needed.

NFR reference (optional):
- [ ] Auditability: support-visible status keeps the request reference and latest state traceable.

**Edge Cases:**
- What if the customer does not know the refund reference?

**Dependencies:**
- Depends on support process for exception handling.

**Priority:** Should

**Story Points:** 3

### Story 4 - Review high-value refund

**Title:** Review high-value refund as finance to keep approval control

**Description:**
Finance needs to review refunds above the configured threshold before they are completed. This keeps high-value refunds from becoming fully automatic without oversight.

**Acceptance Criteria:**

Functional:
- [ ] Given a refund request is above the approval threshold When it is submitted Then it is marked as requiring finance approval.
- [ ] Given I am a finance approver When I review a high-value request Then I can record the required approval decision.
- [ ] Given a decision is made When the customer checks status Then the customer sees the updated state.

NFR reference (optional):
- [ ] Auditability: approval decisions must be traceable.

**Edge Cases:**
- What if the threshold changes before release?

**Dependencies:**
- Depends on finance confirming the final approval threshold.

**Priority:** Must

**Story Points:** 5

## Dependencies and sequencing

1. Confirm policy and threshold decisions.
2. Build customer request submission.
3. Add status tracking.
4. Add finance approval for high-value requests.
5. Add support visibility.

## Open questions

- Are partial refunds in MVP?
- What exact refund eligibility window should the product enforce?
- Which statuses should customers see?
- How should duplicate requests be handled?

## INVEST self-review

- Independent: Story 1 and Story 2 are separable but stronger together.
- Negotiable: Details like status labels and threshold remain negotiable until confirmed.
- Valuable: Each story maps to customer, support, or finance value.
- Estimable: Stories are small enough for rough estimation after policy decisions.
- Small: Partial refunds are intentionally excluded to keep MVP small.
- Testable: Each story has Given-When-Then acceptance criteria.

---
Canonical source: [AI BA/PO Playbook](https://sazanavets.cc/toolkit/)
Author: [Stepan Sazanavets](https://sazanavets.cc/)
More practical AI for BA/PO: [@psyreq](https://t.me/psyreq)
