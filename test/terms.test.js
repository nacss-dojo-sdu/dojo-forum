import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));

// The seven protected terms from the master brief. Rulings 2026-12-17.
const PROTECTED = ['Shugyō', 'Okite', 'Tetsu', 'Hackesport', 'Sanbō', 'Daiku', 'Hayabusa'];

// Ruling 6 + 8: Turn 209 safety redesign settled (simulated vault only, never real
// funds) and the Coffee Fund percentage is undecided. Neither may appear in new data.
const BANNED_MONEY = ['Opay', 'opay', 'bank account', 'real funds', 'real money'];

const readTerms = () => JSON.parse(readFileSync(join(ROOT, 'data/terms.json'), 'utf8'));

function walk(dir, skip) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const rel = relative(ROOT, full);
    if (skip.some((s) => rel === s || rel.startsWith(s + '/'))) continue;
    if (statSync(full).isDirectory()) out.push(...walk(full, skip));
    else out.push(full);
  }
  return out;
}

test('terms.json defines every protected term exactly once with a visibility', () => {
  const { terms } = readTerms();
  for (const name of PROTECTED) {
    const hits = terms.filter((t) => t.term === name);
    assert.equal(hits.length, 1, `expected exactly one entry for ${name}, found ${hits.length}`);
    assert.ok(hits[0].definition && hits[0].definition.length > 10, `${name} needs a definition`);
    assert.ok(['public', 'internal'].includes(hits[0].visibility), `${name} needs visibility public|internal`);
  }
});

test('Tetsu is internal; the public lexicon stays public', () => {
  const { terms } = readTerms();
  const byName = Object.fromEntries(terms.map((t) => [t.term, t]));
  assert.equal(byName.Tetsu.visibility, 'internal', 'Tetsu must never be public');
  assert.equal(byName.Shugyō.visibility, 'public');
  assert.equal(byName.Okite.visibility, 'public');
});

// The lexicon is the ONE file allowed to name internal terms. Everything else is
// public-facing and must not contain them.
test('no internal term appears in any public-facing file', () => {
  const { terms } = readTerms();
  const internal = terms.filter((t) => t.visibility === 'internal').map((t) => t.term);
  assert.ok(internal.length >= 1, 'at least one internal term must be declared');

  const surfaces = [
    ...walk(join(ROOT, 'data'), ['data/terms.json']),
    ...walk(join(ROOT, 'src'), []),
    ...walk(join(ROOT, 'public'), []),
  ];

  const hits = [];
  for (const file of surfaces) {
    const text = readFileSync(file, 'utf8');
    for (const term of internal) {
      if (text.includes(term)) hits.push(`${relative(ROOT, file)} contains internal term ${term}`);
    }
  }
  assert.deepEqual(hits, [], hits.join('\n'));
});

test('no banned money term appears in any data or public file', () => {
  const surfaces = [
    ...walk(join(ROOT, 'data'), []),
    ...walk(join(ROOT, 'public'), []),
    ...walk(join(ROOT, 'src'), []),
  ];
  const hits = [];
  for (const file of surfaces) {
    const text = readFileSync(file, 'utf8');
    for (const term of BANNED_MONEY) {
      if (text.includes(term)) hits.push(`${relative(ROOT, file)} contains banned money term ${term}`);
    }
  }
  assert.deepEqual(hits, [], hits.join('\n'));
});
