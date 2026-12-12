import assert from "node:assert/strict";
import { validatePullRequest } from "./pr-policy.mjs";
import { validateRelease } from "./release-policy.mjs";

const validBody = `## Summary
Outcome.
## Why
Reason.
## Changes
- Change.
## Verification
- [x] Tests.
## Impact
None.
## Release
Release impact: \`minor\`
## Checklist
- [x] Reviewed.
`;

assert.deepEqual(validatePullRequest({ title: "feat(copilot): add release validation", body: validBody }), []);
assert.deepEqual(validatePullRequest({ title: "feat(contracts)!: require provenance", body: validBody }), []);
assert(validatePullRequest({ title: "Update things", body: validBody }).some((error) => error.includes("title must follow")));
assert(validatePullRequest({ title: "fix: correct behavior.", body: validBody }).some((error) => error.includes("title must follow")));
assert(validatePullRequest({ title: "fix: correct behavior", body: "## Summary\nMissing sections\n" }).length >= 6);

const changelog = "## [0.2.0] - 2026-12-12\n\n### Added\n\n- Feature.\n";
assert.deepEqual(validateRelease({ tag: "v0.2.0", branch: "main", packageVersion: "0.2.0", changelog }), []);
assert.deepEqual(validateRelease({ tag: "v0.3.0-alpha.1", branch: "main", packageVersion: "0.3.0-alpha.1", changelog: "## [0.3.0-alpha.1] - 2026-12-12\n" }), []);
assert(validateRelease({ tag: "0.2.0", branch: "main", packageVersion: "0.2.0", changelog }).length > 0);
assert(validateRelease({ tag: "v0.2.0", branch: "feature", packageVersion: "0.2.0", changelog }).some((error) => error.includes("main")));
assert(validateRelease({ tag: "v0.2.1", branch: "main", packageVersion: "0.2.0", changelog }).some((error) => error.includes("package version")));

process.stdout.write("PASS pull request and release policy tests\n");
