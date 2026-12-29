# Cyber Security (Defensive)

Strictly defensive security: secure coding, prevention, auditing, hardening, monitoring, and incident response.

This folder is self-contained: you can upload it on its own and every skill inside works independently.

**Scope:** these skills cover defensive security only: prevention, secure coding, auditing of systems you own or are authorized to assess, hardening, monitoring, and incident response. They do not contain exploit code, payloads, attack procedures, or offensive tooling.

## Skills (10)

| Skill | Use it when |
| --- | --- |
| [secure-coding](secure-coding/SKILL.md) | Use when writing or reviewing code for security, applying secure coding principles such as input validation, output encoding, safe APIs, error handling, and least privilege across common languages. |
| [owasp-top-10-prevention](owasp-top-10-prevention/SKILL.md) | Use when preventing or remediating OWASP Top 10 web application risks such as broken access control, injection, cryptographic failures, insecure design, misconfiguration, and vulnerable components, from a defensive perspective. |
| [defensive-code-audit](defensive-code-audit/SKILL.md) | Use when performing a defensive security code review or audit of a codebase you maintain or are authorized to assess, to find weaknesses, classify risk, and recommend remediation. |
| [threat-modeling](threat-modeling/SKILL.md) | Use when identifying and prioritizing security threats to a system during design or review, using approaches such as STRIDE, data flow diagrams, trust boundaries, and risk-based mitigations. |
| [secrets-management](secrets-management/SKILL.md) | Use when handling secrets such as API keys, passwords, tokens, and certificates: storage, access control, rotation, injection into applications and CI/CD, detection of leaks, and response to exposure. |
| [system-hardening](system-hardening/SKILL.md) | Use when hardening servers, containers, cloud resources, operating systems, or application platforms by reducing attack surface, applying secure configuration baselines, patching, and verifying controls. |
| [dependency-security](dependency-security/SKILL.md) | Use when managing security of third-party dependencies and software supply chain: inventory, SBOM, vulnerability scanning, updates, lockfiles, provenance, and remediation of vulnerable packages. |
| [security-logging-monitoring](security-logging-monitoring/SKILL.md) | Use when designing or improving security logging, monitoring, alerting, and audit trails to detect suspicious activity, support investigations, and meet compliance, while protecting log data. |
| [incident-response](incident-response/SKILL.md) | Use when preparing for or handling security incidents: response plans, roles, detection triage, containment, eradication, recovery, communication, evidence preservation, and post-incident review. |
| [access-control](access-control/SKILL.md) | Use when designing, implementing, or reviewing authentication and authorization: identity, sessions, MFA, RBAC, ABAC, least privilege, access reviews, and preventing broken access control. |

## Structure

```
05-cyber-security/
  README.md
  secure-coding/
    SKILL.md
  owasp-top-10-prevention/
    SKILL.md
  defensive-code-audit/
    SKILL.md
  threat-modeling/
    SKILL.md
  secrets-management/
    SKILL.md
  system-hardening/
    SKILL.md
  dependency-security/
    SKILL.md
  security-logging-monitoring/
    SKILL.md
  incident-response/
    SKILL.md
  access-control/
    SKILL.md
```

## Skill format

Each `SKILL.md` starts with YAML frontmatter (`name`, `description`, `domain`, `tags`) followed by: Purpose, When to use, Inputs, Workflow, Best practices, Pitfalls, Quality checklist, and Expected output.
