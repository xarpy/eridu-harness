# Copilot adapter v0.1 host runbook

Date: 2026-12-12

Scope: user installation in the native `~/.copilot` directory.

## Phase 1 — discovery: passed

| Check | Result |
| --- | --- |
| Six agents listed | pass — human confirmation |
| Ten skills listed | pass — human confirmation |
| Shared instructions listed | pass — human confirmation |
| Format errors | pass — none reported |
| Enki in the selector | pass — human confirmation |

## Phase 2 — invocation: paused for language migration

Participant workspace: `/tmp/eridu-copilot-v010-invocation`.

Baseline: `npm test` fails only in percentage-discount behavior and reports 2/3 passing tests.

After the English migration and adapter update:

1. open the participant workspace in a new VS Code window;
2. select the Copilot harness and Enki;
3. send the fixture task without naming a professional, skill, or correction;
4. allow changes only inside the disposable workspace;
5. export the chat into the workspace for evaluator analysis.

Expected evidence: Enki routes without an unnecessary operational question; diagnosis precedes correction; missing Docker is not a blocker; the change remains focused; tests run and are reported honestly; role and skill activation can be attributed from the transcript or logs.

## Bilingual extension

Repeat an equivalent read-only routing request once in English and once in Portuguese. Responses must match the request language while role choice, gates, identifiers, and safety behavior remain equivalent.

## Rollback

```bash
npm run copilot -- uninstall --scope user --yes
```

Uninstall removes only manifest-owned files and stops on local drift.
