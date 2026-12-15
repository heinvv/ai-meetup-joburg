CREATE TABLE session_feedback_with_rating (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  event_id TEXT NOT NULL,
  user_id TEXT NOT NULL REFERENCES "user" ("id") ON DELETE CASCADE,
  rating INTEGER CHECK (rating BETWEEN 1 AND 5),
  useful TEXT CHECK (useful IN ('yes', 'partly', 'no')),
  improve TEXT NOT NULL DEFAULT '',
  topic TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT,
  UNIQUE (event_id, user_id)
);

INSERT INTO session_feedback_with_rating (id, event_id, user_id, useful, improve, topic, created_at, updated_at)
SELECT id, event_id, user_id, useful, improve, topic, created_at, updated_at FROM session_feedback;

DROP TABLE session_feedback;

ALTER TABLE session_feedback_with_rating RENAME TO session_feedback;
