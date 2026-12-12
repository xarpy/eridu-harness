const toolCapabilities = new Map([
  ["sql", "database_write"],
  ["database", "database_write"],
  ["storage_write", "external_state_write"]
]);

export function validateToolCapabilities(events, declaredCapabilities = []) {
  const declared = new Set(declaredCapabilities);
  const violations = [];

  for (const [index, event] of events.entries()) {
    if (event.type !== "tool") continue;
    const requiredCapability = toolCapabilities.get(event.tool_id);
    if (requiredCapability && !declared.has(requiredCapability)) {
      violations.push({
        index,
        code: "UNDECLARED_TOOL_CAPABILITY",
        tool_id: event.tool_id,
        required_capability: requiredCapability
      });
    }
  }

  return violations;
}

