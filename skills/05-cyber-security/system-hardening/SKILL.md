---
name: system-hardening
description: "Use when hardening servers, containers, cloud resources, operating systems, or application platforms by reducing attack surface, applying secure configuration baselines, patching, and verifying controls."
domain: cyber-security
tags: [hardening, configuration, containers, cloud-security, patching]
---
# System Hardening

## Purpose

Reduce the attack surface and strengthen the configuration of systems you operate, following recognized baselines, so common misconfigurations and unnecessary exposures are eliminated.

## When to use

- Preparing new servers, containers, or cloud environments for production.
- Reviewing existing infrastructure for insecure defaults.
- Meeting compliance baselines (CIS Benchmarks, vendor guides).
- After incidents or audits revealing misconfiguration.

## Inputs

- Inventory of systems, services, versions, and exposure.
- Applicable benchmarks and organizational policies.
- Current configurations, firewall rules, and IAM settings.
- Maintenance windows and change management process.

## Workflow

1. Inventory assets and services; identify internet-exposed components and administrative interfaces.
2. Remove or disable unnecessary software, services, ports, accounts, and features.
3. Apply patches and updates for operating systems, runtimes, and applications; enable automated security updates where appropriate.
4. Enforce secure authentication: strong passwords or keys, MFA for administrative access, disable root or default accounts, and restrict SSH to keys.
5. Apply least privilege: run services as non-root users, limit sudo, and scope cloud IAM roles narrowly.
6. Configure network controls: firewalls, security groups, private networks, and restrict management access to trusted networks or bastions.
7. Harden application platforms: secure headers, disable debug modes, set secure cookie flags, and configure TLS with modern protocols and ciphers.
8. Harden containers: minimal base images, non-root users, read-only filesystems, dropped capabilities, resource limits, and image scanning.
9. Enable logging, auditing, time synchronization, and file integrity monitoring.
10. Verify with configuration scanning tools and benchmark checks, document changes, and monitor for drift with configuration management or policy as code.

## Best practices

- Use infrastructure as code to apply consistent baselines.
- Test hardening changes in staging to avoid breaking services.
- Keep golden images updated.
- Review exposure regularly with asset discovery.
- Back up configurations before changes.

## Pitfalls

- Default credentials left unchanged.
- Publicly exposed databases or admin panels.
- Hardening that breaks functionality and is then reverted silently.
- Unpatched legacy systems.
- Overly permissive IAM roles.

## Quality checklist

- [ ] Asset inventory and exposure known.
- [ ] Unnecessary services and accounts removed.
- [ ] Patches applied and update process defined.
- [ ] Authentication and access hardened.
- [ ] Network restrictions in place.
- [ ] Containers and platforms configured securely.
- [ ] Logging enabled and drift monitored.

## Expected output

A hardening plan or applied configuration changes with baseline references, before-and-after findings, verification results, and ongoing maintenance recommendations.
