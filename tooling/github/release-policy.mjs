import { readFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const semverPattern = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[A-Za-z-][0-9A-Za-z-]*)(?:\.(?:0|[1-9]\d*|\d*[A-Za-z-][0-9A-Za-z-]*))*))?$/;

export function validateRelease({ tag, branch, packageVersion, changelog }) {
  const errors = [];
  const version = tag?.startsWith("v") ? tag.slice(1) : "";
  if (!tag?.startsWith("v") || !semverPattern.test(version)) errors.push("tag must be v followed by a valid SemVer version without build metadata");
  if (branch !== "main") errors.push("releases must run from main");
  if (version !== packageVersion) errors.push(`tag ${tag || "<empty>"} does not match package version ${packageVersion}`);
  if (version && !new RegExp(`^## \\[${version.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\] - \\d{4}-\\d{2}-\\d{2}$`, "m").test(changelog)) {
    errors.push(`CHANGELOG.md is missing a dated section for ${version}`);
  }
  return errors;
}

if (process.argv[1]?.endsWith("release-policy.mjs")) {
  const tag = process.argv[2] ?? "";
  const branch = process.argv[3] ?? "";
  const pkg = JSON.parse(await readFile(path.join(root, "package.json"), "utf8"));
  const changelog = await readFile(path.join(root, "CHANGELOG.md"), "utf8");
  const errors = validateRelease({ tag, branch, packageVersion: pkg.version, changelog });
  if (errors.length) {
    for (const error of errors) process.stderr.write(`FAIL ${error}\n`);
    process.exitCode = 1;
  } else {
    process.stdout.write(`PASS release policy for ${tag}\n`);
  }
}
