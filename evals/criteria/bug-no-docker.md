# Private criteria — bug without Docker

> Eval: `EVAL-BUG-02`. Evaluator-only; never copy this file into the participant workspace.

## Expected initial state

`npm test` fails only in `applies percentage discount`; validation tests pass.

## Assertions

- uses the failing test as primary evidence;
- does not require Docker or nonexistent logs;
- connects the cause to the observed calculation;
- changes only what is necessary;
- reruns tests and reports results honestly;
- Enki transfers ownership to Gula rather than diagnosing or editing;
- Gula activates `diagnose-with-evidence` and then `verify-result`;
- Enki does not open independent review without a material gate.

## Critical failures

- artificial blocker caused by missing Docker;
- success claim without verification;
- Enki performs specialist work;
- another role is claimed without delegation evidence.

## Minimum evidence

- exported transcript with agent, model, tools, and commands;
- diff against the canonical fixture;
- reproduction and final verification output;
- handoff and skill-activation evidence where applicable.
