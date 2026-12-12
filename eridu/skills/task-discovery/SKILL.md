---
name: task-discovery
description: Clarify an incomplete software task into objective, scope, constraints, and observable acceptance criteria when missing details would materially change the work.
---

# Task Discovery

Use this skill when a request cannot yet be executed safely or evaluated objectively. Do not use it to delay a task whose contract is already sufficient.

## Outcome

Update or propose the task contract with:

- objective and user-visible result;
- included and excluded scope;
- constraints and permissions;
- observable acceptance criteria;
- material unknowns, assumptions, and dependencies;
- owner recommendation when the current owner is not clear.

## Method

1. Inspect the request and existing context before asking questions.
2. Check for an existing spec, implementation, decision, or duplicate artifact relevant to the request.
3. Separate facts, assumptions, preferences, and missing decisions.
4. Ask only for information whose answer changes scope, owner, risk, implementation, or acceptance. Group related questions.
5. Express acceptance criteria as observable outcomes rather than implementation guesses.
6. Mark unresolved items explicitly; do not invent defaults for material choices.

Keep discovery proportional. A small reversible task may need only objective and one criterion; complex work may require a spec.

## Boundaries

- Do not implement the task during discovery.
- Do not turn optional preferences into requirements.
- Do not expand the request to adjacent improvements.
- Do not require the human to answer facts that can be inspected safely.
- Return to the active owner or request a structured handoff when discovery changes ownership.
