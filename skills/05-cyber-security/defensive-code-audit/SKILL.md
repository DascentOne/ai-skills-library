---
name: defensive-code-audit
description: "Use when performing a defensive security code review or audit of a codebase you maintain or are authorized to assess, to find weaknesses, classify risk, and recommend remediation."
domain: cyber-security
tags: [code-audit, security-review, sast, remediation, defensive]
---
# Defensive Code Audit

## Purpose

Review source code systematically to identify security weaknesses, assess their risk, and recommend fixes, helping maintainers harden their own applications.

## When to use

- Reviewing a codebase before release or after major changes.
- Following up on vulnerability reports or scan results.
- Establishing periodic security reviews.
- Assessing third-party code before adoption, with authorization.

## Inputs

- Source code, configuration, infrastructure as code, and dependency manifests.
- Architecture overview and data flow diagrams.
- Authorization and scope for the audit.
- Existing security requirements and previous findings.

## Workflow

1. Confirm authorization and scope. Define goals, components, and depth of review.
2. Understand the application: entry points, roles, sensitive data, and external integrations.
3. Identify high-risk areas: authentication, session management, authorization checks, input handling, file uploads, cryptography, deserialization, and administrative functions.
4. Review manually in high-risk areas, tracing untrusted data from entry to sensitive operations (sinks) and checking validation, encoding, and authorization along the way.
5. Run automated static analysis tools (for example Semgrep, CodeQL, Bandit, gosec, SpotBugs) and dependency scanners; triage results to remove false positives.
6. Review configuration: secrets in code, debug modes, CORS policies, security headers, cookie flags, and permissions.
7. Review dependencies and build scripts for known vulnerabilities and integrity risks.
8. Classify findings by weakness type (CWE), severity (using CVSS or a qualitative scale), exploitability in context, and impact.
9. Recommend remediation with secure code examples for the fix, and note systemic improvements such as shared validation libraries.
10. Report findings clearly, share securely with maintainers, and verify fixes after remediation.

## Best practices

- Prioritize by risk, not by count of findings.
- Combine automated tools with manual review of business logic.
- Keep audit notes confidential and share through secure channels.
- Track findings to closure.
- Turn recurring issues into coding standards and tests.

## Pitfalls

- Relying only on automated scanners.
- Ignoring authorization and business logic flaws.
- Reporting without actionable remediation.
- Reviewing without understanding data flows.
- Exposing findings publicly before fixes.

## Quality checklist

- [ ] Authorization and scope confirmed.
- [ ] High-risk areas reviewed manually.
- [ ] Automated analysis run and triaged.
- [ ] Configuration and dependencies reviewed.
- [ ] Findings classified by severity and weakness type.
- [ ] Remediation guidance provided.
- [ ] Fixes verified.

## Expected output

A confidential audit report with scope, methodology, findings ranked by severity with locations and weakness types, remediation recommendations, and verification plan.
