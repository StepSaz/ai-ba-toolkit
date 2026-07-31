# Demo Structured Notes: Self-Service Refund

Source: `demo-context.md` + `demo-meeting-notes.md`.

## Facts from source

- Support receives about 200 refund-related tickets per week. (Игорь: "200 тикетов в неделю только на возвраты")
- Payment provider settlement can take 3-5 business days after a refund is initiated. (Игорь: "провайдер иногда возвращает 3-5 рабочих дней")
- The desired first release is web-first. (Аня: "web first")
- Mobile app support was explicitly left out of the first release. (Аня: "mobile не берём")
- Finance wants approval for refunds over a threshold; exact amount not stated yet. (Марта: "выше определённой суммы нужен аппрув")
- Support wants customers to see refund status. (Игорь)
- The team confirmed that a refund eligibility window exists, but not the exact rule. (Марта: "у нас точно есть окно возврата, но я хочу чтобы legal подтвердили конкретное правило")
- Partial refunds were discussed but not settled. (кто-то; Аня later: "скорее надо")
- Legal confirmation is required for the refund window and policy text. (Марта)
- Product wants at least a 30% reduction in refund-related support tickets during the first month after launch; Support considers that direction reasonable but warns that unclear statuses can increase questions. (Аня; Игорь)

## Decisions

- MVP starts with the web customer flow.
- Mobile app flow is out of scope for the first release.
- High-value refunds require finance approval.
- Customer-visible refund status is needed.
- The first success target is refund-ticket reduction, with the stated product target of at least 30% in the first month after launch.

## Assumptions

- The primary target user is an existing customer requesting a refund for a recent order.
- The first release can handle full refunds before partial refunds.
- Support agents need enough visibility to answer "where is my refund?" tickets.
- A refund eligibility window is required, but the exact rule is not confirmed by legal.

## Contradictions

- One stakeholder wanted "almost automatic" refunds, while finance requires manual approval above an unspecified threshold.
- The notes say "maybe partial refunds" and later "partial probably needed"; this is not a confirmed MVP requirement.
- Product named a 30% refund-ticket reduction target, while Support warned that unclear statuses could increase questions instead.

## Open questions

- What exact refund eligibility window is legally valid?
- Are partial refunds in MVP or later?
- What happens when an order is older than the allowed window?
- What refund amount threshold should trigger finance approval?
- Should customers receive email notifications, in-app status, or both?
- How should duplicate refund requests be handled?
- What analytics events define success?
- What exact baseline and reporting window will be used to measure the 30% refund-ticket reduction target?

## Risks

- Legal/policy risk if the refund window is guessed.
- Operational risk if finance approval creates a hidden bottleneck.
- Support risk if status text is too vague and customers still open tickets.
- Scope risk if partial refunds and notifications expand the MVP.
- Analytics risk if the 30% ticket reduction target is claimed without baseline tagging and a clear measurement window.

## Scope candidates

MVP candidates:
- Customer starts a refund request from web.
- System shows refund status.
- Finance approval for high-value refunds.
- Support can see request status and reference ID.

Later candidates:
- Partial refunds.
- Mobile app refund flow.
- Automated customer notifications.
- More advanced refund reason analytics.

## Candidate requirements

- Customers can submit a refund request from the web interface for an eligible order.
- Customers can see the current status of their refund request.
- Refund requests above the configured threshold require finance approval.
- Support agents can find a refund request and its latest status.
- The product must not promise refund eligibility rules until legal confirms the policy.
- Customer-facing status text must not imply instant settlement because provider processing can take 3-5 business days.

## Suggested decisions.md updates

- 2026-06-16 - Refund MVP starts on web - Mobile is explicitly out of scope for the first release.
- 2026-06-16 - High-value refunds require finance approval - Finance asked to review requests above a threshold that still needs confirmation.
- 2026-06-16 - Legal must confirm refund window - The source confirms a window exists, but not the exact rule.
- 2026-06-16 - Track refund-ticket reduction - Product stated a target of at least 30% reduction in refund-related support tickets during the first month after launch.

---
Canonical source: [AI BA/PO Playbook](https://sazanavets.cc/toolkit/)
Author: [Stepan Sazanavets](https://sazanavets.cc/)
More practical AI for BA/PO: [@psyreq](https://t.me/psyreq)
