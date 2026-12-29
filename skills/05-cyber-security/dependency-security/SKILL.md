---
name: dependency-security
description: "Use when managing security of third-party dependencies and software supply chain: inventory, SBOM, vulnerability scanning, updates, lockfiles, provenance, and remediation of vulnerable packages."
domain: cyber-security
tags: [dependencies, supply-chain, sbom, vulnerability-scanning, patching]
---
# Dependency Security

## Purpose

Keep third-party libraries, packages, and build inputs secure and up to date, with visibility into what software is used and a process to remediate known vulnerabilities.

## When to use

- Setting up dependency scanning in a project or CI.
- Responding to a vulnerability advisory affecting dependencies.
- Auditing supply chain risks before release.
- Establishing update and patch policies.

## Inputs

- Dependency manifests and lockfiles (package-lock.json, poetry.lock, go.sum, Cargo.lock, composer.lock, pom.xml).
- CI/CD configuration and build pipeline.
- Vulnerability scanners and advisory sources (Dependabot, Renovate, npm audit, pip-audit, OSV, GitHub advisories).
- Risk tolerance and compliance requirements.

## Workflow

1. Inventory dependencies, including transitive ones, and generate a Software Bill of Materials (SBOM) in SPDX or CycloneDX format.
2. Use lockfiles and commit them for applications to ensure reproducible builds.
3. Enable automated vulnerability scanning in CI and on a schedule; enable automated update pull requests with Dependabot or Renovate.
4. Triage findings: confirm the vulnerable code is actually used or reachable, assess severity and exposure, and prioritize internet-facing and exploitable issues.
5. Remediate by upgrading to fixed versions, applying patches, replacing unmaintained packages, or applying vendor-recommended mitigations.
6. Test upgrades for compatibility and regressions.
7. Evaluate new dependencies before adoption: maintenance activity, security history, popularity, license, and necessity.
8. Protect against supply chain tampering: verify package integrity with hashes or signatures, use trusted registries, pin CI actions to commit SHAs, and restrict install scripts where possible.
9. Monitor for malicious or typosquatted packages and unexpected dependency changes in reviews.
10. Track remediation SLAs by severity and report status.

## Best practices

- Keep dependencies minimal.
- Update regularly in small batches to reduce upgrade pain.
- Review dependency changes in pull requests.
- Use private registries or proxies with allowlists for enterprises.
- Sign and verify build artifacts.

## Pitfalls

- Ignoring transitive dependencies.
- Blindly applying automated fixes that introduce breaking changes.
- Unmaintained packages with known issues.
- Lockfiles not committed, causing drift.
- Alert fatigue leading to ignored findings.

## Quality checklist

- [ ] Dependencies inventoried and SBOM available.
- [ ] Lockfiles committed.
- [ ] Automated scanning and update PRs enabled.
- [ ] Findings triaged by reachability and severity.
- [ ] Vulnerable dependencies updated or mitigated.
- [ ] Integrity and provenance checks in place.
- [ ] Remediation tracked to closure.

## Expected output

A dependency security report or configuration with inventory, SBOM, scan results, prioritized remediation actions, update automation setup, and supply chain safeguards.
