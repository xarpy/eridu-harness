# Release standard

Eridu uses Semantic Versioning, immutable version tags, a curated changelog, and GitHub-generated release notes. Releases are intentionally manual while the project is alpha.

## Version and tag format

- Package version: `MAJOR.MINOR.PATCH`, optionally followed by a SemVer prerelease suffix.
- Git tag and GitHub release: the package version prefixed with `v`.
- Examples: `0.2.0`, tag `v0.2.0`; `0.2.0-alpha.1`, tag `v0.2.0-alpha.1`.
- Never move, reuse, or silently replace a published tag. Corrections receive a new version.

Version meaning:

- `PATCH`: compatible correction;
- `MINOR`: compatible capability; during `0.y.z`, also use this for an incompatible change with explicit migration notes;
- `MAJOR`: incompatible public-contract change after `1.0.0`;
- prerelease suffixes: `alpha.N`, `beta.N`, or `rc.N`.

## Prepare a release PR

1. Select the version from merged PR impact and actual compatibility.
2. Update `package.json` to the exact version without the `v` prefix.
3. Move relevant `CHANGELOG.md` entries from `Unreleased` to `## [X.Y.Z] - YYYY-MM-DD`.
4. Keep a new empty `Unreleased` section at the top.
5. Run `npm run validate`.
6. Open a PR such as `chore(release): prepare v0.2.0` and complete normal review.

## Publish

After the preparation PR is merged:

1. open **Actions → Release → Run workflow** on `main`;
2. enter the exact tag, such as `v0.2.0`;
3. the workflow verifies branch, SemVer, package version, changelog, tag uniqueness, and the complete test suite;
4. the workflow creates the tag and GitHub release with categorized generated notes;
5. versions containing a hyphen are automatically marked as prereleases.

If any gate fails, correct it through another PR. Do not bypass the workflow by moving a tag.

## Release labels

Apply one primary change label to PRs when practical:

- `breaking`, `feature`, `bug`, `security`, `documentation`, `dependencies`, or `maintenance`;
- use `skip-changelog` only when the PR should not appear in generated notes.

Labels organize GitHub release notes; the curated `CHANGELOG.md` remains the concise product-level record.

## Stable-release gate

Before the first public stable release, complete the supported-host promotion gates and document compatibility guarantees. The project is already licensed under Apache-2.0.
