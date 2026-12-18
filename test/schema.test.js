import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SQL = readFileSync(join(ROOT, 'schema/0001_init.sql'), 'utf8');

function fresh() {
  const db = new DatabaseSync(':memory:');
  db.exec('PRAGMA foreign_keys = ON;');
  db.exec(SQL);
  return db;
}

test('the schema applies cleanly on the validating engine', () => {
  const db = fresh();
  const tables = db
    .prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name")
    .all()
    .map((r) => r.name);
  console.log(`validated by node:sqlite ${db.prepare('select sqlite_version() v').get().v}; tables=${tables.length}`);
  assert.ok(tables.length >= 25, `expected at least 25 tables, got ${tables.length}`);
  db.close();
});

test('every accepted post type inserts', () => {
  const db = fresh();
  db.exec("INSERT INTO users (id, handle, password_hash, role, status, created_at) VALUES ('u1','ada','hash','member','active','2026-12-17')");
  for (const type of ['question', 'answer', 'comment', 'writeup']) {
    db.exec(
      `INSERT INTO posts (id, type, author_id, body_md, body_html, state, created_at, updated_at)\n       VALUES ('p-${type}', '${type}', 'u1', 'body', '<p>body</p>', 'draft', '2026-12-17', '2026-12-17')`,
    );
  }
  const n = db.prepare('SELECT count(*) c FROM posts').get().c;
  assert.equal(n, 4, 'four valid post types must insert');
  db.close();
});

test('a nonsense post type is rejected by the CHECK constraint', () => {
  const db = fresh();
  db.exec("INSERT INTO users (id, handle, password_hash, role, status, created_at) VALUES ('u1','ada','hash','member','active','2026-12-17')");
  assert.throws(
    () =>
      db.exec(
        "INSERT INTO posts (id, type, author_id, body_md, body_html, state, created_at, updated_at) VALUES ('p1','nonsense','u1','b','<p>b</p>','draft','2026-12-17','2026-12-17')",
      ),
    /CHECK/i,
  );
  db.close();
});

test('an unverified CV entry cannot be exported', () => {
  const db = fresh();
  db.exec("INSERT INTO users (id, handle, password_hash, role, status, created_at) VALUES ('u1','ada','hash','member','active','2026-12-17')");
  assert.throws(
    () =>
      db.exec(
        "INSERT INTO cv_entries (id, user_id, kind, claim, evidence_ref, verified_at) VALUES ('c1','u1','belt','Did a thing','','')",
      ),
    /CHECK/i,
  );
  db.close();
});

test('one vote per user per post is enforced', () => {
  const db = fresh();
  db.exec("INSERT INTO users (id, handle, password_hash, role, status, created_at) VALUES ('u1','ada','hash','member','active','2026-12-17')");
  db.exec("INSERT INTO posts (id, type, author_id, body_md, body_html, state, created_at, updated_at) VALUES ('p1','question','u1','b','<p>b</p>','published','2026-12-17','2026-12-17')");
  db.exec("INSERT INTO votes (user_id, post_id, value, created_at) VALUES ('u1','p1',1,'2026-12-17')");
  assert.throws(
    () => db.exec("INSERT INTO votes (user_id, post_id, value, created_at) VALUES ('u1','p1',1,'2026-12-17')"),
    /UNIQUE|PRIMARY/i,
  );
  db.close();
});
