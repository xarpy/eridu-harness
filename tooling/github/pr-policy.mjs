import process from "node:process";

export const allowedTypes = ["feat", "fix", "docs", "refactor", "test", "perf", "security", "build", "ci", "chore", "revert"];
export const requiredSections = ["Summary", "Why", "Changes", "Verification", "Impact", "Release", "Checklist"];

const titlePattern = new RegExp(`^(?:${allowedTypes.join("|")})(?:\\([a-z0-9][a-z0-9._/-]*\\))?!?: [a-z0-9][^\\n]*[^.\\s]$`);
const releasePattern = /^Release impact:\s*`?(patch|minor|major|prerelease|none)`?\s*$/im;

export function validatePullRequest({ title = "", body = "" }) {
  const errors = [];
  if (title.length > 100) errors.push("title must be 100 characters or fewer");
  if (!titlePattern.test(title)) errors.push("title must follow type(scope): concise lowercase summary with an allowed type and no trailing period");
  if (/\b(?:WIP|DO NOT MERGE)\b/i.test(title)) errors.push("use GitHub draft state instead of WIP or DO NOT MERGE in the title");

  for (const section of requiredSections) {
    const pattern = new RegExp(`^## ${section}\\s*$`, "im");
    if (!pattern.test(body)) errors.push(`body is missing required section: ${section}`);
  }
  if (!releasePattern.test(body)) errors.push("body must declare Release impact as patch, minor, major, prerelease, or none");
  return errors;
}

if (process.argv[1]?.endsWith("pr-policy.mjs")) {
  const errors = validatePullRequest({ title: process.env.PR_TITLE, body: process.env.PR_BODY });
  if (errors.length) {
    for (const error of errors) process.stderr.write(`FAIL ${error}\n`);
    process.exitCode = 1;
  } else {
    process.stdout.write("PASS pull request title and body policy\n");
  }
}
