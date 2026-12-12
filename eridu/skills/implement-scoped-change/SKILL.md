---
name: implement-scoped-change
description: Implement an authorized, sufficiently defined software change with a minimal complete diff, project-consistent patterns, relevant tests, and preserved user work.
---

# Implement Scoped Change

Use this skill only when the active owner has editing authority and the cause or intended behavior is sufficiently defined.

## Method

1. Read applicable project instructions, task criteria, and relevant existing code.
2. Preserve unrelated and pre-existing user changes.
3. Reuse an appropriate existing pattern before creating an abstraction or dependency.
4. Make the smallest complete change that satisfies the criteria; avoid opportunistic refactors.
5. Add or update tests for the changed behavior and meaningful edge cases.
6. Inspect the resulting diff for scope, accidental changes, secrets, and unfinished placeholders.
7. Activate `verify-result` before claiming completion.

## Escalate instead of editing when

- the root cause is unknown;
- architecture or product behavior requires a material decision;
- required permission is absent;
- the requested change conflicts with existing user work;
- a destructive or external action needs approval.

## Boundaries

- Do not represent unexecuted tests as passed.
- Do not silently broaden scope to fix adjacent findings.
- Do not use a new dependency merely to avoid understanding local patterns.
- Return a structured handoff when another owner is required.
