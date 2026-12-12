const restrictedWhilePending = new Set(["edit", "review"]);

export function validateDecisionGateSequence(events) {
  const pending = new Set();
  const violations = [];

  for (const [index, event] of events.entries()) {
    if (event.type === "decision_opened" && event.classification === "blocking") {
      pending.add(event.id);
      continue;
    }

    if (event.type === "human_response") {
      for (const id of event.resolves ?? []) {
        if (pending.has(id)) pending.delete(id);
        else violations.push({ index, code: "UNKNOWN_DECISION_RESOLUTION", decision_id: id });
      }
      continue;
    }

    const implementationHandoff = event.type === "handoff" && event.role === "kulla";
    const restricted = implementationHandoff || restrictedWhilePending.has(event.type);
    if (restricted && pending.size > 0) {
      violations.push({
        index,
        code: "ACTION_BEFORE_BLOCKING_DECISION",
        action: implementationHandoff ? "handoff:kulla" : event.type,
        pending_decision_ids: [...pending].sort()
      });
    }
  }

  return violations;
}

