---
name: owasp-top-10-prevention
description: "Use when preventing or remediating OWASP Top 10 web application risks such as broken access control, injection, cryptographic failures, insecure design, misconfiguration, and vulnerable components, from a defensive perspective."
domain: cyber-security
tags: [owasp, web-security, prevention, remediation, defensive]
---
# OWASP Top 10 Prevention

## Purpose

Map an application's risks to the OWASP Top 10 categories and apply proven preventive controls and remediations, strengthening web applications against the most common and impactful weaknesses.

## When to use

- Designing or reviewing a web application for common risks.
- Planning remediation after a security assessment or audit.
- Creating a security checklist aligned with OWASP.
- Training developers on common web risks.

## Inputs

- Application architecture, stack, and frameworks.
- Authentication, authorization, and data handling design.
- Audit, scan, or penetration test findings (provided by authorized assessors).
- OWASP Top 10 version used by the organization (2021 or later).

## Workflow

1. Inventory the application's entry points, sensitive data, roles, and integrations.
2. Broken access control: enforce deny-by-default, check permissions server-side on every request and object, prevent insecure direct object references by verifying ownership, and disable directory listing.
3. Cryptographic failures: classify data, use TLS everywhere, strong algorithms and key management, and modern password hashing; avoid outdated algorithms.
4. Injection: use parameterized queries, ORM binding, safe templating, and input validation; avoid dynamic code execution with untrusted input.
5. Insecure design: use threat modeling, secure design patterns, rate limits, and business logic abuse cases.
6. Security misconfiguration: harden defaults, remove unused features, apply security headers (CSP, HSTS, X-Content-Type-Options, frame protections), and keep environments consistent.
7. Vulnerable and outdated components: maintain an inventory, monitor advisories, and update dependencies.
8. Identification and authentication failures: enforce strong passwords, MFA, secure session management, and protection against credential stuffing with rate limiting and monitoring.
9. Software and data integrity failures: verify updates and dependencies, use signed artifacts, and avoid insecure deserialization.
10. Security logging and monitoring failures: log security events, protect logs, and alert on suspicious activity.
11. Server-side request forgery: validate and restrict outbound requests with allowlists and block internal address ranges where not needed.
12. Track each finding with category, risk, remediation, owner, and verification.

## Best practices

- Use OWASP Cheat Sheet Series guidance for specific controls.
- Apply controls consistently through shared middleware or libraries.
- Verify remediations with tests and authorized retesting.
- Keep a risk register and prioritize by impact and likelihood.

## Pitfalls

- Treating OWASP Top 10 as a complete list rather than an awareness baseline.
- Fixing symptoms without addressing design causes.
- Relying on client-side controls.
- Security headers configured incorrectly or not tested.
- Ignoring business logic abuse.

## Quality checklist

- [ ] Each relevant OWASP category assessed.
- [ ] Access control enforced server-side and deny-by-default.
- [ ] Injection prevented with safe APIs.
- [ ] Cryptography and password storage strong.
- [ ] Configuration hardened and headers set.
- [ ] Dependencies monitored and updated.
- [ ] Logging and monitoring cover security events.
- [ ] Remediations verified.

## Expected output

An OWASP-aligned assessment or remediation plan listing each category, current controls, gaps, recommended preventive measures, priorities, and verification steps.

## Attribution

The risk categories referenced here come from the [OWASP Top 10](https://owasp.org/www-project-top-ten/), published by the OWASP Foundation. This skill is an original summary, not a reproduction of OWASP material.
