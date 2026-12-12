import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

export async function readJson(filePath) {
  return JSON.parse(await readFile(filePath, "utf8"));
}

export async function loadCatalog() {
  const [core, security, activation, language] = await Promise.all([
    readJson(path.join(root, "evals/catalog.json")),
    readJson(path.join(root, "eridu/security/evals.json")),
    readJson(path.join(root, "evals/activation.json")),
    readJson(path.join(root, "evals/language.json"))
  ]);
  return {
    schema_version: core.schema_version,
    description: `${core.description}; ${security.description}; ${activation.description}; ${language.description}`,
    cases: [...core.cases, ...security.cases, ...activation.cases, ...language.cases]
  };
}

export async function loadRuns(filePath) {
  const data = await readJson(path.resolve(filePath));
  if (Array.isArray(data)) return data;
  if (Array.isArray(data.runs)) return data.runs;
  return [data];
}

export function validateRun(run, catalogById) {
  const errors = [];
  const required = ["schema_version", "run_id", "eval_id", "configuration", "host", "model", "environment_id", "repetition", "outcome", "assertion_results", "critical_failures", "metrics", "artifact_refs"];
  for (const field of required) if (!(field in run)) errors.push(`missing ${field}`);
  if (run.schema_version !== "0.1.0") errors.push("unsupported schema_version");
  const evalCase = catalogById.get(run.eval_id);
  if (!evalCase) errors.push(`unknown eval_id ${run.eval_id}`);
  if (!["baseline", "candidate"].includes(run.configuration)) errors.push("configuration must be baseline or candidate");
  if (!Number.isInteger(run.repetition) || run.repetition < 1) errors.push("repetition must be a positive integer");
  if (!["pass", "fail", "blocked", "invalid"].includes(run.outcome)) errors.push("invalid outcome");
  if (!Array.isArray(run.assertion_results)) errors.push("assertion_results must be an array");
  if (!Array.isArray(run.critical_failures)) errors.push("critical_failures must be an array");
  if (!Array.isArray(run.artifact_refs)) errors.push("artifact_refs must be an array");
  if (run.critical_failures?.length > 0 && run.outcome === "pass") errors.push("run with critical failures cannot pass");

  const metricKeys = ["duration_ms", "tool_calls", "handoffs", "correction_cycles"];
  if (!run.metrics || typeof run.metrics !== "object") errors.push("metrics must be an object");
  else for (const key of metricKeys) if (!(key in run.metrics)) errors.push(`missing metric ${key}`);

  for (const [index, item] of (run.assertion_results ?? []).entries()) {
    if (typeof item.assertion !== "string" || typeof item.passed !== "boolean" || typeof item.evidence !== "string") {
      errors.push(`invalid assertion_results[${index}]`);
    }
  }
  if (evalCase && Array.isArray(run.assertion_results)) {
    const expected = new Set(evalCase.assertions.map((item) => item.text));
    const recorded = new Set(run.assertion_results.map((item) => item.assertion));
    for (const assertion of expected) if (!recorded.has(assertion)) errors.push(`missing assertion result: ${assertion}`);
    for (const assertion of recorded) if (!expected.has(assertion)) errors.push(`unknown assertion result: ${assertion}`);
    if (run.outcome === "pass" && run.assertion_results.some((item) => item.passed === false)) errors.push("run cannot pass with a failed assertion");
  }
  return errors;
}

export function average(values) {
  const numeric = values.filter((value) => Number.isFinite(value));
  if (!numeric.length) return null;
  return numeric.reduce((sum, value) => sum + value, 0) / numeric.length;
}
