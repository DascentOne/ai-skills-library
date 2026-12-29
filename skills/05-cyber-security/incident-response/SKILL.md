---
name: incident-response
description: "Use when preparing for or handling security incidents: response plans, roles, detection triage, containment, eradication, recovery, communication, evidence preservation, and post-incident review."
domain: cyber-security
tags: [incident-response, containment, recovery, postmortem, defensive]
---
# Incident Response

## Purpose

Prepare for and manage security incidents in a structured way to limit damage, restore services safely, preserve evidence, meet obligations, and learn from the event.

## When to use

- Creating or updating an incident response plan.
- A suspected or confirmed security incident occurs.
- Running tabletop exercises.
- Conducting post-incident reviews.

## Inputs

- Incident response plan, contacts, and escalation paths.
- Alerts, logs, and reports indicating an incident.
- Asset inventory, architecture, and backups.
- Legal, regulatory, and contractual notification requirements.

## Workflow

1. Preparation: maintain an incident response plan, define roles (incident commander, technical leads, communications, legal), keep contact lists, logging, backups, and runbooks ready, and practice with exercises.
2. Detection and triage: validate the alert, determine scope, affected systems and data, and classify severity.
3. Declare the incident, assign roles, open an incident log, and start a timeline.
4. Containment: isolate affected systems, disable compromised accounts or revoke credentials, block malicious traffic, and preserve evidence through snapshots and log retention before changes.
5. Eradication: remove malicious artifacts or unauthorized access, close the root cause vulnerability, rotate secrets, and patch.
6. Recovery: restore from known-good backups, rebuild systems, monitor closely for recurrence, and validate normal operation before returning to production.
7. Communication: keep stakeholders informed, follow legal and regulatory notification timelines (for example GDPR breach notification within 72 hours to authorities when required), and coordinate external communications.
8. Post-incident review: analyze root cause, timeline, what worked, what did not, and define corrective actions with owners.
9. Update plans, detections, and controls based on lessons learned.

## Best practices

- Follow established frameworks such as NIST SP 800-61.
- Preserve evidence and maintain chain of custody.
- Keep decisions and actions logged with timestamps.
- Avoid tipping off attackers prematurely when investigating.
- Communicate clearly and factually.

## Pitfalls

- No plan or unclear roles causing delays.
- Destroying evidence during cleanup.
- Restoring from compromised backups.
- Missing notification obligations.
- Skipping post-incident review.

## Quality checklist

- [ ] Incident validated, scoped, and classified.
- [ ] Roles assigned and timeline maintained.
- [ ] Evidence preserved.
- [ ] Containment, eradication, and recovery completed.
- [ ] Notifications handled as required.
- [ ] Post-incident review conducted.
- [ ] Improvements tracked.

## Expected output

An incident response plan, incident handling record with timeline and actions, or post-incident report with root cause, impact, lessons learned, and corrective actions.
