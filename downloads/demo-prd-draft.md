# Demo PRD Draft: Self-Service Refund

Source: `demo-structured-notes.md`.

## Product overview

Create a web-first self-service refund flow that lets customers request a refund and track its status without opening a support ticket for every update.

## Target users

- Customer who wants to request a refund for a recent order.
- Support agent who needs to answer refund questions quickly.
- Finance approver who reviews high-value refund requests.

## Problem

Refund requests currently create about 200 support tickets per week. Customers also need clearer expectations because provider settlement can still take 3-5 business days after a refund is initiated. The team needs a guided flow that reduces manual back-and-forth while keeping policy and finance controls visible.

## Key value

Customers get a clearer refund path and status visibility. Support gets fewer repetitive "where is my refund?" tickets. Finance keeps control over high-value requests.

## MVP scope

- Web customer refund request for eligible orders.
- Refund status visible to the customer.
- Finance approval required for refunds above the configured threshold.
- Support-visible refund reference and latest status.
- Policy-sensitive text kept configurable until legal confirms final wording.
- Customer-facing status messaging that explains submission, review, and provider-settlement expectations without promising instant refunds.

## Out of scope

- Mobile app refund flow.
- Partial refunds until the team confirms MVP scope.
- Fully automatic approval for high-value refunds.
- Advanced analytics beyond basic request/status tracking.

## Feature requirements

1. Customers can start a refund request from the web flow for a selected order.
2. Customers can view the latest refund status after submitting a request.
3. Refund requests above the threshold are routed for finance approval before completion.
4. Support agents can locate a refund request by reference and see its latest status.
5. The flow must expose open policy questions instead of hardcoding unconfirmed rules.

## Non-functional requirements

- Usability: the customer should understand whether the request was submitted and what happens next.
- Compliance: eligibility wording must be confirmed by legal before production release.
- Auditability: high-value approval decisions must be traceable.
- Reliability: submitted refund requests must not disappear from customer or support views.

## Dependencies

- Legal confirmation of refund eligibility window and policy text.
- Finance confirmation of the approval threshold.
- Product decision on whether partial refunds are MVP or later.
- Support process for handling exceptions and customer escalations.

## Success metrics

- Refund-related support tickets decrease from the current baseline of about 200 per week, with the stated product target of at least 30% reduction during the first month after launch.
- Repeat support tickets about refund status do not increase after launch; define the tagging rule before measurement.
- Customers can complete the refund request without support involvement for the defined MVP scenario.
- Finance can review high-value requests without losing audit context.

## Open questions before build

- What exact refund eligibility window should the product enforce?
- Are partial refunds included in MVP?
- What statuses should customers see?
- What happens to duplicate refund requests?
- What is the final finance approval threshold?
- What exact ticket baseline and tagging rules will be used to measure the 30% reduction target?

## Traceability notes

- Ticket volume, the 30% ticket-reduction target, and 3-5 business day provider-settlement timing come from the raw notes.
- Web-first and mobile-out decisions come from the meeting conclusion.
- Finance approval comes from the finance stakeholder note.
- Legal dependency comes from the unresolved refund eligibility window discussion.

---
Canonical source: [AI BA/PO Playbook](https://sazanavets.cc/toolkit/)
Author: [Stepan Sazanavets](https://sazanavets.cc/)
More practical AI for BA/PO: [@psyreq](https://t.me/psyreq)
