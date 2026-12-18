import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadData, DataContractError } from '../src/loader.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const raw = (p) => JSON.parse(readFileSync(join(ROOT, p), 'utf8'));

test('the three data contracts load from disk', () => {
  const roadmap = loadData('roadmap', raw('data/roadmap.json'));
  const badges = loadData('badges', raw('data/badges.json'));
  const terms = loadData('terms', raw('data/terms.json'));
  assert.ok(roadmap.nodes.length > 0, 'roadmap needs nodes');
  assert.ok(badges.badges.length > 0, 'badges needs rules');
  assert.ok(terms.terms.length >= 7, 'terms needs the protected lexicon');
});

test('a roadmap node missing its title is rejected by name', () => {
  const bad = raw('data/roadmap.json');
  delete bad.nodes[0].title;
  assert.throws(
    () => loadData('roadmap', bad),
    (err) => {
      assert.ok(err instanceof DataContractError);
      assert.match(err.message, /roadmap/);
      assert.match(err.message, /title/);
      return true;
    },
  );
});

test('a badge rule missing its criteria is rejected by name', () => {
  const bad = raw('data/badges.json');
  delete bad.badges[0].criteria;
  assert.throws(
    () => loadData('badges', bad),
    (err) => {
      assert.ok(err instanceof DataContractError);
      assert.match(err.message, /badges/);
      assert.match(err.message, /criteria/);
      return true;
    },
  );
});

test('an unknown data kind is rejected', () => {
  assert.throws(() => loadData('nonsense', {}), DataContractError);
});

test('an empty nodes array is rejected', () => {
  const bad = { ...raw('data/roadmap.json'), nodes: [] };
  assert.throws(() => loadData('roadmap', bad), /roadmap/);
});
