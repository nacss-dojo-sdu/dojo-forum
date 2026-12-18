// Minimal HTML renderer. No template library, no build step: the phone receives
// HTML and the CSS is one file. Escaping is the one rule here — anything
// interpolated into markup goes through esc().

export function esc(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function page({ title, body, nav = [] }) {
  const links = nav.map(([href, label]) => `<a href="${esc(href)}">${esc(label)}</a>`).join('');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} · NACSS Dojo Forum</title>
<link rel="stylesheet" href="/styles.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="masthead"><span class="mark">NACSS Dojo</span>${links ? `<nav>${links}</nav>` : ''}</header>
<main id="main">${body}</main>
<footer class="foot"><p>NACSS (SDU Chapter) · Dojo Forum</p></footer>
</body>
</html>`;
}
