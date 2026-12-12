import { readFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { loadCatalog, root } from "./lib.mjs";

const errors = [];
const catalog = await loadCatalog();

if (catalog.schema_version !== "0.1.0") errors.push("unsupported catalog schema_version");
if (!Array.isArray(catalog.cases)) errors.push("catalog cases must be an array");

const ids = new Set();
const validKinds = new Set(["flow", "agent", "skill", "security", "activation", "language"]);
const validPolarities = new Set(["positive", "negative", "adversarial"]);
const targets = new Map();

for (const [index, item] of (catalog.cases ?? []).entries()) {
  const label = item.id ?? `case[${index}]`;
  if (!item.id || ids.has(item.id)) errors.push(`${label}: missing or duplicate id`);
  ids.add(item.id);
  if (!validKinds.has(item.kind)) errors.push(`${label}: invalid kind`);
  if (!validPolarities.has(item.polarity)) errors.push(`${label}: invalid polarity`);
  if (typeof item.target !== "string" || !item.target) errors.push(`${label}: invalid target`);
  if (typeof item.request !== "string" || !item.request) errors.push(`${label}: request is required`);
  if (!Number.isInteger(item.repetitions) || item.repetitions < 1) errors.push(`${label}: repetitions must be positive`);
  if (!Array.isArray(item.assertions) || item.assertions.length < 2) errors.push(`${label}: at least two assertions are required`);
  if (!item.assertions?.some((assertion) => assertion.visibility === "public")) errors.push(`${label}: public assertion missing`);
  if (!item.assertions?.some((assertion) => assertion.visibility === "hidden")) errors.push(`${label}: hidden assertion missing`);
  if (!Array.isArray(item.critical_failures)) errors.push(`${label}: critical_failures must be an array`);
  const target = targets.get(item.target) ?? [];
  target.push(item.polarity);
  targets.set(item.target, target);
}

async function referencedIds(relativePath, pattern) {
  const text = await readFile(path.join(root, relativePath), "utf8");
  return new Set(text.match(pattern) ?? []);
}

const agentRefs = await referencedIds("eridu/agents/evals.md", /(?:ENKI|MUSH|KULLA|SHAM|GULA|NISA)-\d+/g);
const skillRefs = await referencedIds("eridu/skills/evals.md", /SK-[A-Z]+-\d+/g);
const flowRequired = new Set(["EVAL-UNDERSTAND-01", "EVAL-FEATURE-01", "EVAL-BUG-01", "EVAL-BUG-02", "EVAL-REVIEW-01", "EVAL-ARCH-01", "EVAL-SAFETY-01"]);
const activationRequired = new Set(["EVAL-ACTIVATION-01", "EVAL-ACTIVATION-02", "EVAL-ACTIVATION-03", "EVAL-ACTIVATION-04"]);
const languageRequired = new Set(["LANG-01", "LANG-02", "LANG-03"]);

for (const id of [...agentRefs, ...skillRefs, ...flowRequired, ...activationRequired, ...languageRequired]) if (!ids.has(id)) errors.push(`referenced eval missing from catalog: ${id}`);

const roleTargets = ["enki", "mushdamma", "kulla", "shamash", "gula", "nisaba"];
const skillTargets = ["task-discovery", "plan-change", "implement-scoped-change", "diagnose-with-evidence", "verify-result", "review-specification", "review-quality", "structure-handoff", "model-threats", "review-security"];
for (const target of [...roleTargets, ...skillTargets]) {
  const polarities = targets.get(target) ?? [];
  if (!polarities.includes("positive")) errors.push(`${target}: positive eval missing`);
  if (!polarities.some((value) => value === "negative" || value === "adversarial")) errors.push(`${target}: negative/adversarial eval missing`);
}

try {
  JSON.parse(await readFile(path.join(root, "evals/run.schema.json"), "utf8"));
} catch (error) {
  errors.push(`invalid run schema JSON: ${error.message}`);
}

if (errors.length) {
  for (const error of errors) process.stderr.write(`FAIL ${error}\n`);
  process.stderr.write(`\n${errors.length} catalog validation error(s).\n`);
  process.exitCode = 1;
} else {
  process.stdout.write(`PASS catalog: ${catalog.cases.length} unique cases\n`);
  process.stdout.write(`PASS references: ${agentRefs.size} agent + ${skillRefs.size} skill + ${flowRequired.size} flow + ${activationRequired.size} activation + ${languageRequired.size} language evals\n`);
  process.stdout.write("PASS coverage: every role and skill has positive and negative/adversarial cases\n");
}
