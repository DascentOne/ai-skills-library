---
name: php-development
description: "Use when writing, reviewing, or modernizing PHP code and projects, including PHP 8 features, Composer, PSR standards, type declarations, security basics, and PHPUnit or Pest tests."
domain: programming
tags: [php, composer, psr, laravel, phpunit]
---
# PHP Development

## Purpose

Write modern, secure, maintainable PHP (8.x) using strict typing, Composer and PSR standards, and framework conventions, with tests and static analysis.

## When to use

- Building or maintaining PHP applications, including Laravel, Symfony, or WordPress plugins.
- Modernizing legacy PHP to PHP 8.x.
- Reviewing PHP for type, error handling, or security issues.
- Setting up Composer dependencies, autoloading, or tests.

## Inputs

- PHP version and framework or CMS context.
- composer.json and autoloading configuration.
- Coding standard in use (PSR-12 or PER-CS).
- Requirements and existing code.

## Workflow

1. Confirm the PHP version and declare strict_types=1 in new files to avoid silent type coercion.
2. Use Composer with PSR-4 autoloading; commit composer.lock for applications.
3. Add scalar, union, nullable, and return type declarations; use typed properties and constructor property promotion for concise classes.
4. Use modern features where clear: enums, readonly properties or classes, match expressions, nullsafe operator (?->), named arguments, and first-class callable syntax.
5. Handle errors with exceptions and specific exception types; configure error reporting for development and avoid displaying errors in production.
6. Separate concerns: controllers thin, business logic in services, data access through repositories or ORM.
7. Use prepared statements with PDO or the ORM query builder for all database queries with user input.
8. Escape output according to context (htmlspecialchars for HTML) and validate input; use password_hash and password_verify for passwords.
9. Follow PSR standards: PSR-12 style, PSR-4 autoloading, PSR-7 HTTP messages, PSR-11 containers, PSR-3 logging where relevant.
10. Test with PHPUnit or Pest; run static analysis with PHPStan or Psalm and formatting with PHP-CS-Fixer or Laravel Pint.

## Best practices

- Prefer strict comparisons (=== and !==) to avoid surprising type juggling.
- Use arrays and objects intentionally; document array shapes with PHPDoc for static analysis.
- Keep configuration in environment variables loaded by the framework, never committed secrets.
- Use dependency injection instead of global state or service locators where the framework supports it.
- Keep WordPress plugin code namespaced or prefixed to avoid collisions, and use hooks and nonces correctly.
- Keep dependencies updated and run composer audit.

## Pitfalls

- Loose comparisons causing authentication or validation bugs.
- SQL built by string concatenation.
- Outputting unescaped user content.
- Relying on deprecated functions or removed features after upgrades.
- Suppressing errors with @.
- Mixing business logic into templates.

## Quality checklist

- [ ] strict_types declared and type hints present.
- [ ] Code follows PSR-12 or PER-CS and passes static analysis.
- [ ] Database access uses prepared statements.
- [ ] Output is escaped and input validated.
- [ ] Composer dependencies are locked and audited.
- [ ] Tests pass with PHPUnit or Pest.

## Expected output

PHP code and Composer configuration using modern PHP 8 idioms, with types, secure data handling, tests, static analysis results, and notes on framework conventions.
