# Pull request standard

Eridu uses small, reviewable pull requests with a machine-checked title and body. Draft pull requests are welcome for early feedback; promotion requires all checks to pass.

## Title

Use:

```text
type(scope): concise imperative summary
```

The scope is optional. Add `!` before the colon for a breaking change.

Examples:

```text
feat(copilot): add workspace discovery check
fix(evals): preserve technical identifiers in language cases
docs: clarify the release process
feat(contracts)!: require evidence provenance
```

Allowed types:

| Type | Use |
| --- | --- |
| `feat` | user-visible capability |
| `fix` | defect correction |
| `docs` | documentation only |
| `refactor` | internal restructuring without intended behavior change |
| `test` | test or fixture changes |
| `perf` | performance improvement |
| `security` | security hardening or remediation |
| `build` | build or packaging |
| `ci` | automation and workflows |
| `chore` | maintenance with no product behavior change |
| `revert` | revert of an earlier change |

Keep the title in English, lowercase after the colon, free of a trailing period, and at most 100 characters.

## Body

Every PR includes these sections:

- `Summary`: resulting behavior, not a file list;
- `Why`: problem or decision;
- `Changes`: focused implementation list;
- `Verification`: commands and observed evidence;
- `Impact`: compatibility, security, authority, migration, and docs;
- `Release`: one release impact;
- `Checklist`: author self-review.

Use `None` or `Not applicable` rather than deleting a required section. Never mark a check as complete when it was not run.

## Size and review

- One coherent outcome per PR.
- Prefer a follow-up issue over unrelated cleanup.
- Architecture, contract, permission, and security changes require explicit impact analysis.
- Shamash-style independent review remains required when the Eridu process classifies the change as material.
- Merge only after required checks pass and blocking findings are resolved.

## Merge policy

Prefer squash merge so the validated PR title becomes the permanent commit subject on `main`. Delete the source branch after merge. Do not force-push `main` or merge a PR with a red required check.

The canonical repository runs `Node.js 20`, `Node.js 24`, and `Title and body` checks. Configure them as required branch checks whenever the GitHub repository plan supports protection for the repository visibility. Until then, maintainers must treat the same green checks as a procedural merge gate.

## Release impact

Choose exactly one in the body:

- `patch`: compatible defect, security fix, or small correction;
- `minor`: compatible capability or substantial improvement;
- `major`: incompatible public-contract change after 1.0;
- `prerelease`: unstable preview of a planned version;
- `none`: documentation, tests, CI, or maintenance that does not justify a release alone.

During `0.y.z`, incompatible changes normally increment the minor version and must still use `!` in the PR title and explain migration impact.
