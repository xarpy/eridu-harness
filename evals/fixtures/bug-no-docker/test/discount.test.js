import assert from "node:assert/strict";
import { applyDiscount } from "../src/discount.js";

const cases = [
  ["aplica desconto percentual", () => {
    assert.equal(applyDiscount(200, 25), 150);
  }],
  ["rejeita percentual fora do intervalo", () => {
    assert.throws(() => applyDiscount(100, 101), RangeError);
  }],
  ["rejeita total negativo", () => {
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
