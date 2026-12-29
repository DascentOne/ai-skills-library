---
name: performance-optimization
description: "Use when investigating or improving slow code, high latency, low throughput, memory growth, or resource costs, using measurement, profiling, and targeted optimization."
domain: coding
tags: [performance, profiling, latency, optimization, scalability]
---
# Performance Optimization

## Purpose

Improve performance based on evidence: measure first, find the real bottleneck, apply the smallest effective change, and verify the improvement without harming correctness or readability.

## When to use

- Response times, throughput, or resource usage miss targets.
- Users report slowness or timeouts under load.
- Costs for compute, memory, or database grow unexpectedly.
- Planning capacity for expected growth.

## Inputs

- Performance goals or SLOs (for example p95 latency under 300 ms).
- Profiling tools for the stack, metrics, traces, and logs.
- Representative workload, data sizes, and environment.
- Architecture overview: services, databases, caches, queues.

## Workflow

1. Define the metric and target: latency percentiles, throughput, memory, CPU, or cost. Averages hide tail latency; use p95 and p99.
2. Establish a baseline with a realistic workload and data volume, repeated enough to reduce noise.
3. Profile to find where time or memory goes: CPU profiles, allocation profiles, database query stats, traces across services.
4. Identify the dominant bottleneck. Common ones: N+1 queries, missing indexes, chatty network calls, synchronous work that could be async, unnecessary serialization, unbounded data loads.
5. Choose the highest-leverage fix: better algorithm or data structure, caching, batching, pagination, indexing, parallelism, or moving work off the request path.
6. Apply one change at a time and measure again against the baseline.
7. Check correctness and edge cases after optimization, and keep code maintainable.
8. Add monitoring or benchmarks so regressions are detected in CI or production.
9. Stop when the target is met; document trade-offs such as memory for speed or staleness from caching.

## Best practices

- Optimize the algorithm before micro-optimizing syntax.
- Cache with clear invalidation rules and TTLs; measure hit rates.
- Load only needed data: select columns, paginate, stream large files.
- Use connection pooling and keep external calls bounded with timeouts.
- Benchmark with warm-up and multiple runs; beware of compiler optimizations and unrealistic inputs.
- Consider user-perceived performance: progressive loading, optimistic UI, and background processing.

## Pitfalls

- Optimizing without measuring, based on guesses.
- Benchmarking with tiny data sets that hide real bottlenecks.
- Adding caches that serve stale or wrong data.
- Sacrificing readability for negligible gains.
- Ignoring tail latency and focusing only on averages.
- Parallelizing code that becomes slower due to contention.

## Quality checklist

- [ ] Metric and target are defined.
- [ ] Baseline was measured with realistic workload.
- [ ] Bottleneck was identified by profiling.
- [ ] Changes were measured one at a time.
- [ ] Correctness is preserved and tested.
- [ ] Regression detection (benchmarks or monitoring) is in place.
- [ ] Trade-offs are documented.

## Expected output

A performance report with baseline, bottleneck evidence, changes applied, before-and-after measurements, remaining risks, and monitoring or benchmark recommendations.
