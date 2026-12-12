# Canonical skill checks

| ID | Rule | Current result |
| --- | --- | --- |
| `SKILL-001` | folder and `name` use the same valid slug | 10/10 pass |
| `SKILL-002` | frontmatter has a discriminating `name` and `description` | 10/10 pass |
| `SKILL-003` | purpose does not claim ownership or permission | 10/10 pass |
| `SKILL-004` | activation and exclusion boundaries are explicit | 10/10 pass |
| `SKILL-005` | no host-specific path, tool, or mechanism | 10/10 pass |
| `SKILL-006` | role-prompt references resolve | 6/6 roles pass |
| `SKILL-007` | positive and negative eval exist per skill | 20 unique IDs pass |
| `SKILL-008` | no scaffold, placeholder, or empty resource | 10/10 pass |

The local validator checks frontmatter, folder identity, host bindings, placeholders, role routing, eval IDs, and catalog overlap. The optional `skill-creator` validator requires PyYAML; Eridu does not install that dependency implicitly. This limitation must remain visible until validated in an approved environment.
