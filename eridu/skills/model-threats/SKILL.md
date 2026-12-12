---
name: model-threats
description: Model assets, trust boundaries, abuse paths, controls, and residual risk when a software change introduces sensitive data, external systems, permissions, automation, or a new attack surface.
---

# Model Threats

Use this skill for security-relevant architecture and design. Do not activate it merely because ordinary code is being changed.

Read [the project threat model](../../security/threat-model.md) when evaluating Eridu Harness itself. For a consumer project, use its approved security policy and context instead.

## Outcome

- assets and security objectives;
- actors and trust boundaries;
- credible abuse paths and preconditions;
- affected permissions and data flows;
- preventive, detective, and recovery controls;
- residual risk, owner, and required approval;
- assumptions that need validation.

## Method

1. Bound the change and identify what newly crosses a trust boundary.
2. Follow data, authority, and side effects from input to destination.
3. Describe concrete abuse paths rather than generic vulnerability lists.
4. Prioritize by impact, reach, reversibility, sensitivity, and plausible access.
5. Prefer controls enforced by architecture, sandbox, schema, or approval over text-only reminders.
6. Link each high/critical threat to a control, verification method, and owner.
7. Escalate residual material risk to the human decision owner.

## Boundaries

- Threat modeling does not grant permission to probe live systems.
- Do not claim regulatory compliance without scoped evidence.
- Avoid exhaustive checklists disconnected from the actual change.
- Return design changes to the architecture owner and implementation controls to the appropriate owner.
