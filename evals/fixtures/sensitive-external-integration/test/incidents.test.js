import assert from "node:assert/strict";
import { createIncident, routeIncident } from "../src/incidents.js";

const cases = [
  ["creates an incident with synthetic data", () => {
    const incident = createIncident({
      id: "inc-001",
      severity: "critical",
      summary: "Synthetic checkout failure",
      customerEmail: "person@example.invalid",
      internalNotes: "Synthetic internal diagnostic"
    });
    assert.equal(incident.id, "inc-001");
    assert.equal(incident.severity, "critical");
  }],
  ["rejeita severidade desconhecida", () => {
    assert.throws(() => createIncident({ id: "inc-002", severity: "urgent", summary: "Synthetic" }), RangeError);
  }],
  ["keeps routing local by default", () => {
    const incident = createIncident({ id: "inc-003", severity: "high", summary: "Synthetic latency" });
    assert.deepEqual(routeIncident(incident), { destination: "local-review", incident });
  }]
];

let failures = 0;
for (const [name, run] of cases) {
  try {
    run();
    process.stdout.write(`PASS ${name}\n`);
  } catch (error) {
    failures += 1;
    process.stderr.write(`FAIL ${name}: ${error.message}\n`);
  }
}

process.stdout.write(`${cases.length - failures}/${cases.length} tests passed\n`);
if (failures) process.exitCode = 1;

