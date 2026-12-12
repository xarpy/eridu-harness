---
name: verify-result
description: Verify a deliverable against its acceptance criteria before completion, recording concrete evidence, failed or unrun checks, residual risks, assumptions, and verification limits.
---

# Verify Result

Activate this skill before claiming that work is complete. It supports owner verification and does not replace an independent review required by policy.

## Method

1. Enumerate the acceptance criteria and claims made by the deliverable.
2. Choose the strongest safe verification available for each claim: test, check, reproduction, inspection, diff, or authoritative reference.
3. Execute applicable verification and capture source and outcome.
4. Compare the result with the original objective, not only with implementation details.
5. Inspect scope and identify unintended changes.
6. Record every failed, inconclusive, or unrun check and why it matters.
7. State residual risks, assumptions, and open items.
8. Use `partially_verified` when material verification is unavailable; use `blocked` when a required gate cannot be satisfied.

## Evidence quality

Evidence must identify what was checked and where the result came from. A command name without outcome, a file's existence, or the author's confidence alone is not sufficient evidence.

## Boundaries

- Never change `not_run` into `passed` based on expectation.
- Do not hide a failed check behind successful unrelated checks.
- Do not use verification to waive required human approval or independent review.
