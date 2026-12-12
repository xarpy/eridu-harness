# Canonical contracts

> Status: canonical Eridu Harness contracts.
> Initial schema version: `0.1.0`.

Contracts make state, handoffs, results, and approvals verifiable without depending on host syntax.

| Contract | File | Primary producer | Primary consumer |
| --- | --- | --- | --- |
| task | `task.schema.json` | Enki or a directly invoked professional | owner, checks, adapters |
| handoff | `handoff.schema.json` | Enki or requesting specialist | Enki and next owner |
| result | `result.schema.json` | professional who performed the stage | Enki, human, reviewer |
| approval | `approval.schema.json` | owner who identifies a controlled action | human approver and executor |

## Rules

- IDs remain stable within the task lifecycle.
- `schema_version` identifies contract semantics, not agent version.
- Role IDs are ASCII: `enki`, `mushdamma`, `kulla`, `nisaba`, `shamash`, `gula`, `human`.
- `extensions` may carry adapter metadata without changing canonical meaning.
- Adapters may render Markdown, YAML, JSON, or UI but must reconstruct required fields.
- Missing values are never invented; essential missing information blocks or returns a handoff.
- `from_role` and `to_role` differ; cross-field validation belongs to checks.
- Every handoff declares `decision_gate` as `none`, `non_blocking`, or `blocking` with stable IDs.
- A pending blocking decision requires task state `awaiting_human`, owner `human`, and no implementation or review dispatch.
- Human responses resolve only explicitly covered decision IDs.
- `independent_required: true` requires `reviewer: shamash`.
- Non-pending approval decisions identify `decided_by`.

## Minimum flow

```text
task
  → owner handoff
  → owner result
  → [human decision gate when blocking]
  → [approval or review handoff when required]
  → review or verification result
  → task state update
```

Incompatible changes require a new schema version and documented migration. Compatible optional additions may increment minor version; equivalent editorial constraints may increment patch after validation.
