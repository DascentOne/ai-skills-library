---
name: access-control
description: "Use when designing, implementing, or reviewing authentication and authorization: identity, sessions, MFA, RBAC, ABAC, least privilege, access reviews, and preventing broken access control."
domain: cyber-security
tags: [access-control, authentication, authorization, rbac, least-privilege]
---
# Access Control

## Purpose

Ensure that only authenticated and authorized users and services can access resources, applying least privilege and robust identity management across applications and infrastructure.

## When to use

- Designing authentication and authorization for an application.
- Reviewing permissions, roles, or access control bugs.
- Managing user lifecycle, privileged access, or access reviews.
- Implementing MFA or single sign-on.

## Inputs

- User roles, permissions, and resource ownership model.
- Identity providers and authentication methods.
- Application architecture and APIs.
- Compliance requirements.

## Workflow

1. Define the access model: subjects (users, services), resources, actions, and rules. Choose RBAC, ABAC, or relationship-based access control based on complexity.
2. Implement authentication with proven libraries or identity providers; support MFA, especially for administrators; enforce strong password policies aligned with current guidance (length over complexity, breached password checks).
3. Store passwords with strong adaptive hashing (Argon2id, bcrypt, scrypt) and unique salts.
4. Manage sessions securely: random session IDs, secure, HttpOnly, SameSite cookies, expiration, rotation after login, and invalidation on logout.
5. Enforce authorization server-side on every request, including APIs, background jobs, and object-level checks to prevent users accessing others' records.
6. Apply deny-by-default and least privilege; separate duties for sensitive operations.
7. Protect privileged access: just-in-time elevation, separate admin accounts, approval workflows, and auditing.
8. Manage lifecycle: provisioning, role changes, and prompt deprovisioning when users leave or change roles.
9. Conduct periodic access reviews and remove unused permissions.
10. Log authentication and authorization events and monitor anomalies.
11. Test access control with automated tests for each role and negative cases.

## Best practices

- Centralize authorization logic for consistency.
- Use standards such as OAuth 2.0 and OpenID Connect correctly.
- Avoid exposing authorization decisions only in the UI.
- Use short-lived tokens and secure token storage.
- Document roles and permissions.

## Pitfalls

- Insecure direct object references without ownership checks.
- Missing authorization on new endpoints.
- Overly broad roles.
- Orphaned accounts.
- Weak session management.

## Quality checklist

- [ ] Access model defined and documented.
- [ ] Strong authentication and MFA where needed.
- [ ] Passwords hashed securely.
- [ ] Sessions managed securely.
- [ ] Authorization enforced server-side for every resource.
- [ ] Least privilege and privileged access controls applied.
- [ ] Lifecycle and access reviews in place.
- [ ] Access control tests cover roles and negative cases.

## Expected output

An access control design, review, or implementation with roles and permissions model, authentication and session controls, authorization rules, lifecycle processes, and test coverage.
