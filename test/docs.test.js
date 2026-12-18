import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const doc = (name) => readFileSync(join(ROOT, 'docs', name), 'utf8');

test('the four handover docs exist', () => {
  for (const name of ['ARCHITECTURE.md', 'DECISIONS.md', 'ADMIN.md', 'EXTENSION-POINTS.md']) {
    assert.ok(existsSync(join(ROOT, 'docs', name)), `docs/${name} is missing`);
  }
});

test('ADMIN.md marks the Cloudflare account decision as BLOCKED', () => {
  assert.match(doc('ADMIN.md'), /BLOCKED — awaiting account decision/);
});

test('DECISIONS.md records the frontend/auth fork as proposed, not settled', () => {
  const text = doc('DECISIONS.md');
  assert.match(text, /Option C/i);
  assert.match(text, /proposed — awaiting approval/i);
});

test('no credential-shaped string sits in a tracked file', () => {
  const targets = ['package.json', 'wrangler.toml', 'docs/ADMIN.md', 'docs/DECISIONS.md'];
  for (const rel of targets) {
    const text = readFileSync(join(ROOT, rel), 'utf8');
    assert.ok(!/CF_API_TOKEN\s*=\s*\S/.test(text), `${rel} looks like it contains a token`);
    assert.ok(!/Bearer\s+[A-Za-z0-9._-]{20,}/.test(text), `${rel} looks like it contains a bearer`);
  }
});
