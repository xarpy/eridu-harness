# Canonical agent checks

| ID | Rule | Gate |
| --- | --- | --- |
| `AG-001` | parseable frontmatter and canonical fields | blocking |
| `AG-002` | unique ID matching the filename | blocking |
| `AG-003` | referenced constitution and contracts resolve | blocking |
| `AG-004` | no host-specific discovery path, tool, or subagent mechanism in the core | blocking |
| `AG-005` | activation, exclusion, input, method, limits, result, and fallback sections | blocking |
| `AG-006` | semantic capabilities are declared | blocking |
| `AG-007` | no heartbeat or absolute output format competes with the constitution | blocking |
| `AG-008` | specialist handoffs return through Enki in orchestrated sessions | blocking |
| `AG-009` | `Skill routing` section and matching metadata | blocking |
| `AG-010` | every routed skill exists | blocking |
| `GATE-001` through `GATE-008` | decision, capability, and handoff validators reject invalid dispatch | blocking |

The automated runner verifies all six definitions, their canonical English sections, references, host neutrality, semantic capability, Enki return path, and skill resolution. Behavioral status remains `candidate` until the relevant evals pass in a controlled host.
