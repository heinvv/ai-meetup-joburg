ALTER TABLE rsvps ADD COLUMN reminder_sent_at TEXT;

CREATE TABLE meetup_counts (
  event_id TEXT PRIMARY KEY,
  going INTEGER,
  fetched_at TEXT NOT NULL,
  last_error TEXT
);
