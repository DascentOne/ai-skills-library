---
name: software-architecture
description: "Use when designing a new system, evaluating architecture options, splitting modules or services, writing architecture decision records, or assessing scalability, reliability, and maintainability trade-offs."
domain: coding
tags: [architecture, system-design, modularity, adr, scalability]
---
# Software Architecture

## Purpose

Design systems whose structure fits the requirements, team, and constraints, with clear boundaries, explicit trade-offs, and decisions recorded so future maintainers understand why.

## When to use

- Starting a new product, service, or major feature.
- A system is hard to change, scale, or deploy independently.
- Choosing between architectural styles: modular monolith, microservices, event-driven, serverless.
- Reviewing a design proposal or writing an ADR.

## Inputs

- Functional requirements and key use cases.
- Quality attributes: scalability, availability, latency, security, compliance, cost.
- Constraints: team size and skills, timeline, existing systems, budget.
- Current architecture diagrams and pain points, if evolving a system.

## Workflow

1. Clarify requirements and rank quality attributes; architecture is driven by the most important ones.
2. Identify domain boundaries and responsibilities. Group code by business capability, not by technical layer alone.
3. Sketch a context diagram (users and external systems) and a container diagram (apps, services, databases, queues).
4. Define module or service boundaries with clear interfaces and ownership of data. Avoid shared databases across independently deployed services.
5. Evaluate options against the ranked attributes. Start with the simplest structure that meets needs, often a modular monolith, and split only when there is a concrete reason.
6. Design for failure: timeouts, retries with backoff, idempotency, circuit breakers, graceful degradation, and backups.
7. Plan data: consistency needs, transactions, caching, migrations, retention.
8. Address cross-cutting concerns: authentication, authorization, observability, configuration, and deployment.
9. Identify risks and run a lightweight review or threat model.
10. Record decisions in ADRs: context, decision, alternatives, consequences.

## Best practices

- Prefer loose coupling and high cohesion; dependencies should point toward stable core logic.
- Keep boundaries enforceable with modules, packages, or lint rules.
- Design for change: isolate third-party dependencies behind adapters.
- Make observability part of the design, not an afterthought.
- Consider operational cost and team cognitive load, not only technical elegance.
- Evolve architecture incrementally with measurable steps.

## Pitfalls

- Choosing microservices for a small team without operational maturity.
- Distributed monoliths: services that must be deployed together.
- Premature generalization and speculative abstractions.
- Ignoring data ownership and consistency.
- Decisions made without recording alternatives and trade-offs.

## Quality checklist

- [ ] Requirements and quality attributes are explicit and ranked.
- [ ] Boundaries and data ownership are clear.
- [ ] The chosen style fits team size and constraints.
- [ ] Failure modes and recovery are designed.
- [ ] Security and observability are addressed.
- [ ] Trade-offs and alternatives are recorded in ADRs.
- [ ] Diagrams match the described design.

## Expected output

Architecture overview with diagrams, component responsibilities, data and integration design, key decisions recorded as ADRs with trade-offs, risks, and an incremental implementation plan.
