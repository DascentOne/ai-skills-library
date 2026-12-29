---
name: threat-modeling
description: "Use when identifying and prioritizing security threats to a system during design or review, using approaches such as STRIDE, data flow diagrams, trust boundaries, and risk-based mitigations."
domain: cyber-security
tags: [threat-modeling, stride, secure-design, risk-assessment, defensive]
---
# Threat Modeling

## Purpose

Identify what can go wrong in a system early, prioritize threats by risk, and define mitigations, so security is built into design rather than added later.

## When to use

- Designing a new system, feature, or integration.
- Significant architecture changes.
- Preparing for security reviews or compliance assessments.
- After incidents to reassess threats.

## Inputs

- Architecture diagrams, data flows, and component descriptions.
- Data classification and sensitive assets.
- Users, roles, and external dependencies.
- Existing security controls and requirements.

## Workflow

1. Define scope and objectives: which system or feature, and what security goals (confidentiality, integrity, availability, privacy).
2. Decompose the system: draw data flow diagrams with external entities, processes, data stores, data flows, and trust boundaries.
3. Identify assets and their value: credentials, personal data, payment data, business data, availability of services.
4. Identify threats systematically with STRIDE: Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege. Consider attacker goals with attack trees or abuse cases at a conceptual level.
5. Consider threats per element and trust boundary crossing, including insider misuse and supply chain risks.
6. Assess risk: estimate likelihood and impact, using a simple matrix or a scoring method, and consider existing controls.
7. Define mitigations: eliminate, reduce, transfer, or accept risk. Map mitigations to controls such as authentication, authorization, encryption, validation, logging, and rate limiting.
8. Assign owners and track mitigation status.
9. Validate the model with developers, architects, and security stakeholders.
10. Revisit the threat model when the system changes.

## Best practices

- Involve cross-functional team members.
- Keep diagrams understandable and current.
- Focus on realistic threats relevant to the system.
- Record assumptions and accepted risks.
- Use tools like OWASP Threat Dragon or Microsoft Threat Modeling Tool if helpful.

## Pitfalls

- Threat modeling too late, after implementation.
- Generic threat lists not tied to the actual design.
- Ignoring trust boundaries.
- No owners for mitigations.
- Treating the model as a one-time document.

## Quality checklist

- [ ] Scope and assets defined.
- [ ] Data flow diagram with trust boundaries created.
- [ ] Threats identified systematically.
- [ ] Risks assessed and prioritized.
- [ ] Mitigations defined with owners.
- [ ] Model reviewed and scheduled for updates.

## Expected output

A threat model document with scope, data flow diagram, assets, threats by category, risk ratings, mitigations with owners and status, and review schedule.
