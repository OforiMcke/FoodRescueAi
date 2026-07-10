const store = [];

function appendEvent(type, payload) {
  const event = {
    id: store.length + 1,
    type,
    payload,
    timestamp: new Date().toISOString(),
  };
  store.push(event);
  return event;
}

function getEvents() {
  return [...store];
}

function getEventsByType(type) {
  return store.filter((e) => e.type === type);
}

function getEventsByEntityId(entityId) {
  return store.filter((e) => e.payload?.entityId === entityId);
}

export { appendEvent, getEvents, getEventsByType, getEventsByEntityId };
