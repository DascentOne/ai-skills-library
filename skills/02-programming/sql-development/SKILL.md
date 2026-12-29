---
name: sql-development
description: "Use when writing, reviewing, or optimizing SQL queries and schemas, including joins, aggregation, window functions, indexes, transactions, migrations, and query plans across PostgreSQL, MySQL, SQL Server, or SQLite."
domain: programming
tags: [sql, databases, queries, indexing, schema-design]
---
# SQL Development

## Purpose

Write correct, readable, and efficient SQL, design sound schemas, and diagnose slow queries using execution plans, while protecting data integrity and preventing injection.

## When to use

- Writing queries for reports, features, or data analysis.
- Designing or changing tables, constraints, and indexes.
- Investigating slow queries or locking issues.
- Reviewing SQL in application code or migrations.

## Inputs

- Database engine and version, since syntax and features differ.
- Schema: tables, columns, types, keys, indexes, and approximate row counts.
- The question or requirement the query must answer.
- Query plans (EXPLAIN or EXPLAIN ANALYZE) for performance work.

## Workflow

1. Restate the required result: grain (one row per what), filters, and expected columns. Check for duplicates introduced by joins.
2. Write the query with explicit column lists, clear table aliases, and JOIN ... ON syntax instead of comma joins.
3. Choose join types deliberately: INNER for matches only, LEFT when unmatched rows must be kept, and put right-table filters carefully to avoid turning LEFT into INNER.
4. Use CTEs to structure multi-step logic, and window functions (ROW_NUMBER, RANK, SUM OVER, LAG) for rankings, running totals, and per-group comparisons.
5. Handle NULLs explicitly with IS NULL, COALESCE, and NULLIF; remember aggregates ignore NULLs and NOT IN with NULLs can return no rows.
6. Aggregate with GROUP BY including all non-aggregated selected columns, and use HAVING for filters on aggregates.
7. For performance, inspect the execution plan: look for sequential scans on large tables, bad row estimates, nested loops over large sets, and sorts spilling to disk.
8. Add or adjust indexes to match filter, join, and order patterns; consider composite index column order and covering indexes.
9. Protect integrity with primary keys, foreign keys, NOT NULL, UNIQUE, and CHECK constraints; use appropriate types (numeric/decimal for money, timestamptz for instants).
10. Wrap multi-step writes in transactions, choose isolation deliberately, and write reversible migrations that are safe on large tables.

## Best practices

- Always use parameterized queries from application code.
- Use sargable predicates: avoid wrapping indexed columns in functions in WHERE.
- Paginate large results with keyset pagination for deep pages.
- Keep naming consistent: snake_case, singular or plural consistently.
- Test queries against realistic data volumes.
- Use transactions and verify affected row counts for updates and deletes; run SELECT first with the same WHERE.

## Pitfalls

- SELECT * in production code and views.
- Accidental cartesian products from missing join conditions.
- Double counting after joining one-to-many tables before aggregating.
- Implicit type conversions preventing index use.
- Long transactions holding locks.
- Migrations that lock large tables during peak hours.

## Quality checklist

- [ ] Query returns the correct grain without duplicates.
- [ ] Joins, NULL handling, and filters are correct.
- [ ] Execution plan reviewed for large tables.
- [ ] Indexes support the query patterns without excess.
- [ ] Constraints enforce data integrity.
- [ ] Writes are transactional and parameterized.
- [ ] Migrations are safe and reversible.

## Expected output

SQL queries, schema definitions, or migrations with explanation of logic, execution plan findings and index recommendations, and notes on engine-specific syntax.
