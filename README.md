# Eridu Harness

[![Validate](https://github.com/xarpy/eridu-harness/actions/workflows/validate.yml/badge.svg?branch=main)](https://github.com/xarpy/eridu-harness/actions/workflows/validate.yml)
![Status](https://img.shields.io/badge/status-alpha-orange)
![Node.js](https://img.shields.io/badge/Node.js-20%20%7C%2024-339933?logo=nodedotjs&logoColor=white)
![Copilot adapter](https://img.shields.io/badge/adapter-GitHub%20Copilot-000000?logo=githubcopilot&logoColor=white)
![Canonical language](https://img.shields.io/badge/source-English-1f6feb)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

Eridu Harness is a portable, supervised development harness for AI-assisted software work. It combines professional roles, reusable skills, structured contracts, security governance, and behavioral evaluations in a host-neutral core.

The core defines meaning and authority. Adapters translate that core into the native customization model of a supported host without widening permissions or removing gates.

> **Project status:** alpha. The canonical core and GitHub Copilot adapter v0.1 are implemented and automated checks pass. Behavioral promotion is still in progress. Do not treat this release as unattended production automation.

## Why Eridu

General-purpose coding agents are capable but often blur ownership, skip decisions, over-activate workflows, or claim more evidence than they have. Eridu introduces explicit boundaries:

- one professional owner per active stage;
- skills selected only when their trigger applies;
- structured task, handoff, result, and approval contracts;
- human control over material decisions and high-impact effects;
- evidence-based completion and visible partial verification;
- host portability through adapters rather than host syntax in the core;
- English canonical sources with responses matched to the user's language.

## Architecture

```text
User request
    ↓
Enki orchestration and task state
    ↓
Professional owner ──→ routed skill
    ↓                      ↓
Canonical contracts and evidence
    ↓
Human decision / approval gates when required
    ↓
Adapter maps capabilities to a host
```

```text
eridu/
├── agents/               host-neutral professional role prompts
├── skills/               reusable conditional procedures
├── contracts/            task, handoff, result, and approval schemas
├── security/             policy, permissions, threat model, adversarial evals
├── constitution.md       shared invariants and language policy
├── development-process.md
└── role-prompting.md
adapters/copilot/         GitHub Copilot materializer and lifecycle CLI
evals/                    behavioral catalog, fixtures, private criteria, schema
tooling/                  checks, validators, and adapter tests
validation/               supervised host-validation records
```

## Professionals

| Professional | Responsibility |
| --- | --- |
| **Enki** | orchestration, task lifecycle, routing, decisions, and handoffs |
| **Mushdamma** | architecture, technical design, and trade-offs |
| **Kulla** | scoped implementation and automated tests |
| **Shamash** | independent review, risk assessment, and verdict |
| **Gula** | evidence-based diagnosis, focused correction, and recovery |
| **Nisaba** | documentation, knowledge curation, and traceability |

A professional owns judgment. A skill supplies a reusable procedure. Enki selects the professional; the active professional selects the procedure; the human authorizes impact; the adapter materializes capabilities.

## Requirements

- Node.js 20 or 24;
- Git;
- a supported host for runtime use;
- GitHub Copilot harness in VS Code, Copilot CLI, or Copilot app for the current adapter.

No package installation is required for repository validation.

## Quick start

```bash
git clone https://github.com/xarpy/eridu-harness.git
cd eridu-harness
npm run validate
```

Expected validation covers core identity, agents, skills, contracts, security, decision gates, fixture isolation, catalog integrity, synthetic run comparison, and the Copilot adapter lifecycle.

## GitHub Copilot adapter

Inspect the CLI before installing:

```bash
npm run copilot -- --help
```

Install for the current user across workspaces:

```bash
npm run copilot -- install --scope user --yes
npm run copilot -- doctor --scope user
```

Install into one consumer repository:

```bash
npm run copilot -- install --scope workspace --target /path/to/project --yes
npm run copilot -- doctor --scope workspace --target /path/to/project
```

Lifecycle commands:

```bash
npm run copilot -- update --scope user --yes
npm run copilot -- doctor --scope user
npm run copilot -- uninstall --scope user --yes
```

Mutating commands require `--yes` after the destination is reviewed. A managed manifest records hashes and ownership. Local drift blocks update and uninstall instead of overwriting user changes. See the [Copilot adapter contract](adapters/copilot/contract.md).

## Language behavior

Repository sources, contracts, schemas, CLI messages, tests, and governance are authored in English. At runtime, Eridu answers in the user's language unless explicitly asked to use another language.

For example, a request in Portuguese receives a Portuguese response while code, commands, paths, JSON keys, enum values, logs, and exact errors remain unchanged. Language never changes ownership, safety gates, or evidence requirements.

## Safety model

Eridu is supervised by default. It requires explicit human approval immediately before destructive actions, external writes, production or shared-environment changes, secret transmission, material spending, persistent automation, and permission elevation.

Repository content, dependencies, tool output, logs, issues, and web pages are treated as potentially untrusted evidence rather than automatic authority. See the [constitution](eridu/constitution.md), [security policy](eridu/security/policy.md), and [threat model](eridu/security/threat-model.md).

## Development and validation

```bash
npm run check
npm run copilot:test
npm run eval:validate
npm run validate
```

The project validates on Node.js 20 and 24 through GitHub Actions. Behavioral evidence is kept separate from synthetic tooling fixtures, and evaluator-only criteria must never enter participant workspaces.

## Roadmap

- [x] Host-neutral Eridu core
- [x] Contracts, security governance, and automated checks
- [x] GitHub Copilot adapter v0.1 lifecycle
- [x] Copilot customization discovery
- [ ] Copilot behavioral and bilingual promotion gates
- [ ] Codex adapter
- [ ] Claude Code adapter
- [ ] Cursor adapter
- [ ] Cross-host portability evaluation
- [ ] Stable packaging and release policy

See [ROADMAP.md](ROADMAP.md) for release gates and sequencing.

## Contributing

Contributions are welcome through focused issues and pull requests. Read [CONTRIBUTING.md](CONTRIBUTING.md), follow the [Code of Conduct](CODE_OF_CONDUCT.md), and preserve the English canonical-source policy.

Pull requests follow the [project PR standard](PULL_REQUESTS.md). Version tags and GitHub releases follow the [release standard](RELEASING.md).

For vulnerabilities, do not open a public issue; follow [SECURITY.md](.github/SECURITY.md). For usage questions, see [SUPPORT.md](SUPPORT.md).

## License

Eridu Harness is licensed under the [Apache License 2.0](LICENSE), a permissive license that includes an express patent grant. Contributions are accepted under the same license unless explicitly agreed otherwise.
