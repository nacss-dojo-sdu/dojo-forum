// Data contracts. Content is data, not code: editing data/ changes the page with
// no code diff (master brief §8). A malformed contract must name the file and
// the key, so a bad edit fails loudly instead of rendering half a roadmap.

export class DataContractError extends Error {
  constructor(message) {
    super(message);
    this.name = 'DataContractError';
  }
}

function requireKey(kind, obj, keys, where = 'root') {
  for (const key of keys) {
    const value = obj?.[key];
    if (value === undefined || value === null || value === '') {
      throw new DataContractError(`data contract violated: ${kind} is missing required key "${key}" at ${where}`);
    }
  }
}

function requireArray(kind, obj, key) {
  if (!Array.isArray(obj?.[key]) || obj[key].length === 0) {
    throw new DataContractError(`data contract violated: ${kind} requires a non-empty "${key}" array`);
  }
}

const contract = {
  roadmap(data) {
    requireArray('roadmap', data, 'nodes');
    data.nodes.forEach((node, i) => {
      requireKey('roadmap', node, ['id', 'title', 'level', 'order'], `nodes[${i}]`);
      if (typeof node.order !== 'number') {
        throw new DataContractError(`data contract violated: roadmap.nodes[${i}].order must be a number`);
      }
    });
  },
  badges(data) {
    requireArray('badges', data, 'badges');
    data.badges.forEach((badge, i) => {
      requireKey('badges', badge, ['slug', 'name', 'tier', 'criteria'], `badges[${i}]`);
    });
  },
  terms(data) {
    requireArray('terms', data, 'terms');
    data.terms.forEach((term, i) => {
      requireKey('terms', term, ['term', 'definition', 'visibility'], `terms[${i}]`);
      if (!['public', 'internal'].includes(term.visibility)) {
        throw new DataContractError(`data contract violated: terms[${i}].visibility must be public|internal`);
      }
    });
  },
};

export function loadData(kind, raw) {
  const check = contract[kind];
  if (!check) throw new DataContractError(`unknown data contract: ${kind}`);
  check(raw);
  return raw;
}
