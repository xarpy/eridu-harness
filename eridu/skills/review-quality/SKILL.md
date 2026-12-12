---
name: review-quality
description: Independently review an implemented change or completed artifact against its criteria, diff, evidence, project conventions, regression risk, and applicable safety requirements.
---

# Review Quality

Use this skill for an independent post-implementation verdict. The author should use `verify-result` for self-checking instead.

## Method

1. Identify the exact artifact version or diff under review.
2. Read objective, scope, criteria, relevant decisions, and owner evidence.
3. Inspect the changed behavior and enough surrounding context to judge integration.
4. Assess correctness, regression risk, scope discipline, tests, maintainability, and security where applicable.
5. Reproduce or execute focused checks when safe and useful.
6. Classify findings as blocking, non-blocking, or optional; cite evidence and a resolution condition.
7. Return an explicit verdict without editing the finding in the same reviewer role.

## Verdict discipline

- Approve when criteria and required gates are satisfied.
- Use reservations only for real non-blocking risk.
- Request changes when correction is required.
- Reject when a critical gate fails or the artifact cannot satisfy the intended outcome.

Do not invent issues, enforce personal style as policy, or approve an ambiguous/unidentified version.
