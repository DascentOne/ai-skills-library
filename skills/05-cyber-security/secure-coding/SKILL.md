---
name: secure-coding
description: "Use when writing or reviewing code for security, applying secure coding principles such as input validation, output encoding, safe APIs, error handling, and least privilege across common languages."
domain: cyber-security
tags: [secure-coding, input-validation, output-encoding, defensive, code-quality]
---
# Secure Coding

## Purpose

Write and review code that resists common security weaknesses by applying defensive principles at every trust boundary, so vulnerabilities are prevented during development rather than found later.

## When to use

- Implementing features that handle user input, files, network requests, or sensitive data.
- Reviewing code for security before merge.
- Establishing secure coding standards for a team.
- Fixing a vulnerability and preventing similar ones.

## Inputs

- Code, language, and frameworks in use.
- Data flows: where untrusted input enters and where it is used.
- Security requirements, compliance needs, and coding standards.
- Known vulnerability classes relevant to the stack (OWASP Top 10, CWE).

## Workflow

1. Identify trust boundaries: HTTP requests, form fields, headers, cookies, uploaded files, message queues, third-party APIs, environment, and database content that originated from users.
2. Validate input on the server side with allowlists: expected type, length, range, format, and allowed values. Reject or normalize invalid input early.
3. Use safe APIs for dangerous operations: parameterized queries or ORM binding for databases, argument arrays instead of shell strings for processes, safe parsers for XML and JSON, and vetted libraries for cryptography.
4. Encode output for its context: HTML body, HTML attributes, JavaScript, CSS, and URLs each need appropriate encoding. Prefer templating engines with automatic escaping.
5. Enforce authorization on every request and object access on the server, not only in the UI.
6. Handle errors safely: fail closed, show generic messages to users, and log details without secrets or personal data.
7. Protect sensitive data: encrypt in transit with TLS, encrypt sensitive data at rest, hash passwords with bcrypt, scrypt, or Argon2, and minimize data collected.
8. Manage resources safely: limit sizes, timeouts, and rates to prevent resource exhaustion.
9. Use language safety features: memory-safe languages or bounds-checked APIs, safe integer handling, and avoiding unsafe deserialization.
10. Add security tests for validation, authorization, and known abuse cases, and run static analysis (SAST) in CI.

## Best practices

- Apply defense in depth; never rely on a single control.
- Keep dependencies minimal and updated.
- Use secure defaults and least privilege for processes and accounts.
- Prefer framework security features over custom implementations.
- Document security assumptions and invariants.
- Keep security-relevant code simple and reviewable.

## Pitfalls

- Trusting client-side validation.
- Blocklists that miss variants instead of allowlists.
- Building queries, commands, or HTML through string concatenation.
- Rolling custom cryptography.
- Detailed error messages revealing internals.
- Disabling security checks for convenience in development and forgetting to restore them.

## Quality checklist

- [ ] All trust boundaries identified and validated server-side.
- [ ] Safe APIs used for queries, commands, and parsing.
- [ ] Output encoded for context.
- [ ] Authorization enforced on every access.
- [ ] Errors handled safely without leaking details.
- [ ] Sensitive data protected and minimized.
- [ ] Security tests and static analysis in place.

## Expected output

Secure code or a secure coding review with findings by location and weakness type, recommended fixes, and secure coding guidelines relevant to the project.
