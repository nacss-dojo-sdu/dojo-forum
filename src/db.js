// The read path is ONE db.batch() per request. Cloudflare's free tier allows 50
// queries per Worker invocation, and a batch counts as one — so a page load that
// issues several statements in one batch stays inside the budget. Two batches
// would mean two round trips and a slow phone on a weak connection.

export class QueryBudgetError extends Error {
  constructor(message) {
    super(message);
    this.name = 'QueryBudgetError';
  }
}

const used = new WeakMap();

/**
 * Run every statement for one request in a single db.batch().
 * Calling it twice on the same D1 object is refused: that is the budget breach.
 */
export async function oneBatch(db, statements, options = {}) {
  if (!Array.isArray(statements) || statements.length === 0) {
    throw new QueryBudgetError('oneBatch needs at least one statement');
  }
  if (used.get(db)) {
    throw new QueryBudgetError(
      `query budget exceeded: oneBatch already ran for this request (${options.requestId ?? 'unknown'}). ` +
        'Combine statements into the single db.batch() call.',
    );
  }
  used.set(db, true);
  return db.batch(statements);
}

/** Test helper: forget the per-db budget so a suite can reuse a fake. */
export function resetBudget(db) {
  used.delete(db);
}
