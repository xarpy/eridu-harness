# Canonical agents

> Status: candidates pending full behavioral promotion.
> Constitution: `../constitution.md`.
> Contracts: `../contracts/`.

Composition is defined in `../role-prompting.md`, lifecycle in `../development-process.md`, skills in `../skills/catalog.md`, and security governance in `../security/`.

## Purpose

This directory contains the host-neutral definitions of Eridu's six professionals. Canonical agents do not contain discovery paths, concrete host tool names, or provider-specific subagent mechanisms. Adapters own those translations.

| ID | Name | Ownership |
| --- | --- | --- |
| `enki` | Enki | lifecycle, state, routing, and handoffs |
| `mushdamma` | Mushdamma | architecture and trade-offs |
| `kulla` | Kulla | scoped implementation and tests |
| `shamash` | Shamash | independent review and verdict |
| `gula` | Gula | diagnosis, focused correction, and recovery |
| `nisaba` | Nisaba | documentation and knowledge traceability |

## Interpretation rules

- The constitution takes precedence over role files.
- `required-capabilities` describes semantic capability; adapters map only capabilities the host actually provides.
- Missing capability requires a visible fallback or blocker.
- In coordinated sessions, specialists return handoff requests through Enki rather than invoking peers directly.
- Contracts structure information without requiring raw JSON to be dumped into chat when equivalent state is maintained.
- Persona is a lightweight identity and never changes ownership, safety, language policy, or evidence requirements.
- Role prompts define authority; skills provide conditional procedures and are not loaded as one block.

Static checks are documented in `checks.md` and behavioral cases in `evals.md`. File presence alone does not prove compliance.
