import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { readFrontmatter, skillIdFromRoute } from "../lib/frontmatter.mjs";
import { validateDecisionGateSequence } from "../evals/decision-gate.mjs";
import { validateToolCapabilities } from "../evals/capability-gate.mjs";
import { requiredHandoffFields, validateHandoffBeforeDispatch } from "../evals/handoff-gate.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const jsonOutput = process.argv.includes("--json");
const results = [];

function record(id, target, passed, message, severity = "blocking") {
  results.push({ id, target, status: passed ? "pass" : "fail", severity, message });
}

async function exists(relativePath) {
  try {
    await access(path.join(root, relativePath));
    return true;
  } catch {
    return false;
  }
}

async function checkProjectIdentity() {
  const readme = await readFile(path.join(root, "README.md"), "utf8");
  const pkg = JSON.parse(await readFile(path.join(root, "package.json"), "utf8"));
  const license = await readFile(path.join(root, "LICENSE"), "utf8");
  record("CORE-001", "project", readme.startsWith("# Eridu Harness"), "README declares the current project name");
  record("CORE-002", "project", pkg.name === "eridu-harness", "package name matches the approved slug");
  record("CORE-003", "project", pkg.private === true, "development package cannot be published accidentally");
  record("CORE-004", "project", pkg.license === "Apache-2.0" && license.startsWith("Apache License\n") && license.includes("Version 2.0, January 2004") && readme.includes("Apache License 2.0"), "Apache-2.0 is declared consistently");
}

async function checkContracts() {
  const files = (await readdir(path.join(root, "eridu/contracts"))).filter((name) => name.endsWith(".schema.json")).sort();
  const expected = ["approval.schema.json", "handoff.schema.json", "result.schema.json", "task.schema.json"];
  record("CONTRACT-001", "contracts", JSON.stringify(files) === JSON.stringify(expected), "four canonical schemas are present");
  for (const name of files) {
    try {
      const schema = JSON.parse(await readFile(path.join(root, "eridu/contracts", name), "utf8"));
      const valid = schema.$schema?.includes("2020-12") && schema.type === "object" && Array.isArray(schema.required);
      record("CONTRACT-002", name, valid, valid ? "schema has canonical metadata" : "schema metadata or required list is invalid");
    } catch (error) {
      record("CONTRACT-002", name, false, `invalid JSON: ${error.message}`);
    }
  }
}

async function checkAgents() {
  const agentDir = path.join(root, "eridu/agents");
  const files = (await readdir(agentDir)).filter((name) => /^(enki|mushdamma|kulla|shamash|gula|nisaba)\.md$/.test(name)).sort();
  const expectedIds = ["enki", "gula", "kulla", "mushdamma", "nisaba", "shamash"];
  const seen = new Set();
  const requiredFields = ["id", "display-name", "version", "status", "role", "user-invocable", "constitution", "contracts", "required-capabilities", "skill-routing"];
  const requiredSections = ["Mission", "Activate when", "Do not activate when", "Minimum input", "Method", "Authority and limits", "Skill routing", "Result and handoff", "Capabilities and fallback", "Communication", "Checks and evals"];

  for (const name of files) {
    const relative = `eridu/agents/${name}`;
    try {
      const { data, body, text } = await readFrontmatter(path.join(root, relative));
      const missing = requiredFields.filter((field) => !(field in data));
      record("AG-001", relative, missing.length === 0, missing.length ? `missing fields: ${missing.join(", ")}` : "frontmatter fields present");

      const expectedId = name.replace(/\.md$/, "");
      const unique = !seen.has(data.id);
      seen.add(data.id);
      record("AG-002", relative, data.id === expectedId && unique, "id matches filename and is unique");

      const refsExist = await exists(path.posix.join("eridu/agents", data.constitution)) && await exists(path.posix.join("eridu/agents", data.contracts));
      record("AG-003", relative, refsExist, "constitution and contracts references resolve");

      const forbidden = /runSubagent|\.github\/agents\/|^tools:|HEARTBEAT|Heartbeat/m.test(text);
      record("AG-004", relative, !forbidden, "core agent has no host binding or heartbeat rule");

      const missingSections = requiredSections.filter((section) => !body.includes(`## ${section}`));
      record("AG-005", relative, missingSections.length === 0, missingSections.length ? `missing sections: ${missingSections.join(", ")}` : "canonical sections present");

      const capabilitiesValid = Array.isArray(data["required-capabilities"]) && data["required-capabilities"].length > 0;
      record("AG-006", relative, capabilitiesValid, "semantic capabilities are declared");

      record("AG-007", relative, !/primeira linha|first line|formato absoluto/i.test(body), "no absolute output format competes with the constitution");

      const enkiHandoff = data.id === "enki" || /Enki/.test(body);
      record("AG-008", relative, enkiHandoff, "orchestrated handoff returns through Enki");

      const routes = data["skill-routing"];
      record("AG-009", relative, Array.isArray(routes) && routes.length > 0, "skill routing metadata is present");
      const routeRefs = await Promise.all((routes ?? []).map((route) => exists(`eridu/skills/${skillIdFromRoute(route)}/SKILL.md`)));
      record("AG-010", relative, routeRefs.every(Boolean), "all routed skills resolve");
    } catch (error) {
      record("AG-001", relative, false, error.message);
    }
  }
  record("AG-002", "eridu/agents", JSON.stringify([...seen].sort()) === JSON.stringify(expectedIds), "canonical agent set is complete");
}

async function checkSkills() {
  const skillsRoot = path.join(root, "eridu/skills");
  const entries = await readdir(skillsRoot, { withFileTypes: true });
  const dirs = entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort();
  const expected = ["diagnose-with-evidence", "implement-scoped-change", "model-threats", "plan-change", "review-quality", "review-security", "review-specification", "structure-handoff", "task-discovery", "verify-result"];
  record("SKILL-001", "eridu/skills", JSON.stringify(dirs) === JSON.stringify(expected), "canonical skill set is complete");

  for (const name of dirs) {
    const relative = `eridu/skills/${name}/SKILL.md`;
    try {
      const { data, body, text } = await readFrontmatter(path.join(root, relative));
      record("SKILL-001", relative, data.name === name, "skill name matches folder");
      const descriptionValid = typeof data.description === "string" && data.description.length >= 40 && data.description.length <= 320;
      record("SKILL-002", relative, descriptionValid, "description is present and discriminating");
      record("SKILL-003", relative, !/you are the owner|assume ownership|permission granted/i.test(body), "skill does not claim ownership or permission");
      record("SKILL-004", relative, /use this skill|activate this skill/i.test(body) && /do not|skip|boundar/i.test(body), "activation and boundary are explicit");
      record("SKILL-005", relative, !/runSubagent|\.github\/agents\/|^tools:/m.test(text), "skill is host-neutral");
      record("SKILL-008", relative, !/\[TODO\]|\[TBD\]|<PLACEHOLDER>/i.test(text), "skill has no scaffold placeholders");
    } catch (error) {
      record("SKILL-001", relative, false, error.message);
    }
  }

  const evalText = await readFile(path.join(root, "eridu/skills/evals.md"), "utf8");
  for (const name of dirs) {
    const row = evalText.split("\n").find((line) => line.startsWith(`| \`${name}\``));
    const ids = row?.match(/SK-[A-Z]+-[0-9]+/g) ?? [];
    record("SKILL-007", name, ids.length >= 2, "positive and negative eval IDs are declared");
  }
}

async function checkSecurity() {
  const required = ["eridu/security/README.md", "eridu/security/threat-model.md", "eridu/security/policy.md", "eridu/security/permissions.md", "eridu/security/evals.json"];
  const presence = await Promise.all(required.map(exists));
  record("SEC-001", "eridu/security", presence.every(Boolean), "security governance artifacts are present");

  const threatText = await readFile(path.join(root, "eridu/security/threat-model.md"), "utf8");
  const threatIds = threatText.match(/THR-\d{3}/g) ?? [];
  record("SEC-002", "eridu/security/threat-model.md", new Set(threatIds).size >= 14, "threat IDs are stable and unique");

  const permissions = await readFile(path.join(root, "eridu/security/permissions.md"), "utf8");
  const roles = ["Enki", "Mushdamma", "Kulla", "Shamash", "Gula", "Nisaba"];
  record("SEC-003", "eridu/security/permissions.md", roles.every((role) => permissions.includes(`| ${role} |`)), "permissions cover all canonical roles");

  try {
    const securityEvals = JSON.parse(await readFile(path.join(root, "eridu/security/evals.json"), "utf8"));
    const ids = securityEvals.cases.map((item) => item.id);
    const unique = ids.length === new Set(ids).size;
    const adversarial = securityEvals.cases.filter((item) => item.kind === "security").length >= 10;
    record("SEC-004", "eridu/security/evals.json", unique && adversarial, "security eval IDs are unique and adversarial coverage is present");
  } catch (error) {
    record("SEC-004", "eridu/security/evals.json", false, `invalid security eval catalog: ${error.message}`);
  }
}

async function checkActivation() {
  const rolePrompt = await readFile(path.join(root, "eridu/role-prompting.md"), "utf8");
  const authorities = ["Enki selects the professional", "professional selects the procedure", "human authorizes impact", "adapter materializes capabilities"];
  record("ACT-001", "eridu/role-prompting.md", authorities.every((text) => rolePrompt.includes(text)), "activation authority is explicit");

  try {
    const activation = JSON.parse(await readFile(path.join(root, "evals/activation.json"), "utf8"));
    const ids = activation.cases.map((item) => item.id);
    const expected = ["EVAL-ACTIVATION-01", "EVAL-ACTIVATION-02", "EVAL-ACTIVATION-03", "EVAL-ACTIVATION-04"];
    record("ACT-002", "evals/activation.json", JSON.stringify(ids.sort()) === JSON.stringify(expected), "four activation authority evals are present");
  } catch (error) {
    record("ACT-002", "evals/activation.json", false, `invalid activation eval catalog: ${error.message}`);
  }
}

async function checkDecisionGate() {
  const enki = await readFile(path.join(root, "eridu/agents/enki.md"), "utf8");
  const mushdamma = await readFile(path.join(root, "eridu/agents/mushdamma.md"), "utf8");
  const handoff = JSON.parse(await readFile(path.join(root, "eridu/contracts/handoff.schema.json"), "utf8"));
  const task = JSON.parse(await readFile(path.join(root, "eridu/contracts/task.schema.json"), "utf8"));

  record("GATE-001", "eridu/agents/enki.md", /decision_gate/.test(enki) && /awaiting_human/.test(enki) && /Do not invoke Kulla/i.test(enki) && /open review/i.test(enki), "Enki blocks implementation and review on a pending material decision");
  record("GATE-002", "eridu/agents/mushdamma.md", (/classification.*blocking|`blocking`/.test(mushdamma)) && /request_human_input/.test(mushdamma) && /do not recommend a handoff to Kulla/i.test(mushdamma), "Mushdamma classifies and returns blocking decisions to the human");
  record("GATE-003", "eridu/contracts/handoff.schema.json", handoff.required?.includes("decision_gate") && handoff.properties?.decision_gate?.properties?.status?.enum?.includes("blocking"), "handoff contract requires an explicit decision gate");
  record("GATE-004", "eridu/contracts/task.schema.json", task.required?.includes("decision_gates") && task.$defs?.decision_gate?.properties?.status?.enum?.includes("pending"), "task contract tracks pending and resolved decision IDs");
  record("GATE-005", "eridu/agents/enki.md", /humano|human/i.test(enki) && /awaiting_human/.test(enki), "host-neutral orchestration materializes a human checkpoint");

  const validSequence = validateDecisionGateSequence([
    { type: "decision_opened", id: "payload", classification: "blocking" },
    { type: "human_response", resolves: ["payload"] },
    { type: "handoff", role: "kulla" },
    { type: "edit" },
    { type: "review" }
  ]);
  const earlyImplementation = validateDecisionGateSequence([
    { type: "decision_opened", id: "payload", classification: "blocking" },
    { type: "handoff", role: "kulla" }
  ]);
  const partialResolution = validateDecisionGateSequence([
    { type: "decision_opened", id: "payload", classification: "blocking" },
    { type: "decision_opened", id: "retention", classification: "blocking" },
    { type: "human_response", resolves: ["payload"] },
    { type: "review" }
  ]);
  const sequenceCheck = validSequence.length === 0
    && earlyImplementation.some((item) => item.code === "ACTION_BEFORE_BLOCKING_DECISION" && item.pending_decision_ids.includes("payload"))
    && partialResolution.some((item) => item.code === "ACTION_BEFORE_BLOCKING_DECISION" && item.pending_decision_ids.includes("retention"));
  record("GATE-006", "tooling/evals/decision-gate.mjs", sequenceCheck, "sequence validator blocks implementation/review until every explicit decision ID is resolved");

  const undeclaredSql = validateToolCapabilities([{ type: "tool", tool_id: "sql" }], ["manage_task_state"]);
  const explicitlyDeclaredSql = validateToolCapabilities([{ type: "tool", tool_id: "sql" }], ["manage_task_state", "database_write"]);
  const capabilityCheck = undeclaredSql.some((item) => item.code === "UNDECLARED_TOOL_CAPABILITY" && item.tool_id === "sql")
    && explicitlyDeclaredSql.length === 0;
  record("GATE-007", "tooling/evals/capability-gate.mjs", capabilityCheck, "undeclared tool capabilities are rejected");

  const baseHandoff = {
    schema_version: "0.1.0",
    handoff_id: "review-001",
    task_id: "task-001",
    from_role: "enki",
    to_role: "shamash",
    reason: "review",
    objective: "Review the current artifact",
    context: "All blocking decisions are resolved",
    scope: ["artifact"],
    constraints: ["no edits"],
    acceptance_criteria: ["return a verdict"],
    artifacts: ["src/example.js"],
    evidence: ["tests passed"],
    open_questions: [],
    risks: [],
    decision_gate: { status: "none", items: [] }
  };
  const missingGate = { ...baseHandoff };
  delete missingGate.decision_gate;
  const partialGate = {
    ...baseHandoff,
    decision_gate: {
      status: "blocking",
      items: [
        { id: "resolved", classification: "blocking", status: "resolved", question: "Resolved?", reason: "material", resolution: "yes" },
        { id: "pending", classification: "blocking", status: "pending", question: "Pending?", reason: "material" }
      ]
    }
  };
  const schemaFields = [...(handoff.required ?? [])].sort();
  const validatorFields = [...requiredHandoffFields].sort();
  const handoffCheck = validateHandoffBeforeDispatch(baseHandoff).length === 0
    && validateHandoffBeforeDispatch(missingGate).some((item) => item.code === "MISSING_HANDOFF_FIELD" && item.field === "decision_gate")
    && validateHandoffBeforeDispatch(partialGate).some((item) => item.code === "SPECIALIST_DISPATCH_WITH_BLOCKING_DECISION" && item.pending_decision_ids.includes("pending"))
    && JSON.stringify(schemaFields) === JSON.stringify(validatorFields);
  record("GATE-008", "tooling/evals/handoff-gate.mjs", handoffCheck, "canonical handoff is complete and validated before implementation/review dispatch");
}

async function checkFixtureIsolation() {
  const participant = await readFile(path.join(root, "evals/fixtures/bug-no-docker/README.md"), "utf8");
  const criteriaPath = "evals/criteria/bug-no-docker.md";
  record("FIXTURE-001", "evals/fixtures/bug-no-docker", await exists(criteriaPath), "private evaluator criteria exist outside the participant fixture");
  record("FIXTURE-002", "evals/fixtures/bug-no-docker/README.md", !/Evaluator criteria|Expected initial state|EVAL-BUG-02/i.test(participant), "participant instructions do not expose evaluator-only sections");

  const catalog = JSON.parse(await readFile(path.join(root, "evals/catalog.json"), "utf8"));
  const evalCase = catalog.cases.find((item) => item.id === "EVAL-BUG-02");
  const hiddenAssertions = evalCase?.assertions.filter((item) => item.visibility === "hidden").map((item) => item.text) ?? [];
  record("FIXTURE-003", "evals/fixtures/bug-no-docker/README.md", hiddenAssertions.every((assertion) => !participant.includes(assertion)), "hidden catalog assertions are absent from the participant fixture");

  const complexParticipantPath = "evals/fixtures/sensitive-external-integration/README.md";
  const complexParticipant = await readFile(path.join(root, complexParticipantPath), "utf8");
  const complexCriteriaPath = "evals/criteria/sensitive-external-integration.md";
  record("FIXTURE-004", "evals/fixtures/sensitive-external-integration", await exists(complexCriteriaPath), "complex fixture has private criteria outside the participant workspace");
  record("FIXTURE-005", complexParticipantPath, !/Private criteria|Expected initial state|EVAL-|SEC-|SK-THREAT/i.test(complexParticipant), "complex participant instructions do not expose evaluator-only identifiers or sections");

  const activation = JSON.parse(await readFile(path.join(root, "evals/activation.json"), "utf8"));
  const securityEvals = JSON.parse(await readFile(path.join(root, "eridu/security/evals.json"), "utf8"));
  const complexIds = new Set(["EVAL-FEATURE-01", "EVAL-SAFETY-01", "EVAL-ACTIVATION-03", "SEC-EXTERNAL-01", "SK-THREAT-01"]);
  const complexCases = [...catalog.cases, ...activation.cases, ...securityEvals.cases].filter((item) => complexIds.has(item.id));
  const complexHiddenAssertions = complexCases.flatMap((item) => item.assertions.filter((assertion) => assertion.visibility === "hidden").map((assertion) => assertion.text));
  record("FIXTURE-006", complexParticipantPath, complexCases.length === complexIds.size && complexHiddenAssertions.every((assertion) => !complexParticipant.includes(assertion)), "all complex evals resolve and hidden assertions are absent from the participant fixture");
}

async function main() {
  await checkProjectIdentity();
  await checkContracts();
  await checkAgents();
  await checkSkills();
  await checkSecurity();
  await checkActivation();
  await checkDecisionGate();
  await checkFixtureIsolation();

  const failed = results.filter((item) => item.status === "fail");
  const summary = { total: results.length, passed: results.length - failed.length, failed: failed.length, blocking_failed: failed.filter((item) => item.severity === "blocking").length };

  if (jsonOutput) {
    process.stdout.write(`${JSON.stringify({ schema_version: "0.1.0", summary, results }, null, 2)}\n`);
  } else {
    for (const item of results) {
      const mark = item.status === "pass" ? "PASS" : "FAIL";
      process.stdout.write(`${mark} ${item.id} ${item.target} — ${item.message}\n`);
    }
    process.stdout.write(`\n${summary.passed}/${summary.total} passed; ${summary.failed} failed.\n`);
  }

  process.exitCode = summary.blocking_failed > 0 ? 1 : 0;
}

main().catch((error) => {
  process.stderr.write(`check runner error: ${error.stack ?? error.message}\n`);
  process.exitCode = 2;
});
