# Demo Context: Self-service refund

This fictional context pack is intentionally small. It shows the minimum context an AI agent needs before turning raw meeting notes into a BA artifact.

## Goal

Enable customers to request eligible refunds from their account without contacting support, reducing manual support load while keeping finance and legal controls visible.

## Scope

- In scope:
  - Web account self-service refund request flow.
  - Full refunds for eligible orders.
  - Finance approval for high-value refunds if required.
  - Basic status visibility for the customer.
- Out of scope:
  - Native mobile app flow for the first release.
  - Changing payment provider contracts.
  - Automated legal policy decisions without human review.
- Open to confirm:
  - Partial refunds: discussed as potentially important for MVP value, but not yet confirmed.

## Key Constraints

- Refunds must comply with the refund window approved by Legal.
- Finance must be able to audit high-value refunds.
- Existing payment provider integration should be reused where possible.
- Support team needs clear visibility into customer refund status.

## Stakeholders

- Product Owner - Anya - wants a useful MVP that reduces manual support work.
- Support Lead - Igor - wants fewer repetitive refund tickets and clear status visibility.
- Finance Manager - Marta - wants auditability and approval control for risky refunds.
- Legal Reviewer - TBD - must approve refund policy wording and eligibility rules.

## Current State

- What's done:
  - Refunds are currently handled manually through support tickets.
- In progress:
  - Initial discovery for self-service refund flow.
- Next:
  - Align MVP scope, refund window, approval rules, and success criteria.

---
Canonical source: [AI BA/PO Playbook](https://sazanavets.cc/toolkit/)
Author: [Stepan Sazanavets](https://sazanavets.cc/)
More practical AI for BA/PO: [@psyreq](https://t.me/psyreq)
