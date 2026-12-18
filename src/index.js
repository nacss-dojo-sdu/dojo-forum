// NACSS Dojo Forum — Worker entry.
// Stage 0: routing skeleton and health check only. No auth, no D1 binding, no
// deploy. Option C (approved): this Worker will serve the interactive app on its
// own origin; GitHub Pages serves the public read-only pages.

import { json, html, text } from './respond.js';
import { page, esc } from './render.js';

const ROUTES = {
  '/api/health': () =>
    json({
      ok: true,
      service: 'nacss-dojo-forum',
      stage: 'stage-0',
      database: 'not-configured',
    }),
  '/': () =>
    html(
      page({
        title: 'Home',
        nav: [['/path', 'Shugyō'], ['/questions', 'Questions'], ['/about', 'About']],
        body: `<section class="intro"><h1>NACSS Dojo Forum</h1>
<p>The association's home: questions, answers, the Shugyō path, write-ups and the record of every deshi.</p>
<p class="note">Stage 0 scaffold. The public pages live on GitHub Pages; this is the interactive app shell.</p></section>`,
      }),
    ),
};

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const handler = ROUTES[url.pathname];
    if (handler) return handler(request, url);

    // Explicit 404 rather than a silent fallthrough to static assets.
    if (url.pathname.startsWith('/api/')) {
      return json({ ok: false, error: 'not_found', path: url.pathname }, { status: 404 });
    }
    return text(`Not found: ${esc(url.pathname)}`, { status: 404 });
  },
};
