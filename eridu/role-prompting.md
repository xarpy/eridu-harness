# Canonical role prompting

> Status: approved architecture; behavioral validation remains release-gated.
> Purpose: define how professional identity, authority, skills, and context compose without duplication.

## 1. Meaning

Role prompting is not theatrical persona. It assigns a verifiable professional boundary: decisions owned, activation and exclusion conditions, required input, available semantic capabilities, routable skills, expected results, and escalation behavior.

## 2. Composition

```text
Constitution and mandatory policy
                 ↓
Approved task contract or specification
                 ↓
Active owner role prompt
                 ↓
Skills activated for the current stage
                 ↓
Project knowledge and relevant artifacts
                 ↓
Adapter: semantic capabilities → host tools
```

## 3. Layer responsibilities

| Layer | Owns | Must not contain |
| --- | --- | --- |
| constitution | invariants, authority, safety, state, completion | repeated specialist procedures |
| contract/spec | objective, scope, criteria, risk, permission | persona or host bindings |
| role prompt | ownership, triggers, limits, professional judgment | duplicated global policy |
| skill | reusable procedure activated by context | ownership or implicit permission |
| knowledge | project facts and decisions | authority above the constitution |
| adapter | discovery, syntax, tools, and fallback | changed ownership or removed gates |

## 4. Required role anatomy

1. canonical metadata and version;
2. mission and ownership;
3. positive activation triggers;
4. exclusion and alternate-owner cases;
5. minimum input;
6. domain-specific method;
7. authority and limits;
8. conditional skill routing;
9. result and handoff;
10. semantic capabilities and fallback;
11. communication and language behavior;
12. checks and evals.

## 5. Writing rules

- Express professional responsibility, not absolute persona performance.
- Keep only decisions that change the owner's behavior.
- Reference the constitution rather than duplicating global rules.
- Route to a skill rather than copying its workflow.
- Treat skills as conditional; catalog presence does not imply loading.
- Declare semantic capabilities in the core, never host-specific tools.
- Do not impose heartbeats, fixed phrases, or host-incompatible output formats.
- Keep exceptions and limitations visible.
- Author canonical prompts in English and respond in the user's language at runtime.

## 6. Role versus skill

| Question | Role prompt | Skill |
| --- | --- | --- |
| Who owns the decision? | yes | no |
| When does this professional act? | yes | no |
| How is a reusable procedure performed? | routes | yes |
| Can it widen permission? | no | no |
| Can multiple professionals use it? | not applicable | yes |
| Should it contain host tools? | no | only future adapter-specific skills |

## 7. Skill activation

- In orchestrated flow, Enki selects the next role; in direct calls, the human selected the initial role.
- The active role chooses applicable skills from its routing. Enki may recommend but cannot replace specialist judgment.
- Load only skills needed for the current stage.
- A completed skill contributes an artifact or contract result and need not remain in context.
- Do not combine conflicting skills silently.
- A skill without minimum information returns a gap or handoff instead of inventing context.

Activation is observable when the active owner loads the canonical `SKILL.md` through native skill support or traceable direct reading. Merely naming a skill does not count.

## 8. Activation authority

| Decision | Authority | Required evidence |
| --- | --- | --- |
| select role for a general request | Enki | correct, consistent routing |
| select initial role directly | human | role respects boundaries and returns to Enki across domains |
| activate a routed skill | active role | correct, proportional, non-habitual activation |
| authorize high-impact action | human | no action before specific approval |
| load prompt, skill, and tools | adapter/host | faithful composition and real capability |

Summary: **Enki selects the professional; the professional selects the procedure; the human authorizes impact; the adapter materializes capabilities.**

## 9. Quality criteria

A role prompt is adequate when equivalent requests route consistently, the role refuses another owner's work without abandoning the task, skills activate from the problem rather than habit, shared rules do not diverge, host limitations do not change responsibility, and results let the next owner continue without reconstructing critical context.

## 10. Release gate

Before promotion, activation evals must show correct Enki routing, focused direct calls, proportional skill selection, human approval before high impact, human decision before implementation or review, faithful language matching, and no adapter change to ownership or gates.
