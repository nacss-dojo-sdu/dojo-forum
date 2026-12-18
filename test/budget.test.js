import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { oneBatch } from '../src/db.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));

// Fake D1 that counts batch calls. Cloudflare's free tier allows 50 queries
// per invocation, and a db.batch() counts as ONE. Our read path is one batch.
function fakeDb() {
  const state = { batches: 0, statements: 0 };
  return {
    state,
    prepare(sql) {
      return { sql, bind: () => ({ sql }) };
    },
    async batch(statements) {
      state.batches += 1;
      state.statements += statements.length;
      return statements.map(() => ({ results: [], success: true }));
    },
  };
}

test('oneBatch issues exactly one db.batch call', async () => {
  const db = fakeDb();
  await oneBatch(db, [db.prepare('select 1'), db.prepare('select 2'), db.prepare('select 3')]);
  assert.equal(db.state.batches, 1, 'a read path must be one batch');
  assert.equal(db.state.statements, 3);
});

test('a call that would issue a second batch is refused', async () => {
  const db = fakeDb();
  await oneBatch(db, [db.prepare('select 1')]);
  await assert.rejects(() => oneBatch(db, [db.prepare('select 2')], { requestId: 'r1' }), /batch/);
});

test('no D1 call happens at module scope', () => {
  const files = ['src/index.js', 'src/db.js', 'src/loader.js'];
  for (const file of files) {
    const text = readFileSync(join(ROOT, file), 'utf8');
    const lines = text.split('\n');
    // A prepare/batch at top level (column 0) would run on cold start and burn CPU.
    lines.forEach((line, i) => {
      assert.ok(
        !/^(await\s+)?(db|env)\.prepare\(/.test(line),
        `${file}:${i + 1} calls D1 at module scope: ${line.trim()}`,
      );
    });
  }
});
