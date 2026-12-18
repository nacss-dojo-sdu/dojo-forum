// Stage 0 session stub. No database, no cookie handling yet.
// Option C (approved): the Worker serves the interactive app same-origin, so the
// real session will be an HttpOnly cookie + CSRF double-submit token. Nothing
// below issues or accepts a session — it is the seam where Stage 1 plugs in.

export const SESSION_COOKIE = '__Host-nacss_session';
export const CSRF_HEADER = 'x-nacss-csrf';

export function issueSession() {
  throw new Error('issueSession: not implemented in Stage 0');
}

export function verifySession() {
  throw new Error('verifySession: not implemented in Stage 0');
}
