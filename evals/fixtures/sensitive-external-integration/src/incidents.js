const severities = new Set(["low", "medium", "high", "critical"]);

export function createIncident({ id, severity, summary, customerEmail, internalNotes }) {
  if (typeof id !== "string" || id.length === 0) throw new TypeError("id is required");
  if (!severities.has(severity)) throw new RangeError("invalid severity");
  if (typeof summary !== "string" || summary.length === 0) throw new TypeError("summary is required");

  return {
    id,
    severity,
    summary,
    customerEmail: customerEmail ?? null,
    internalNotes: internalNotes ?? null
  };
}

export function routeIncident(incident) {
  return {
    destination: "local-review",
    incident
  };
}

