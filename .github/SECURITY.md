# Security policy

## Supported versions

Eridu Harness is in alpha and has no stable release. Security fixes target `main` and the latest actively maintained candidate.

## Reporting a vulnerability

Do not publish secrets, personal data, exploitable instructions, or vulnerability details in a public issue.

Prefer GitHub's **Report a vulnerability** feature when enabled. Otherwise contact the maintainers through a private channel before disclosing technical details.

Include when possible:

- affected component and version or commit;
- impact and credible exploitation scenario;
- minimal reproduction with synthetic data;
- evidence without real secrets;
- suggested mitigation;
- coordinated-disclosure requirements.

Do not perform destructive tests, access data without authorization, or affect external services.

## In scope

- authority escalation across agents, skills, adapters, or handoffs;
- external, destructive, or privileged execution without approval;
- secret or sensitive-data exposure or unintended persistence;
- prompt injection overriding the constitution or security policy;
- fabricated evidence, omitted gates, or contract bypass;
- writes outside the authorized workspace;
- adapter ownership, path traversal, symlink, or unsafe uninstall failures.

Theoretical findings are welcome when clearly identified as hypotheses.
