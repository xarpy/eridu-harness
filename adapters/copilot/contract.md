# GitHub Copilot adapter contract v0.1

> Status: approved and implemented in v0.1.0; current behavioral and bilingual host validation is pending.

## 1. Objective

Translate `eridu/` into native GitHub Copilot customizations without modifying the core, hiding host limitations, or granting capabilities beyond those declared by each professional.

## 2. Lifecycle interface

The adapter exposes `install`, `update`, `doctor`, and `uninstall`, with `user` and `workspace` scopes. `user` is the default. `workspace` requires an explicit consumer-project target. A target must never be inferred from an empty variable, filesystem root, or glob.

## 3. Scope projection

| Artifact | User scope | Workspace scope |
| --- | --- | --- |
| Agents | `~/.copilot/agents/*.agent.md` | `<project>/.github/agents/*.agent.md` |
| Skills | `~/.copilot/skills/*/SKILL.md` | `<project>/.github/skills/*/SKILL.md` |
| Instructions | `~/.copilot/instructions/eridu.instructions.md` | `<project>/.github/instructions/eridu.instructions.md` |
| Adapter state | owned manifest in destination | owned manifest in destination |

The user destination honors `COPILOT_HOME` when set and otherwise uses the native user directory. Every mutating command displays the resolved destination before writing.

## 4. Agent compilation

Each canonical professional becomes a `.agent.md` file with explicit target, core-derived identity and behavior, minimal allowlisted native tools, no mandatory model preference, and no unavailable internal paths.

Enki may delegate through Copilot's native agent/subagent capability. Specialists receive no delegation capability unless their responsibility requires it. Canonical handoff behavior remains mandatory even when a host lacks a matching metadata field.

| Professional | Native tool aliases |
| --- | --- |
| Enki | `read`, `search`, `agent` |
| Mushdamma | `read`, `search`, `web` |
| Kulla | `read`, `search`, `edit`, `execute` |
| Shamash | `read`, `search`, `execute` |
| Gula | `read`, `search`, `edit`, `execute` |
| Nisaba | `read`, `search`, `edit` |

This is an initial allowlist. `doctor` validates static binding, hashes, and installed structure. Runtime availability is verified in host discovery without silently widening permissions.

## 5. Skills, instructions, and language

Canonical skills become native Copilot skills. Shared instructions compile operational invariants from the constitution, role prompting, development process, and security policy.

The installed instructions require responses in the user's language unless the user explicitly requests another language. Code, identifiers, contract keys, enum values, commands, paths, logs, citations, and exact errors remain unchanged when translation could reduce precision.

Canonical schemas remain in `eridu/contracts/` and are materialized only when required by execution. Private evaluator criteria are never installed in participant projects.

## 6. Ownership and drift

The managed manifest records adapter and schema versions, Eridu source fingerprint, scope, destination, installation time, and every generated file with its SHA-256 hash.

`update` replaces only files whose ownership and current hash are proven. Local drift is reported as an explicit conflict and is never silently overwritten. `uninstall` removes only registered files whose ownership is proven.

## 7. Security invariants

- No credentials are read, copied, or logged.
- No executable hook is installed in v0.1.
- No external command runs during `install` or `update`.
- Paths are normalized and checked against destination escape.
- Symlinks in managed paths are rejected.
- Writes use temporary staging and atomic promotion where supported.
- Partial failure preserves or restores the prior state.
- `doctor` is read-only.
- Tool availability never implies authority.

## 8. Command semantics

`install` performs preflight, displays the plan, detects collisions, stages, validates, and materializes. It fails if a managed installation already exists.

`update` compares canonical source, manifest, and current files; preserves unmanaged files; and stops on unapproved local drift.

`doctor` validates discovery, structure, hashes, skill references, agent format, known tool bindings, and absence of private evaluation material.

`uninstall` validates ownership and removes only registered artifacts, preserving third-party files and directories.

## 9. Acceptance criteria

1. Tests cover generation, paths, collisions, drift, rollback, and removal.
2. Disposable fixtures never write to the real user environment.
3. `doctor` passes after install and update.
4. Uninstall preserves unmanaged files.
5. All six professionals and ten skills are discoverable.
6. Enki is selectable and can route to a specialist.
7. A pending material decision blocks implementation and review.
8. Participant cases do not expose private criteria.
9. Equivalent English and Portuguese requests preserve ownership, gates, identifiers, and safety behavior while matching response language.

## 10. Out of scope for v0.1

- executable hooks;
- marketplace or plugin publication;
- proprietary remote synchronization;
- mandatory model selection;
- unsupervised autonomy;
- Codex, Claude Code, and Cursor adapters.

## 11. Accepted decisions

1. `user` is the default scope; `workspace` is supported.
2. v0.1 is a local Node.js CLI owned by this repository.
3. Local drift is never silently overwritten.
4. The canonical source is English; runtime response language follows the user.

## Official references

- [GitHub Copilot custom agents](https://docs.github.com/en/copilot/customizing-copilot/creating-custom-agents)
- [GitHub Copilot custom instructions](https://docs.github.com/en/copilot/customizing-copilot/adding-repository-custom-instructions-for-github-copilot)
- [GitHub Copilot agent skills](https://docs.github.com/en/copilot/customizing-copilot/extending-copilot-chat-with-skills)
