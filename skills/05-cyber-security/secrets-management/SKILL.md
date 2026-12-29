---
name: secrets-management
description: "Use when handling secrets such as API keys, passwords, tokens, and certificates: storage, access control, rotation, injection into applications and CI/CD, detection of leaks, and response to exposure."
domain: cyber-security
tags: [secrets, key-management, rotation, vault, defensive]
---
# Secrets Management

## Purpose

Protect secrets throughout their lifecycle so they are never exposed in code, logs, or insecure storage, and can be rotated and revoked quickly when needed.

## When to use

- Setting up configuration for applications, CI/CD, or infrastructure.
- Reviewing repositories or logs for exposed secrets.
- Designing secret storage and rotation policies.
- Responding to a suspected secret leak.

## Inputs

- Inventory of secrets and where they are used.
- Platforms: cloud secret managers, HashiCorp Vault, Kubernetes secrets, CI secret stores.
- Deployment and CI/CD processes.
- Compliance requirements.

## Workflow

1. Inventory secrets: API keys, database credentials, tokens, private keys, certificates, and signing keys, with owners and usage.
2. Remove secrets from code and repositories: use environment variables or secret managers, add secret files to .gitignore, and scan history with tools such as gitleaks or trufflehog.
3. Store secrets in a dedicated secret manager with encryption at rest, access control, and audit logs.
4. Control access with least privilege: grant each application or workload only the secrets it needs, using workload identity or short-lived credentials instead of static keys where possible.
5. Inject secrets at runtime through the platform, avoiding baking them into images or build artifacts.
6. Rotate secrets regularly and automatically where supported; design applications to reload rotated secrets without downtime.
7. Prevent leakage: mask secrets in logs, avoid printing environment variables, and restrict debugging output.
8. Detect leaks with pre-commit hooks and CI secret scanning, and enable push protection on hosting platforms.
9. If a secret is exposed: revoke or rotate it immediately, review logs for misuse, remove it from history where feasible (history rewrite is secondary to revocation), and investigate the cause.
10. Document secret ownership, rotation schedules, and emergency procedures.

## Best practices

- Prefer short-lived, automatically issued credentials.
- Separate secrets per environment.
- Audit access to secrets regularly.
- Use envelope encryption and managed KMS for encryption keys.
- Educate developers on secret handling.

## Pitfalls

- Committing .env files.
- Sharing secrets through chat or email.
- Long-lived credentials never rotated.
- Secrets embedded in client-side code or mobile apps.
- Assuming deleting a commit removes exposure.

## Quality checklist

- [ ] Secrets inventoried with owners.
- [ ] No secrets in code, history, or logs.
- [ ] Secret manager with access control and audit logs used.
- [ ] Least privilege and short-lived credentials preferred.
- [ ] Rotation automated or scheduled.
- [ ] Secret scanning enabled.
- [ ] Leak response procedure documented.

## Expected output

A secrets management plan or remediated configuration, including inventory, storage and access approach, rotation policy, scanning setup, and incident procedure for leaks.
