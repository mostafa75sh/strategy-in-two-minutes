CREATE TABLE IF NOT EXISTS accounts(
  id TEXT PRIMARY KEY, role TEXT NOT NULL CHECK(role IN ('student','parent')),
  alias TEXT NOT NULL, grade INTEGER, token_hash TEXT NOT NULL UNIQUE,
  link_code TEXT UNIQUE, created_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS links(
  parent_id TEXT NOT NULL, student_id TEXT NOT NULL, created_at TEXT NOT NULL,
  PRIMARY KEY(parent_id,student_id));
CREATE TABLE IF NOT EXISTS progress(
  student_id TEXT PRIMARY KEY, data_json TEXT NOT NULL DEFAULT '{}', updated_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS notifications(
  id TEXT PRIMARY KEY, parent_id TEXT NOT NULL, student_id TEXT NOT NULL,
  kind TEXT NOT NULL DEFAULT 'message', title TEXT NOT NULL, message TEXT NOT NULL,
  created_at TEXT NOT NULL, read_at TEXT);
CREATE TABLE IF NOT EXISTS rate_limits(k TEXT PRIMARY KEY,n INTEGER NOT NULL DEFAULT 0,bucket INTEGER NOT NULL DEFAULT 0);
CREATE INDEX IF NOT EXISTS idx_links_student ON links(student_id);
CREATE INDEX IF NOT EXISTS idx_notifications_student ON notifications(student_id,created_at DESC);
CREATE INDEX IF NOT EXISTS idx_rate_limits_bucket ON rate_limits(bucket);
CREATE TABLE IF NOT EXISTS child_cards(
  student_id TEXT PRIMARY KEY, owner_parent_id TEXT NOT NULL,
  entry_code TEXT NOT NULL UNIQUE, invite_code TEXT UNIQUE,
  disabled INTEGER NOT NULL DEFAULT 0, claimed_at TEXT, created_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS student_sessions(
  token_hash TEXT PRIMARY KEY, student_id TEXT NOT NULL, created_at TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS idx_child_cards_owner ON child_cards(owner_parent_id);
CREATE INDEX IF NOT EXISTS idx_student_sessions_student ON student_sessions(student_id);
