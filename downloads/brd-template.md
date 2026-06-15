# [Project/Feature Name] — Business Requirements Document

## 1. Executive Summary
[2-3 параграфа: что, почему, ожидаемый эффект]

## 2. Business Context & Problem Statement
[Текущая ситуация, pain points, возможность]

## 3. Stakeholders
| Role | Name/Team | Interest |
|------|-----------|----------|
| ... | ... | ... |

## 4. Business Requirements
### BR-001: [Название требования]
- **Description:** [Что нужно]
- **Priority:** Must / Should / Could
- **Rationale:** [Почему важно]
- **Success Metric:** [Как измеряем]

## 5. Functional Requirements
[Сгруппировано по feature area или user flow]

## 6. Non-Functional Requirements
**Для AI-систем обязательно:**
- Latency SLA (TTFT, TPS targets at p50/p95/p99)
- Cost per inference (budget per request/session)
- Model serving uptime SLA
- Data privacy для промтов и training data
- Bias/fairness considerations если применимо

## 7. Data Requirements
**Для AI:** training data, vector store contents, prompt templates, evaluation datasets, PII handling в промтах

## 8. Integration Points
[External systems, APIs, third-party services]

## 9. Constraints & Assumptions

## 10. Risks & Mitigations
**AI-специфичные риски:** model hallucination, prompt injection, vendor lock-in, cost overruns, prompt regression при обновлениях модели

## 11. Success Criteria & KPIs

## 12. Appendix
[Diagrams, glossary, references]
