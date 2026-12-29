---
name: ci-cd-pipelines
description: "Use when creating, improving, or debugging continuous integration and delivery pipelines: build, test, lint, security checks, artifacts, deployments, environments, and rollback."
domain: coding
tags: [ci-cd, automation, deployment, devops, pipelines]
---
# CI/CD Pipelines

## Purpose

Build reliable pipelines that verify every change quickly, produce reproducible artifacts, and deploy safely with clear rollback, so teams can release often with low risk.

## When to use

- Setting up CI for a new repository or migrating CI systems.
- Pipelines are slow, flaky, or fail for unclear reasons.
- Adding deployment stages, environments, or release automation.
- Improving release safety with approvals, canaries, or rollbacks.

## Inputs

- Repository structure, language, build tool, and test suites.
- CI platform (GitHub Actions, GitLab CI, Jenkins, CircleCI, Azure Pipelines).
- Deployment targets and environments (staging, production, containers, serverless).
- Release requirements: approvals, compliance, downtime limits.

## Workflow

1. Map the delivery path from commit to production: build, unit tests, lint and type checks, integration tests, security scans, artifact, deploy, verify.
2. Trigger CI on every push and pull request; fail fast by running quick checks (lint, unit tests) before slow ones.
3. Make builds reproducible: pin tool and runtime versions, use lockfiles, and build once into an immutable artifact (container image or package) that is promoted across environments.
4. Cache dependencies keyed by lockfile hashes, and parallelize independent jobs.
5. Separate configuration from code: environment variables and secrets from the CI secret store, never committed files.
6. Publish artifacts with version, commit SHA, and build metadata for traceability.
7. Deploy to staging automatically, run smoke tests, then deploy to production with a strategy suited to risk: rolling, blue-green, or canary.
8. Add post-deploy verification and automated rollback or a documented manual rollback.
9. Protect main with required checks, and use environment protection rules for production approvals where needed.
10. Monitor pipeline health: duration, failure rate, flaky tests, and queue time.

## Best practices

- Keep pipelines as code in the repository and review changes like application code.
- Use least-privilege tokens for CI jobs, especially for third-party actions; pin actions to versions or SHAs.
- Quarantine flaky tests and fix them; do not allow retries to hide real failures silently.
- Keep feedback under about 10 minutes for pull requests.
- Use database migrations that are backward compatible so rollbacks are possible.
- Make deployments boring: same artifact, same process, every time.

## Pitfalls

- Building different artifacts per environment, so staging does not match production.
- Secrets printed in logs or exposed to untrusted pull requests from forks.
- Deploying without smoke tests or rollback plan.
- Slow pipelines caused by missing caches or serial jobs.
- Manual steps that are undocumented and error-prone.

## Quality checklist

- [ ] Every PR runs lint, type checks, and tests automatically.
- [ ] Builds are reproducible with pinned versions and lockfiles.
- [ ] One immutable artifact is promoted across environments.
- [ ] Secrets come from the secret store and are masked in logs.
- [ ] Deployments have verification and rollback.
- [ ] Main branch is protected by required checks.
- [ ] Pipeline duration and flakiness are monitored.

## Expected output

Pipeline configuration files, a description of stages and triggers, artifact and versioning strategy, deployment and rollback procedure, and recommendations for speed and reliability.
