---
name: structure-handoff
description: Transfer a task between professional owners, into independent review, or to human escalation while preserving objective, decisions, scope, evidence, risks, and acceptance criteria.
---

# Structure Handoff

Use this skill when ownership changes or a formal review/escalation begins. Do not create handoffs for ordinary progress within the same owner.

## Required content

- task and handoff IDs;
- source, destination, and reason;
- requested objective/action;
- relevant context and accepted decisions;
- included scope and constraints;
- acceptance criteria;
- artifacts and evidence already available;
- risks, open questions, and approvals still needed.
- `decision_gate` with explicit status (`none`, `non_blocking`, or `blocking`) and every relevant decision ID, classification, and resolution state.

## Method

1. Include only context that changes the receiver's decision or work.
2. Link to durable artifacts instead of copying large content when links are accessible.
3. Separate confirmed fact, prior decision, assumption, and open question.
4. State what the receiver owns and what remains outside scope.
5. Materialize the complete canonical handoff, including `decision_gate`, before invoking the receiving role.
6. Validate the handoff contract before changing task owner/state or dispatching a subagent. Missing required content blocks dispatch; it is not repaired after the receiver starts.
7. If a blocking decision remains pending, return to Enki/human instead of dispatching implementation or review.

## Boundaries

- A handoff is not permission to expand scope.
- Missing essential information should cause return or block, not invention.
- Do not omit `decision_gate` merely because all known decisions are resolved; use `{ "status": "none", "items": [] }`.
- Do not repair a malformed handoff by messaging a reviewer that has already completed; correct it before a new authorized dispatch.
- In an orchestrated session, specialists return the request to Enki; they do not directly invoke peers.
- Host-specific transport may vary, but the canonical information must remain reconstructable.
