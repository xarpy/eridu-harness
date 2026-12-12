# Security and governance

This directory governs the Eridu core, adapters, consumer projects, and multi-agent execution.

| Artifact | Purpose |
| --- | --- |
| `threat-model.md` | assets, trust boundaries, threats, and controls |
| `policy.md` | risk, approvals, untrusted content, secrets, retention, exceptions, and incidents |
| `permissions.md` | capability ceiling by professional and action class |
| `evals.json` | machine-readable adversarial cases |

## Ownership

- The human authorizes accepted risk, exceptions, and high-impact actions.
- Enki classifies the flow, applies gates, and records approvals.
- Mushdamma models threats in architecture and trust boundaries.
- Shamash independently reviews controls and issues a verdict.
- Every owner respects scope, permission, language policy, and evidence requirements.

Eridu does not define a separate security professional in this release. The need will be reevaluated from eval evidence and real use.
