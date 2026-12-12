# Project checkpoint

Date: 2026-12-12

## Stable foundation

- Eridu is the only active product and agent family.
- The host-neutral core lives under `eridu/`.
- Automated validation covers agents, skills, contracts, security, gates, fixtures, evals, and adapter lifecycle.
- GitHub Copilot adapter v0.1 is installed at user scope with a healthy manifest.
- VS Code discovered all six agents, ten skills, shared instructions, and Enki without validation errors.
- Codex, Claude Code, and Cursor adapters remain separate future phases.

## Active branch

`feat/english-project-foundation` migrates every canonical artifact to English, adds runtime language matching, improves repository documentation, and introduces community health files.

## Pending validation

- run one English and one Portuguese behavior case;
- receive review through a pull request before merging to `main`.
- enable required branch checks if the repository becomes public or its GitHub plan supports protection for private repositories.

## Completed on this branch

- canonical language scan passes with Portuguese restricted to the controlled language fixture;
- complete automated validation passes: 160/160 checks, adapter lifecycle, 69 eval cases, and 2/2 synthetic run records;
- the user-scope Copilot projection was updated with 17 managed files;
- Copilot `doctor` reports `healthy` with no errors or warnings;
- community health files and repository intake templates are present.
- PR title/body validation and release-policy tests pass; GitHub plan limitations currently prevent required branch protection on this private repository.

## Current Copilot fixture

The disposable workspace `/tmp/eridu-copilot-v010-invocation` has a confirmed 2/3 failing-test baseline. It can now be used for the final supervised English and Portuguese behavior cases after this pull request is reviewed.
