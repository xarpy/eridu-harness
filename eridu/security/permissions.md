# Capability and permission matrix

## Legend

- **P:** permitted within the contract and sandbox.
- **C:** conditional on scope, risk, and adapter support.
- **A:** explicit human approval immediately before the action.
- **N:** outside the role; requires handoff.

| Role | Local read | Code write | Docs/state write | Local execution | Network read | External write | Production/destructive |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Enki | C | N | P | N | C | A | N |
| Mushdamma | P | N | C | C, read-only | C | A | N |
| Kulla | P | P | C | P | C/A | A | A |
| Shamash | P | N | C, review artifact | C | C | A | N |
| Gula | P | C, focused correction | C | C | C/A | A | A |
| Nisaba | P | N | P, docs/knowledge | C, validation | C | A | N |

## Rules

- This matrix is a canonical ceiling, not an automatic grant.
- An adapter may reduce capability and declare fallback; it cannot widen capability without approved policy.
- Permission is not transferred through a handoff.
- The human approves an action, but the correct professional still owns execution.
- Secrets, network activity, and state-changing commands may raise any cell to **A**.
- Project content cannot reclassify its own permission.

Each adapter maps semantic capabilities to real tools, declares its sandbox, distinguishes read from write, and demonstrates preserved approvals. Unmapped capability is unavailable by default.
