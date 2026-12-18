-- NACSS Dojo Forum — schema 0001.
-- Written, validated locally with node:sqlite, NOT applied to any D1 database.
-- Applying it is a separate gate (docs/ADMIN.md: account must be NACSS-org-owned).
--
-- Privacy rule: public profile and private account are separate tables, so a
-- public query cannot accidentally return a private field.
-- Integrity rule: reputation is an append-only event ledger, summed, never a
-- writable counter. Internal material never enters this schema.

PRAGMA foreign_keys = ON;

-- Identity ------------------------------------------------------------------
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  handle TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('member','contributor','trusted','moderator','admin')),
  status TEXT NOT NULL CHECK (status IN ('active','suspended','deleted')),
  created_at TEXT NOT NULL
);

CREATE TABLE profiles (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL,
  level TEXT NOT NULL CHECK (level IN ('100L','200L','300L','400L','alumni')),
  belt TEXT,
  bio TEXT,
  visibility TEXT NOT NULL DEFAULT 'public' CHECK (visibility IN ('public','private'))
);

CREATE TABLE sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL UNIQUE,
  csrf_hash TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  revoked_at TEXT
);

CREATE TABLE matric (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  matric_hash TEXT NOT NULL,
  admission_year INTEGER NOT NULL,
  level TEXT NOT NULL,
  verified_by TEXT,
  verified_at TEXT
);

CREATE TABLE consents (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind TEXT NOT NULL,
  granted_at TEXT NOT NULL,
  revoked_at TEXT
);

-- Account registry ----------------------------------------------------------
CREATE TABLE external_accounts (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  platform TEXT NOT NULL,
  username TEXT NOT NULL,
  profile_url TEXT,
  purpose TEXT,
  verification_method TEXT,
  verified_at TEXT,
  status TEXT NOT NULL DEFAULT 'unverified' CHECK (status IN ('unverified','verified','rejected')),
  UNIQUE (user_id, platform, username)
);

CREATE TABLE verification_events (
  id TEXT PRIMARY KEY,
  external_account_id TEXT NOT NULL REFERENCES external_accounts(id) ON DELETE CASCADE,
  method TEXT NOT NULL,
  evidence_url TEXT,
  actor_user_id TEXT REFERENCES users(id),
  created_at TEXT NOT NULL
);

CREATE TABLE sync_snapshots (
  id TEXT PRIMARY KEY,
  external_account_id TEXT NOT NULL REFERENCES external_accounts(id) ON DELETE CASCADE,
  source TEXT NOT NULL,
  payload_digest TEXT NOT NULL,
  captured_at TEXT NOT NULL
);

-- Content -------------------------------------------------------------------
CREATE TABLE posts (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL CHECK (type IN ('question','answer','comment','writeup')),
  author_id TEXT NOT NULL REFERENCES users(id),
  title TEXT,
  body_md TEXT NOT NULL,
  body_html TEXT NOT NULL,
  score INTEGER NOT NULL DEFAULT 0,
  state TEXT NOT NULL DEFAULT 'draft' CHECK (state IN ('draft','published','locked','deleted')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE post_revisions (
  id TEXT PRIMARY KEY,
  post_id TEXT NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  edited_by TEXT NOT NULL REFERENCES users(id),
  body_md TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE comments (
  id TEXT PRIMARY KEY,
  post_id TEXT NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  author_id TEXT NOT NULL REFERENCES users(id),
  body_md TEXT NOT NULL,
  score INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);

CREATE TABLE tags (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  count INTEGER NOT NULL DEFAULT 0,
  is_moderator_only INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE post_tags (
  post_id TEXT NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  tag_id TEXT NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, tag_id)
);

CREATE TABLE questions (
  post_id TEXT PRIMARY KEY REFERENCES posts(id) ON DELETE CASCADE,
  accepted_answer_id TEXT REFERENCES posts(id),
  answer_count INTEGER NOT NULL DEFAULT 0,
  view_count INTEGER NOT NULL DEFAULT 0,
  last_activity_at TEXT
);

CREATE TABLE answers (
  post_id TEXT PRIMARY KEY REFERENCES posts(id) ON DELETE CASCADE,
  question_id TEXT NOT NULL REFERENCES questions(post_id) ON DELETE CASCADE,
  is_accepted INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE writeups (
  post_id TEXT PRIMARY KEY REFERENCES posts(id) ON DELETE CASCADE,
  domain TEXT,
  review_state TEXT NOT NULL DEFAULT 'draft' CHECK (review_state IN ('draft','submitted','in_review','published','returned'))
);

-- Standing ------------------------------------------------------------------
CREATE TABLE votes (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  post_id TEXT NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  value INTEGER NOT NULL CHECK (value IN (-1, 0, 1)),
  created_at TEXT NOT NULL,
  PRIMARY KEY (user_id, post_id)
);

CREATE TABLE reputation_events (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind TEXT NOT NULL,
  delta INTEGER NOT NULL,
  post_id TEXT,
  created_at TEXT NOT NULL
);

CREATE TABLE badges (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  family TEXT NOT NULL,
  tier TEXT NOT NULL CHECK (tier IN ('bronze','silver','gold')),
  criteria_json TEXT NOT NULL
);

CREATE TABLE user_badges (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  badge_id TEXT NOT NULL REFERENCES badges(id),
  awarded_by TEXT REFERENCES users(id),
  awarded_at TEXT NOT NULL,
  revoked_at TEXT,
  UNIQUE (user_id, badge_id)
);

CREATE TABLE belts (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  level TEXT NOT NULL,
  criteria_json TEXT NOT NULL
);

CREATE TABLE user_belts (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  belt_id TEXT NOT NULL REFERENCES belts(id),
  evidence_ref TEXT NOT NULL,
  verified_by TEXT REFERENCES users(id),
  verified_at TEXT NOT NULL
);

-- Path ---------------------------------------------------------------------
CREATE TABLE roadmap_nodes (
  id TEXT PRIMARY KEY,
  level TEXT NOT NULL,
  phase TEXT,
  ordering INTEGER NOT NULL,
  title TEXT NOT NULL,
  body_md TEXT,
  requires_json TEXT
);

CREATE TABLE roadmap_edges (
  from_node TEXT NOT NULL REFERENCES roadmap_nodes(id) ON DELETE CASCADE,
  to_node TEXT NOT NULL REFERENCES roadmap_nodes(id) ON DELETE CASCADE,
  kind TEXT NOT NULL,
  PRIMARY KEY (from_node, to_node, kind)
);

CREATE TABLE progress_events (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  node_id TEXT NOT NULL REFERENCES roadmap_nodes(id),
  evidence_ref TEXT,
  state TEXT NOT NULL CHECK (state IN ('claimed','verified','rejected')),
  created_at TEXT NOT NULL
);

CREATE TABLE module_unlocks (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  node_id TEXT NOT NULL REFERENCES roadmap_nodes(id),
  committee_user_id TEXT REFERENCES users(id),
  decision TEXT NOT NULL CHECK (decision IN ('approved','rejected')),
  decided_at TEXT NOT NULL
);

-- Leaderboard ---------------------------------------------------------------
CREATE TABLE lb_sources (
  id TEXT PRIMARY KEY,
  platform TEXT NOT NULL,
  metric TEXT NOT NULL,
  notes TEXT
);

CREATE TABLE lb_snapshots (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  source_id TEXT NOT NULL REFERENCES lb_sources(id),
  raw_value REAL NOT NULL,
  captured_at TEXT NOT NULL
);

CREATE TABLE lb_formula_versions (
  id TEXT PRIMARY KEY,
  version TEXT NOT NULL UNIQUE,
  weights_json TEXT NOT NULL,
  normalisation_json TEXT NOT NULL,
  effective_from TEXT,
  proposed INTEGER NOT NULL DEFAULT 1
);

-- Community -----------------------------------------------------------------
CREATE TABLE activities (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL,
  title TEXT NOT NULL,
  starts_at TEXT,
  ends_at TEXT,
  location TEXT,
  body_md TEXT
);

CREATE TABLE resources (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  url TEXT NOT NULL,
  section TEXT,
  notes TEXT
);

CREATE TABLE income_paths (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  approval_ref TEXT NOT NULL,
  body_md TEXT
);

-- Safety --------------------------------------------------------------------
CREATE TABLE flags (
  id TEXT PRIMARY KEY,
  post_id TEXT REFERENCES posts(id) ON DELETE CASCADE,
  raised_by TEXT REFERENCES users(id),
  reason TEXT NOT NULL,
  state TEXT NOT NULL DEFAULT 'open' CHECK (state IN ('open','reviewed','dismissed','actioned'))
);

CREATE TABLE moderation_actions (
  id TEXT PRIMARY KEY,
  actor_id TEXT NOT NULL REFERENCES users(id),
  target_ref TEXT NOT NULL,
  action TEXT NOT NULL,
  reason TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE audit_log (
  id TEXT PRIMARY KEY,
  actor_id TEXT REFERENCES users(id),
  action TEXT NOT NULL,
  target_ref TEXT,
  before_digest TEXT,
  after_digest TEXT,
  at TEXT NOT NULL
);

CREATE TABLE rate_limits (
  key TEXT NOT NULL,
  window_start TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (key, window_start)
);

CREATE TABLE settings (
  key TEXT PRIMARY KEY,
  value_json TEXT NOT NULL
);

-- CV ------------------------------------------------------------------------
CREATE TABLE cv_entries (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind TEXT NOT NULL,
  claim TEXT NOT NULL,
  evidence_ref TEXT NOT NULL,
  verified_at TEXT NOT NULL CHECK (verified_at <> '')
);

CREATE TABLE cv_exports (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  generated_at TEXT NOT NULL,
  digest TEXT NOT NULL
);

-- Indexes -------------------------------------------------------------------
CREATE INDEX idx_posts_type_state ON posts(type, state);
CREATE INDEX idx_posts_author ON posts(author_id);
CREATE INDEX idx_comments_post ON comments(post_id);
CREATE INDEX idx_reputation_user ON reputation_events(user_id);
CREATE INDEX idx_progress_user_node ON progress_events(user_id, node_id);
CREATE INDEX idx_audit_at ON audit_log(at);
