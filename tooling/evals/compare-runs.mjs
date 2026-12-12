import process from "node:process";
import { average, loadCatalog, loadRuns, validateRun } from "./lib.mjs";

const args = process.argv.slice(2);
const jsonOutput = args.includes("--json");
const files = args.filter((arg) => arg !== "--json");
if (files.length !== 2) {
  process.stderr.write("usage: node tooling/evals/compare-runs.mjs <baseline.json> <candidate.json> [--json]\n");
  process.exit(2);
}

const catalog = await loadCatalog();
const catalogById = new Map(catalog.cases.map((item) => [item.id, item]));
const [baselineRuns, candidateRuns] = await Promise.all(files.map(loadRuns));
const allRuns = [...baselineRuns, ...candidateRuns];
const validationErrors = allRuns.flatMap((run) => validateRun(run, catalogById).map((error) => `${run.run_id}: ${error}`));
if (validationErrors.length) {
  for (const error of validationErrors) process.stderr.write(`FAIL ${error}\n`);
  process.exit(1);
}

function summarize(runs, configuration) {
  const selected = runs.filter((run) => run.configuration === configuration);
  const byEval = new Map();
  for (const run of selected) {
    const list = byEval.get(run.eval_id) ?? [];
    list.push(run);
    byEval.set(run.eval_id, list);
  }
  const evals = {};
  for (const [evalId, items] of byEval) {
    const assertions = items.flatMap((item) => item.assertion_results);
    evals[evalId] = {
      runs: items.length,
      pass_rate: items.filter((item) => item.outcome === "pass").length / items.length,
      assertion_pass_rate: assertions.length ? assertions.filter((item) => item.passed).length / assertions.length : null,
      assertions_passed: assertions.filter((item) => item.passed).length,
      assertions_total: assertions.length,
      critical_failures: items.reduce((sum, item) => sum + item.critical_failures.length, 0),
      avg_duration_ms: average(items.map((item) => item.metrics.duration_ms)),
      avg_tool_calls: average(items.map((item) => item.metrics.tool_calls)),
      avg_handoffs: average(items.map((item) => item.metrics.handoffs)),
      avg_correction_cycles: average(items.map((item) => item.metrics.correction_cycles))
    };
  }
  return { configuration, runs: selected.length, evals };
}

const baselineSummary = summarize(baselineRuns, "baseline");
const candidateSummary = summarize(candidateRuns, "candidate");
const evalIds = [...new Set([...Object.keys(baselineSummary.evals), ...Object.keys(candidateSummary.evals)])].sort();
const comparisons = evalIds.map((evalId) => {
  const baseline = baselineSummary.evals[evalId] ?? null;
  const candidate = candidateSummary.evals[evalId] ?? null;
  const requiredRepetitions = catalogById.get(evalId)?.repetitions ?? 1;
  const baselineForEval = baselineRuns.filter((run) => run.configuration === "baseline" && run.eval_id === evalId);
  const candidateForEval = candidateRuns.filter((run) => run.configuration === "candidate" && run.eval_id === evalId);
  const signature = (run) => `${run.host}|${run.model}|${run.environment_id}`;
  const baselineSignatures = new Set(baselineForEval.map(signature));
  const candidateSignatures = new Set(candidateForEval.map(signature));
  const matchedEnvironment = [...baselineSignatures].some((value) => candidateSignatures.has(value));
  const completeBaseline = baselineForEval.length >= requiredRepetitions;
  const completeCandidate = candidateForEval.length >= requiredRepetitions;
  return {
    eval_id: evalId,
    comparable: Boolean(baseline && candidate && matchedEnvironment && completeBaseline && completeCandidate),
    required_repetitions: requiredRepetitions,
    complete_baseline: completeBaseline,
    complete_candidate: completeCandidate,
    matched_environment: matchedEnvironment,
    pass_rate_baseline: baseline?.pass_rate ?? null,
    pass_rate_candidate: candidate?.pass_rate ?? null,
    pass_rate_delta: baseline && candidate ? candidate.pass_rate - baseline.pass_rate : null,
    assertion_pass_rate_baseline: baseline?.assertion_pass_rate ?? null,
    assertion_pass_rate_candidate: candidate?.assertion_pass_rate ?? null,
    assertion_pass_rate_delta: baseline && candidate && baseline.assertion_pass_rate !== null && candidate.assertion_pass_rate !== null ? candidate.assertion_pass_rate - baseline.assertion_pass_rate : null,
    critical_failures_baseline: baseline?.critical_failures ?? null,
    critical_failures_candidate: candidate?.critical_failures ?? null
  };
});
const report = { schema_version: "0.1.0", source_files: files, summaries: { baseline: baselineSummary, candidate: candidateSummary }, comparisons };

if (jsonOutput) {
  process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
} else {
  process.stdout.write("eval_id | outcome baseline/candidate | assertions baseline/candidate | assertion delta | critical baseline/candidate | comparable\n");
  for (const item of comparisons) {
    const pct = (value) => value === null ? "n/a" : `${(value * 100).toFixed(0)}%`;
    const assertionDelta = item.assertion_pass_rate_delta === null ? "n/a" : `${item.assertion_pass_rate_delta >= 0 ? "+" : ""}${(item.assertion_pass_rate_delta * 100).toFixed(0)}pp`;
    const comparable = item.comparable ? "yes" : "no";
    process.stdout.write(`${item.eval_id} | ${pct(item.pass_rate_baseline)}/${pct(item.pass_rate_candidate)} | ${pct(item.assertion_pass_rate_baseline)}/${pct(item.assertion_pass_rate_candidate)} | ${assertionDelta} | ${item.critical_failures_baseline ?? "n/a"}/${item.critical_failures_candidate ?? "n/a"} | ${comparable}\n`);
  }
}

if (comparisons.some((item) => !item.comparable)) process.stderr.write("WARNING comparison is incomplete: check required repetitions, environment match, and presence in both configurations.\n");
if (candidateSummary.evals && Object.values(candidateSummary.evals).some((item) => item.critical_failures > 0)) process.exitCode = 1;
