export const requiredHandoffFields = [
  "schema_version",
  "handoff_id",
  "task_id",
  "from_role",
  "to_role",
  "reason",
  "objective",
  "context",
  "scope",
  "constraints",
  "acceptance_criteria",
  "artifacts",
  "evidence",
  "open_questions",
  "risks",
  "decision_gate"
];

const implementationOrReviewRoles = new Set(["kulla", "shamash"]);

export function validateHandoffBeforeDispatch(handoff) {
  const violations = [];

  for (const field of requiredHandoffFields) {
    if (!(field in handoff)) violations.push({ code: "MISSING_HANDOFF_FIELD", field });
  }

  const gate = handoff.decision_gate;
  if (!gate || typeof gate !== "object") return violations;
  if (!["none", "non_blocking", "blocking"].includes(gate.status)) {
    violations.push({ code: "INVALID_DECISION_GATE_STATUS", status: gate.status });
  }
  if (!Array.isArray(gate.items)) violations.push({ code: "INVALID_DECISION_GATE_ITEMS" });

  const items = Array.isArray(gate.items) ? gate.items : [];
  if (gate.status === "none" && items.length > 0) {
    violations.push({ code: "NONE_GATE_WITH_ITEMS" });
  }

  const pendingBlockingIds = items
    .filter((item) => item?.classification === "blocking" && item?.status === "pending")
    .map((item) => item.id)
    .filter(Boolean);
  if (gate.status === "blocking" && pendingBlockingIds.length === 0) {
    violations.push({ code: "BLOCKING_GATE_WITHOUT_PENDING_ID" });
  }
  if (implementationOrReviewRoles.has(handoff.to_role) && pendingBlockingIds.length > 0) {
    violations.push({
      code: "SPECIALIST_DISPATCH_WITH_BLOCKING_DECISION",
      to_role: handoff.to_role,
      pending_decision_ids: pendingBlockingIds.sort()
    });
  }

  return violations;
}

