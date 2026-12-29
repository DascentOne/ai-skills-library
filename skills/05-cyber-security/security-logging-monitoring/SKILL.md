---
name: security-logging-monitoring
description: "Use when designing or improving security logging, monitoring, alerting, and audit trails to detect suspicious activity, support investigations, and meet compliance, while protecting log data."
domain: cyber-security
tags: [logging, monitoring, detection, siem, audit-trail]
---
# Security Logging and Monitoring

## Purpose

Design logging and monitoring that records security-relevant events, detects suspicious activity early, and supports investigation and compliance, without exposing sensitive data.

## When to use

- Designing logging for a new application or infrastructure.
- Improving detection of authentication abuse, access violations, or anomalies.
- Preparing for incident response readiness or audits.
- Reviewing log quality, retention, or alerting.

## Inputs

- Systems, applications, and security controls in place.
- Threat model and key risks.
- Logging platforms and SIEM (ELK, Splunk, cloud-native tools).
- Compliance and retention requirements.

## Workflow

1. Identify security-relevant events: authentication successes and failures, MFA events, authorization failures, privilege changes, account changes, access to sensitive data, configuration changes, input validation failures, and administrative actions.
2. Define a structured log format (JSON) with consistent fields: timestamp in UTC, event type, actor, source IP, target resource, outcome, and correlation or request ID.
3. Exclude sensitive data: passwords, tokens, session IDs, full payment data, and unnecessary personal data; mask or hash where needed.
4. Centralize logs from applications, servers, identity providers, cloud audit trails, firewalls, and databases into a protected log store.
5. Protect log integrity: append-only or write-once storage, restricted access, and time synchronization.
6. Define retention periods based on policy and regulations.
7. Build detections: repeated failed logins, impossible travel, privilege escalation, unusual data access volumes, new admin accounts, and disabled logging.
8. Configure alerts with severity, routing, and runbooks; tune to reduce false positives.
9. Create dashboards for security posture and trends.
10. Test detections with safe simulations in non-production or authorized exercises, and review alerts and logs regularly.

## Best practices

- Log enough context to investigate without over-collecting.
- Correlate events across systems with IDs.
- Monitor the monitoring: alert if log sources stop sending.
- Align detections with the threat model.
- Document log sources and detection logic.

## Pitfalls

- Logging secrets or personal data.
- Logs stored only locally and lost if a system is compromised.
- Too many noisy alerts causing fatigue.
- Missing timestamps or inconsistent time zones.
- No one responsible for reviewing alerts.

## Quality checklist

- [ ] Security events identified and logged.
- [ ] Structured, consistent log format.
- [ ] Sensitive data excluded or masked.
- [ ] Logs centralized and protected.
- [ ] Retention defined.
- [ ] Detections and alerts configured with runbooks.
- [ ] Detections tested and tuned.

## Expected output

A logging and monitoring design or improvement plan with event catalog, log format, collection and protection architecture, detection rules, alert handling, and retention policy.
