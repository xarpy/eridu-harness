# Decision record

This file contains current Eridu Harness decisions only.

## Accepted decisions

### ERIDU-001 — Product

Eridu is a portable development harness with integrated knowledge, not merely a prompt collection and not a standalone runtime in the current phase.

### ERIDU-002 — Audience and distribution

The project serves individual developers and teams. The canonical source lives in its own repository; adapters materialize only what a supported host or consumer project needs.

### ERIDU-003 — Host-neutral core

`eridu/` is canonical. Agents declare professional ownership and semantic capabilities; skills define procedures; contracts structure work; adapters translate to host-native features.

### ERIDU-004 — Professionals

The canonical professionals are Enki, Mushdamma, Kulla, Shamash, Gula, and Nisaba. Each has exclusive ownership boundaries, skill routing, and coordinated return through Enki.

### ERIDU-005 — Role prompting and skills

Role prompting defines who decides, when to act, limits, and expected result. Skills define how recurring procedures are performed. Enki selects the professional; the professional selects the procedure; the human authorizes impact; the adapter materializes capabilities.

### ERIDU-006 — Supervision

The initial operating mode is supervised. Pending material decisions block implementation and review. External, destructive, sensitive, persistent, or high-impact actions require explicit human approval.

### ERIDU-007 — Security and evidence

Least privilege, untrusted-content handling, participant/evaluator separation, complete handoffs, and non-fabricated evidence are product requirements.

### ERIDU-008 — Eridu-only product

Eridu is the only product considered. Definitions, names, baselines, comparison adapters, and reports from previous systems are not tracked or published.

### ERIDU-009 — Release comparison

The eval framework compares `baseline` and `candidate` releases of Eridu itself. These labels never represent separate agent families.

### ERIDU-010 — Adapter sequence

Adapters are independent gated phases: GitHub Copilot, Codex, Claude Code, Cursor, then cross-host portability. A later adapter cannot compensate for gaps in an earlier one.

### ERIDU-011 — Copilot state

Copilot adapter v0.1 supports user and workspace scopes with `install`, `update`, `doctor`, and `uninstall`. Mutations require confirmation, manifest hashes prove ownership, and local drift blocks overwrite. Hooks, plugins, and MCP are outside v0.1.

Automated lifecycle and customization discovery pass. Behavioral and bilingual promotion remain pending.

### ERIDU-012 — Canonical language and runtime language

All canonical repository content is authored in English: code, documentation, role prompts, skills, contracts, schemas, evals, CLI messages, tests, and governance.

At runtime, Eridu detects the user's language and responds in that language unless explicitly asked otherwise. Natural-language handoff values may follow the conversation; technical identifiers and exact evidence remain unchanged. Language never changes authority or gates.

### ERIDU-013 — Repository and contribution model

The canonical repository is `xarpy/eridu-harness`. Changes use focused branches and pull requests with automated validation. Community health files document contribution, conduct, support, security, ownership, and issue/PR intake.

### ERIDU-014 — License

Eridu Harness is open source under the Apache License 2.0. The license permits use, modification, and distribution under its conditions and includes an express patent grant. Contributions are accepted under the same license unless explicitly agreed otherwise.

### ERIDU-015 — Pull request standard

Pull requests use an English Conventional Commit-style title, a concise required-section template, explicit release impact, and automated metadata validation. Squash merge is preferred so the reviewed PR title becomes the commit subject on `main`.

### ERIDU-016 — Tags and releases

Releases use Semantic Versioning and immutable `vMAJOR.MINOR.PATCH` tags, with optional SemVer prerelease suffixes. A reviewed release-preparation PR updates `package.json` and `CHANGELOG.md`; a manually dispatched workflow on `main` reruns all validation before creating the tag and GitHub release.

## Current gate

Review this English-source migration through a pull request and run the equivalent supervised Portuguese and English host cases before adapter promotion.
