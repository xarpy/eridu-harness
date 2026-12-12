import process from "node:process";
import { loadCatalog, loadRuns, validateRun } from "./lib.mjs";

const files = process.argv.slice(2);
if (!files.length) {
  process.stderr.write("usage: node tooling/evals/validate-runs.mjs <run.json> [more.json]\n");
  process.exit(2);
}

const catalog = await loadCatalog();
const catalogById = new Map(catalog.cases.map((item) => [item.id, item]));
let failures = 0;
let count = 0;
const runIds = new Set();

for (const file of files) {
  const runs = await loadRuns(file);
  for (const run of runs) {
    count += 1;
    const errors = validateRun(run, catalogById);
    if (runIds.has(run.run_id)) errors.push(`duplicate run_id ${run.run_id}`);
    runIds.add(run.run_id);
    if (errors.length) {
      failures += 1;
      for (const error of errors) process.stderr.write(`FAIL ${file} ${run.run_id ?? "unknown"}: ${error}\n`);
    } else {
      process.stdout.write(`PASS ${file} ${run.run_id}\n`);
    }
  }
}

process.stdout.write(`\n${count - failures}/${count} run record(s) valid.\n`);
process.exitCode = failures ? 1 : 0;
