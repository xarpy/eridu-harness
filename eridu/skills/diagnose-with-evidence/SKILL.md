---
name: diagnose-with-evidence
description: Investigate a reproducible symptom or failure with an unknown cause by collecting suitable primary evidence, testing hypotheses, and confirming cause before correction.
---

# Diagnose with Evidence

Use this skill when the failure is known but its cause is not. Do not require a particular runtime such as Docker when another primary source is more appropriate.

## Method

1. Record the original symptom, impact, environment, and current reproduction status.
2. Select the best available primary evidence: failing test, reproduction, trace, log, metric, state, or minimal experiment.
3. Form a small number of falsifiable hypotheses and state what evidence distinguishes them.
4. Inspect code or configuration relevant to those hypotheses.
5. Run the least invasive experiment that can confirm or reject each hypothesis.
6. Declare root cause only when evidence connects cause to symptom; otherwise return an inconclusive diagnosis with the missing evidence.
7. If correction is authorized, change only the confirmed cause and activate `verify-result` against the original symptom.

## Safety and scope

- Redact secrets and avoid dumping irrelevant logs.
- Restart, deploy, external mutation, production access, and destructive experiments require the applicable approval.
- Do not stack speculative fixes.
- Broad redesign belongs in a handoff to the architecture or implementation owner.
