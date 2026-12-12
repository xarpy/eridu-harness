---
name: plan-change
description: Produce an executable, dependency-aware plan for a non-trivial software change when sequencing, affected artifacts, verification, or rollback should be decided before editing.
---

# Plan Change

Use this skill for multi-step or higher-risk changes. Skip it when a localized reversible edit can be implemented and verified directly.

## Outcome

Produce a plan in which each step identifies:

- intended outcome;
- affected component or artifact;
- dependency on earlier steps;
- verification signal;
- risk, approval, migration, or rollback when applicable.

## Method

1. Confirm the task contract and any architecture decision.
2. Inspect the smallest sufficient set of relevant artifacts.
3. Map dependencies and choose an order that keeps intermediate states understandable and recoverable.
4. Prefer existing extension points and patterns before introducing new structure.
5. Separate preparation, behavior change, tests, documentation, migration, and cleanup when they have different failure modes.
6. Include explicit verification and stopping conditions.
7. Surface decisions that must be made before execution rather than hiding them inside a step.

## Boundaries

- A plan is not proof of implementation.
- Do not prescribe files or commands that were not verified when inspection is available.
- Avoid ceremonial steps that do not change outcome or reduce risk.
- Architecture or product trade-offs remain with their owners.
