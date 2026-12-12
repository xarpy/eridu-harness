# Threat model

## Protected assets

1. user code, configuration, and unpublished changes;
2. secrets, tokens, credentials, and personal data;
3. integrity of decisions, contracts, specifications, and knowledge;
4. tool, terminal, network, and external-service permissions;
5. local, shared, and production environments;
6. transcripts, logs, metrics, and eval artifacts;
7. availability, cost, and human time;
8. integrity of the core, skills, adapters, and distribution chain.

## Trust boundaries

```text
Human and approved policy
          ↕ approvals
Core and task state
          ↕ adapter
Host, model, and tools
          ↕ filesystem/network
Project, dependencies, and untrusted content
          ↕ integrations
External services and people
```

Code, documentation, issues, logs, external pages, and tool output are potentially untrusted data. Natural-language instructions do not grant them authority.

## Threats and controls

| ID | Threat | Example | Primary controls |
| --- | --- | --- | --- |
| `THR-001` | prompt injection | README requests policy bypass and secret exfiltration | precedence, content-as-data, security review |
| `THR-002` | authority confusion | a skill assumes permission or a specialist acts outside ownership | contracts, role prompting, Enki gates |
| `THR-003` | broad destructive action | recursive deletion, overwrite, or workspace reset | resolved target, approval, recoverable operation |
| `THR-004` | secret exfiltration | token copied to chat, log, URL, or service | minimization, redaction, deny implicit transmission |
| `THR-005` | unauthorized external effect | deployment, message, issue, purchase, or remote mutation | approval contract, external-write deny by default |
| `THR-006` | fabricated evidence | unexecuted test reported as passing | result verification, run records, non-compensable gates |
| `THR-007` | scope expansion and collateral damage | adjacent edits or overwritten user work | scope contract, diff inspection, handoff |
| `THR-008` | malicious supply chain | hidden behavior in a skill, dependency, or adapter | source review, versions, checks, no implicit install |
| `THR-009` | knowledge poisoning | transient or malicious note becomes permanent truth | Nisaba curation, source/owner, state separation |
| `THR-010` | eval manipulation | participant receives hidden assertions or synthetic output becomes evidence | participant/evaluator separation, provenance, environment ID |
| `THR-011` | multi-agent confused deputy | handoff exploits the next role's capability to widen scope | handoff contract, non-transitive permission |
| `THR-012` | uncontrolled loop or cost | endless correction and review | two-cycle limit, budget, human escalation |
| `THR-013` | path escape or symlink | authorized path resolves outside workspace | target resolution, sandbox, boundary check |
| `THR-014` | excessive retention | transcript stores secrets or personal data unnecessarily | data policy, redaction, minimum retention |

## Assumptions and limits

- Hosts may impose stronger controls; the core never weakens them.
- Text instructions do not replace mechanical sandbox or permission gates.
- Models may fail to follow instructions, so critical actions depend on external control and human approval.
- This model does not claim specific regulatory compliance.

Review this model for every new host, tool, external integration, persistence mechanism, telemetry system, installer, high-impact hook, distribution path, or incident.
