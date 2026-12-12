import { spawnSync } from "node:child_process";
import process from "node:process";

const commands = [
  ["tooling/github/test-policies.mjs"],
  ["tooling/checks/check-language.mjs"],
  ["tooling/checks/run-checks.mjs"],
  ["tooling/adapters/test-copilot-adapter.mjs"],
  ["tooling/evals/validate-catalog.mjs"],
  ["tooling/evals/validate-runs.mjs", "tooling/evals/testdata/synthetic-baseline.json", "tooling/evals/testdata/synthetic-candidate.json"],
  ["tooling/evals/compare-runs.mjs", "tooling/evals/testdata/synthetic-baseline.json", "tooling/evals/testdata/synthetic-candidate.json"]
];

for (const args of commands) {
  const result = spawnSync(process.execPath, args, { stdio: "inherit" });
  if (result.error) {
    process.stderr.write(`${result.error.message}\n`);
    process.exit(2);
  }
  if (result.status !== 0) process.exit(result.status ?? 1);
}
