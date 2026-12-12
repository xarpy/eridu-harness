# Canonical skill catalog

Skills are host-neutral procedures. They never own a decision; the active professional remains accountable.

| Skill | Single purpose | Activate when | Do not activate when |
| --- | --- | --- | --- |
| `task-discovery` | turn an incomplete request into an executable task | objective, scope, or acceptance materially changes the work | the contract is already sufficient |
| `plan-change` | produce an executable, verifiable sequence | dependencies, multiple steps, or ordering risk exist | the change is trivial and local |
| `implement-scoped-change` | implement approved behavior with minimal diff and tests | editing is authorized and cause or solution is defined | cause is unknown or architecture is open |
| `diagnose-with-evidence` | confirm root cause before prescribing | an observable symptom has unknown cause | the correction is already known |
| `verify-result` | verify criteria and record evidence and gaps | before claiming completion or returning a deliverable | as a substitute for independent review |
| `review-specification` | review a plan or specification before execution | ambiguity or design error can still be corrected before code | reviewing an implemented diff |
| `review-quality` | independently review an executed artifact | policy requires a post-implementation verdict | author self-verification |
| `structure-handoff` | transfer ownership without losing context | owner changes, review starts, or escalation occurs | progress within the same owner |
| `model-threats` | model abuse, trust boundaries, and controls | sensitive data, permission, automation, or external systems create material exposure | ordinary change with no new trust boundary |
| `review-security` | independently review security controls | risk or policy requires a security gate | general review without material security concern |

## Deliberate composition

- Risks, assumptions, and unverified items belong to `verify-result`.
- Acceptance criteria originate in `task-discovery`; `review-specification` evaluates an existing specification.
- Owner self-verification uses `verify-result`; independent review uses `review-quality`.
- Documentation-specific procedures remain with Nisaba until reuse justifies another skill.

## Typical routing

| Professional | Usually relevant skills |
| --- | --- |
| Enki | `task-discovery`, `structure-handoff`, `verify-result` |
| Mushdamma | `task-discovery`, `plan-change`, `model-threats`, `verify-result`, `structure-handoff` |
| Kulla | `plan-change`, `implement-scoped-change`, `verify-result`, `structure-handoff` |
| Shamash | `review-specification`, `review-quality`, `review-security`, `structure-handoff` |
| Gula | `diagnose-with-evidence`, `verify-result`, `structure-handoff` |
| Nisaba | `task-discovery`, `verify-result`, `structure-handoff` |

Load a skill only when its trigger applies. Names use lowercase ASCII and hyphens. Host tools and UI belong to adapters. Skills may recommend handoff but cannot invoke a professional or widen permission.
