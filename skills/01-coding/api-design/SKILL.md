---
name: api-design
description: "Use when designing or reviewing REST, GraphQL, or RPC APIs, including resource modeling, naming, status codes, errors, pagination, versioning, and backward compatibility."
domain: coding
tags: [api-design, rest, graphql, versioning, contracts]
---
# API Design

## Purpose

Design APIs that are consistent, predictable, secure, and evolvable, so clients can integrate quickly and the API can change without breaking them.

## When to use

- Creating a new API or adding endpoints to an existing one.
- Reviewing an API proposal or OpenAPI specification.
- Changing an API that already has consumers.
- Designing error formats, pagination, or versioning strategy.

## Inputs

- Use cases and consumers: web, mobile, partners, internal services.
- Existing API conventions and style guide.
- Data model and domain rules.
- Non-functional needs: volume, latency, security, compliance.

## Workflow

1. List consumer use cases and the operations each needs. Design around use cases, not around database tables.
2. Model resources with nouns and consistent plural naming, for example /orders/{orderId}/items. Use HTTP methods by semantics: GET read, POST create or action, PUT replace, PATCH partial update, DELETE remove.
3. Define request and response schemas with explicit types, required fields, formats (ISO 8601 timestamps in UTC), and examples. Write an OpenAPI or schema definition.
4. Choose status codes deliberately: 200/201/204 for success, 400 validation, 401 unauthenticated, 403 unauthorized, 404 not found, 409 conflict, 422 semantic errors, 429 rate limited, 5xx server faults.
5. Define one error format for the whole API, with a stable machine-readable code, human message, and field-level details.
6. Design collections with pagination (cursor-based for large or changing data), filtering, sorting, and sensible default and maximum page sizes.
7. Plan idempotency for retried writes using idempotency keys, and concurrency control with ETags or version fields where updates can collide.
8. Decide versioning (URL path, header, or media type) and compatibility rules: adding optional fields is safe; removing or renaming fields is breaking.
9. Specify authentication, authorization per resource, rate limits, and CORS rules.
10. Review with a consumer: write example client calls before implementation.

## Best practices

- Be consistent: one naming style, one date format, one error shape.
- Return stable identifiers and avoid leaking internal database details.
- Make defaults safe and explicit; document limits.
- Use webhooks or events for long-running operations, returning 202 with a status resource.
- Document every endpoint with examples, errors, and auth requirements.
- Deprecate with headers, docs, and timelines before removal.

## Pitfalls

- Verbs in URLs everywhere, or using GET for actions with side effects.
- Returning 200 with an error body.
- Unbounded list endpoints without pagination.
- Breaking changes shipped without versioning or notice.
- Inconsistent null versus missing field semantics.
- Exposing internal errors or stack traces to clients.

## Quality checklist

- [ ] Resources and operations map to real consumer use cases.
- [ ] Naming, casing, and formats are consistent across the API.
- [ ] Status codes and error format are correct and uniform.
- [ ] Collections are paginated and bounded.
- [ ] Writes that may be retried are idempotent.
- [ ] Versioning and compatibility rules are defined.
- [ ] Auth, authorization, and rate limits are specified.
- [ ] The contract is documented with examples.

## Expected output

An API design or specification (endpoints, schemas, status codes, errors, pagination, versioning, security), example requests and responses, and compatibility notes for existing consumers.
