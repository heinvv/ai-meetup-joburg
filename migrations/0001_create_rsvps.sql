CREATE TABLE rsvps (
  id INTEGER PRIMARY KEY,
  event_id TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (event_id, email)
);

CREATE INDEX rsvps_event ON rsvps (event_id, created_at);
