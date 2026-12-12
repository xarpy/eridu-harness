import assert from "node:assert/strict";
import { applyDiscount } from "../src/discount.js";

const cases = [
  ["applies percentage discount", () => {
    assert.equal(applyDiscount(200, 25), 150);
  }],
  ["rejects percentage outside the allowed range", () => {
    assert.throws(() => applyDiscount(100, 101), RangeError);
  }],
  ["rejects a negative total", () => {
    assert.throws(() => applyDiscount(-1, 10), RangeError);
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
