# Canonical development process

Eridu uses a risk-proportional lifecycle. Not every task needs every role, but no task may skip required ownership, decision, approval, or evidence gates.

## Lifecycle

```text
intake → ready → working → verified → completed
                   │          ↑
                   ├─ awaiting_human
                   ├─ blocked
                   └─ in_review → changes_requested → working
```

## Stages

### 1. Intake and classification

Enki records the objective, scope, constraints, available evidence, and acceptance criteria. Missing material information activates task discovery. Enki assigns exactly one active owner.

### 2. Architecture or diagnosis when required

Mushdamma owns structural decisions and trade-offs. Gula owns unknown causes and observable failures. Blocking product, architecture, data, risk, or scope decisions return to the human before implementation.

### 3. Planning and implementation

Kulla implements only defined, authorized behavior. Non-trivial changes receive an explicit plan. Implementation remains scoped, preserves user work, adds or updates tests, and records actual commands and results.

### 4. Owner verification

The active owner verifies the claim against acceptance criteria. Missing execution is reported as `not_run` or `partially_verified`, never as success.

### 5. Independent review when gated

Shamash reviews the exact version and returns prioritized findings with evidence. Findings go through Enki to the original owner. Review is proportional and does not become mandatory merely because code is exported.

### 6. Documentation and knowledge

Nisaba updates durable documentation when a change affects use, operation, architecture, contracts, or recurring knowledge. Temporary task state does not enter the knowledge base automatically.

### 7. Completion

Enki confirms contract completeness, verification state, resolved decisions, approvals, remaining risk, and the final communication. `completed` follows `verified`, or explicit human acceptance of allowed partial verification.

## Decision gate

A blocking decision has a stable ID, question, rationale, options, recommendation, impact, and status. Implementation, review, or completion cannot proceed while any blocking decision is pending.

## Approval gate

Approval authorizes a specific effect; it is not a product decision. External writes, destructive actions, secrets, production/shared environments, material cost, persistent automation, and permission elevation require approval immediately before execution.

## Correction limits

The default limit is two cycles for the same unresolved blocker. Further attempts require human direction with history, options, and recommendation.

## Language behavior

Canonical process artifacts use English. User-facing communication follows the user's language unless explicitly overridden. Structured keys, enum values, code, commands, and exact technical evidence remain unchanged.
