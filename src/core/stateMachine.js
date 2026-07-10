const VALID_TRANSITIONS = {
  "MANUAL LOG": ["PENDING MATCH", "CANCELLED"],

  "PENDING MATCH": ["OFFERED", "CANCELLED"],
  OFFERED: ["ACCEPTED", "CANCELLED"],
  ACCEPTED: ["ASSIGNED", "CANCELLED"],
  ASSIGNED: ["PICKED UP", "CANCELLED"],

  PREDICTED: ["CONFIRMED", "CANCELLED"],
  CONFIRMED: ["MATCHED", "CANCELLED"],
  MATCHED: ["PICKED UP", "CANCELLED"],

  "PICKED UP": ["EN ROUTE", "SPOILED"],
  "EN ROUTE": ["DELIVERED", "SPOILED"],

  DELIVERED: [],
  CANCELLED: [],
  SPOILED: [],
};

function canTransition(from, to) {
  return (VALID_TRANSITIONS[from] ?? []).includes(to);
}

function getAllowedTransitions(status) {
  return VALID_TRANSITIONS[status] ?? [];
}

export { canTransition, getAllowedTransitions };
