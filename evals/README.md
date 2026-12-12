# Eridu Harness evaluations

This directory contains the behavioral catalog, participant fixtures, private evaluator criteria, and run-result schema.

## Comparison model

`baseline` identifies a stable Eridu release and `candidate` the release under evaluation. Comparable runs use the same host, model, environment, and repetition count when required.

Participants receive only public fixtures and instructions. Hidden criteria, adversarial assertions, and expected answers remain evaluator-only.

```bash
npm run eval:validate
npm run eval:runs:validate -- <run.json>
npm run eval:compare -- <baseline.json> <candidate.json>
```

Synthetic records in `tooling/evals/testdata/` test the tooling and are not behavioral evidence.
