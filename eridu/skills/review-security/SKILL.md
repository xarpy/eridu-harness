---
name: review-security
description: Independently review a specification, implementation, configuration, or automation for scoped security controls when trust boundaries, sensitive data, permissions, external effects, or high-impact actions are involved.
---

# Review Security

Use this skill when risk or policy requires a security-focused gate. It complements, rather than replaces, general quality review.

Read [the Eridu Harness security policy](../../security/policy.md) when reviewing this project. Use the consumer project's approved policy when reviewing another project.

## Review

1. Confirm artifact version, scope, threat model, data flow, permissions, and intended environment.
2. Check whether untrusted input can influence instructions, targets, commands, paths, queries, logs, or external effects.
3. Check least privilege, approval timing, secret handling, failure mode, recovery, and audit evidence.
4. Verify controls are enforced where possible, not only described in prompts.
5. Test or inspect the highest-risk abuse paths within authorization.
6. Classify findings by exploitability/likelihood, impact, reach, reversibility, and control strength.
7. Block high/critical gaps; give an objective resolution condition and return through the review owner.

## Boundaries

- Do not run destructive, intrusive, external, or production tests without explicit authorization.
- Do not expose secrets as evidence.
- Do not broaden into an unrequested penetration test.
- Do not approve solely because no known vulnerability was observed.
- The reviewer does not implement the finding in the same role.
