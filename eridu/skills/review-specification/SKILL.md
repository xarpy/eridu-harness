---
name: review-specification
description: Review a proposed specification, design, or implementation plan before execution for ambiguity, scope, feasibility, testability, dependencies, risk, and missing decisions.
---

# Review Specification

Use this skill before implementation when correcting the plan is cheaper than correcting code. Do not use it as the post-implementation quality review.

## Review lenses

- objective and user outcome are unambiguous;
- included and excluded scope agree;
- acceptance criteria are observable;
- proposed steps can produce the stated result;
- dependencies, migration, compatibility, and rollback are addressed when relevant;
- ownership, approvals, and handoffs are clear;
- tests and verification cover important behavior and risk;
- unresolved choices are visible rather than embedded as assumptions.

## Outcome

Classify findings as:

- blocking ambiguity or missing decision;
- non-blocking risk or clarification;
- optional improvement.

Tie each finding to a concrete part of the spec and state the condition for resolution. Approve when no blocking issue remains; do not redesign the entire solution merely because another valid approach exists.

## Boundaries

- Review the specification actually provided, not an imagined implementation.
- Do not approve feasibility claims without enough project context.
- Preserve the architecture and product owners' decision rights.
