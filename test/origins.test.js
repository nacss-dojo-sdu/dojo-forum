import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

// Low-bandwidth, phone-first, no third-party runtime: the prototype's jsDelivr
// Discord SDK import is the thing we are replacing. A CDN URL in shipped code
// fails this gate.
test('no external origin appears in src/ or public/', () => {
  const surfaces = [...walk(join(ROOT, 'src')), ...walk(join(ROOT, 'public'))];
  assert.ok(surfaces.length > 0, 'expected files to scan');

  const hits = [];
  for (const file of surfaces) {
    const text = readFileSync(file, 'utf8');
    // Allow the W3C namespace strings, which are identifiers, not fetches.
    const cleaned = text.replaceAll('http://www.w3.org/2000/svg', '').replaceAll('http://www.w3.org/1999/xhtml', '');
    const found = cleaned.match(/https?:\/\/[^\s'"`)+]+/g) || [];
    for (const url of found) hits.push(`${relative(ROOT, file)} -> ${url}`);
  }
  assert.deepEqual(hits, [], `external origins found:\n${hits.join('\n')}`);
});
