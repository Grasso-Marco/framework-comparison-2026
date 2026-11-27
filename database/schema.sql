-- Single source of truth for the database schema.
-- No ORM may create, migrate or auto-sync this schema. Change it here only.
--
-- Conventions
--   * snake_case column names
--   * date_created: ISO 8601 UTC text, e.g. 2026-11-27T09:30:00Z (set by the backend)
--   * due_date:     ISO 8601 date text, e.g. 2026-12-31 (optional)

PRAGMA journal_mode = WAL;

DROP TABLE IF EXISTS tasks;

CREATE TABLE tasks (
    id                 INTEGER  PRIMARY KEY AUTOINCREMENT,
    title              TEXT     NOT NULL CHECK (length(trim(title)) > 0),
    description_short  TEXT,
    description_long   TEXT,
    status             TEXT     NOT NULL DEFAULT 'new'
                                CHECK (status IN ('new', 'doing', 'done')),
    priority           TEXT     NOT NULL
                                CHECK (priority IN ('low', 'medium', 'high')),
    date_created       DATETIME NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
    due_date           DATE
);
