// Response helpers. Security headers are set here and nowhere else, so every
// route inherits the same policy.

const SECURITY_HEADERS = {
  'Content-Security-Policy':
    "default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'geolocation=(), microphone=(), camera=()',
};

function withHeaders(headers = {}) {
  return { ...SECURITY_HEADERS, ...headers };
}

export function json(body, { status = 200, headers = {} } = {}) {
  return new Response(JSON.stringify(body, null, 2), {
    status,
    headers: withHeaders({ 'Content-Type': 'application/json; charset=utf-8', ...headers }),
  });
}

export function html(body, { status = 200, headers = {} } = {}) {
  return new Response(body, {
    status,
    headers: withHeaders({ 'Content-Type': 'text/html; charset=utf-8', ...headers }),
  });
}

export function text(body, { status = 200, headers = {} } = {}) {
  return new Response(body, {
    status,
    headers: withHeaders({ 'Content-Type': 'text/plain; charset=utf-8', ...headers }),
  });
}

export { SECURITY_HEADERS };
