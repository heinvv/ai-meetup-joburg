CREATE TABLE comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  event_id TEXT NOT NULL,
  parent_id INTEGER REFERENCES comments (id),
  user_id TEXT REFERENCES "user" ("id") ON DELETE SET NULL,
  body TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT,
  deleted_at TEXT
);

CREATE INDEX comments_event ON comments (event_id, created_at);
CREATE INDEX comments_user ON comments (user_id, created_at);

CREATE TABLE session_feedback (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  event_id TEXT NOT NULL,
  user_id TEXT NOT NULL REFERENCES "user" ("id") ON DELETE CASCADE,
  useful TEXT NOT NULL CHECK (useful IN ('yes', 'partly', 'no')),
  improve TEXT NOT NULL DEFAULT '',
  topic TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT,
  UNIQUE (event_id, user_id)
);
