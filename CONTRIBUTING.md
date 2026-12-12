# Contributing to Eridu Harness

Thank you for helping improve Eridu Harness. Contributions should preserve portability, supervised authority, traceable evidence, and the separation between canonical behavior and host adapters.

## Before you start

- Search existing issues and pull requests.
- Open an issue before large architectural, security-sensitive, contract-breaking, or adapter-wide changes.
- Keep canonical repository content in English. Runtime fixtures may contain another language only when they intentionally test language behavior.
- Never include secrets, personal data, production data, or private evaluator criteria.

## Development setup

Requirements: Node.js 20 or 24 and Git. No dependency installation is currently required.

```bash
git clone https://github.com/xarpy/eridu-harness.git
cd eridu-harness
npm run validate
```

Create a focused branch:

```bash
git switch -c feat/short-description
```

## Change boundaries

- `eridu/` is host-neutral and canonical.
- `adapters/<host>/` may translate semantics but may not weaken gates or widen authority.
- Professionals own judgment; skills define reusable procedures.
- Schema changes require compatibility analysis and updated examples/evals.
- Security changes require threat-model and adversarial-eval review.
- Evaluator-only assertions must remain outside participant fixtures.

## Validation

Run before opening a pull request:

```bash
npm run validate
```

When relevant, also run the adapter in a disposable target and document supervised host evidence. Do not claim a host behavior that was not observed.

## Pull requests

Keep each pull request focused and include:

- the problem and intended outcome;
- important design or authority decisions;
- tests and evidence;
- security, compatibility, and migration impact;
- remaining limitations or follow-up work.

Follow the [pull request standard](PULL_REQUESTS.md), use a conforming title, select a release impact, respond to review findings, and do not merge while blocking findings remain unresolved.

## Reporting security issues

Do not disclose vulnerabilities in public issues. Follow the [security policy](.github/SECURITY.md).

By participating, you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

Unless explicitly agreed otherwise, contributions submitted for inclusion in Eridu Harness are licensed under the [Apache License 2.0](LICENSE).
