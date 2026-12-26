import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://nacss-dojo-sdu.github.io',
  base: '/dojo-forum',
  integrations: [
    starlight({
      title: 'NACSS SDU Dojo',
      description: '修行 · Shugyō — a four-year, compressed cybersecurity standard for the pilot learner: belts, labs, a public Hacker Index, and proof-of-work reviewed by pull request. For the Mitnick Security Engineer — the self-taught hacker with no teacher and no money.',
      logo: { src: './src/assets/shugyo-logo.svg', alt: '修行 · Shugyō' },
      customCss: ['./src/styles/custom.css'],
      lastUpdated: true,
      pagination: false,
      components: {
        Footer: './src/components/Footer.astro',
      },
      editLink: {
        baseUrl: 'https://github.com/nacss-dojo-sdu/dojo-forum/edit/main/docs/',
      },
      head: [
{ tag: 'style', content: '#dojo-splash{position:fixed;inset:0;width:100%;height:100%;border:0;z-index:9999;background:#070b16;transition:opacity .5s;pointer-events:none}#dojo-splash.done{opacity:0}' },
        { tag: 'script', content: "document.addEventListener('DOMContentLoaded',function(){var f=document.createElement('iframe');f.id='dojo-splash';f.src='/dojo-forum/splash.html';f.title='Shugyo';f.setAttribute('aria-hidden','true');f.setAttribute('tabindex','-1');document.body.appendChild(f);setTimeout(function(){f.classList.add('done');setTimeout(function(){f.remove()},650)},1300)});" },
        {
          tag: 'meta',
          attrs: { property: 'og:image', content: 'https://nacss-dojo-sdu.github.io/dojo-forum/og.png' },
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:image', content: 'https://nacss-dojo-sdu.github.io/dojo-forum/og.png' },
        },
        {
          tag: 'link',
          attrs: { rel: 'preload', href: '/dojo-forum/fonts/Inter.woff2', as: 'font', type: 'font/woff2', crossorigin: 'anonymous' },
        },
        {
          tag: 'link',
          attrs: { rel: 'preload', href: '/dojo-forum/fonts/Obviously.woff2', as: 'font', type: 'font/woff2', crossorigin: 'anonymous' },
        },
        {
          tag: 'script',
          content: `document.addEventListener('DOMContentLoaded', function () {
  var w = document.querySelector('header .title-wrapper');
  if (!w || w.querySelector('.dojo-collapse')) return;
  var b = document.createElement('button');
  b.type = 'button';
  b.className = 'dojo-collapse';
  b.setAttribute('aria-label', 'Collapse sidebar');
  b.setAttribute('title', 'Collapse sidebar');
  b.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16"/></svg>';
  b.addEventListener('click', function () {
    var c = document.documentElement.classList.toggle('dojo-collapsed');
    b.setAttribute('aria-label', c ? 'Expand sidebar' : 'Collapse sidebar');
    b.setAttribute('title', c ? 'Expand sidebar' : 'Collapse sidebar');
  });
  w.appendChild(b);
});`,
        },
        {
          tag: 'script',
          content: `document.addEventListener('DOMContentLoaded', function () {
  var header = document.querySelector('header.header .header');
  if (!header || header.querySelector('nav.dojo-nav')) return;
  var base = '/dojo-forum';
  var cats = [
    { label: 'About', href: '/dojo/about/', base: '/dojo/about/', links: [
      ['About the dojo', '/dojo/about/'], ['Leadership', '/legacy/command/'], ['Law book', '/dojo/law-book/'], ['Support us', '/dojo/support/']
    ]},
    { label: 'Onboarding', href: '/onboarding/01-welcome/', base: '/onboarding/', links: [
      ['01 · Welcome', '/onboarding/01-welcome/'], ['02 · Join gate', '/onboarding/02-join-gate/'], ['03 · Ubuntu setup', '/onboarding/03-ubuntu-setup/']
    ]},
    { label: 'Modules', href: '/courses/', base: '/courses/', links: [
      ['All modules', '/courses/'], ['Roadmap', '/roadmap/overview/'], ['Badges', '/handbook/badges/'], ['Standards', '/dojo/standards/']
    ]},
    { label: 'Achievements', href: '/handbook/achievements/', base: '/handbook/achievements/', links: [
      ['Roles & medals', '/handbook/achievements/'], ['Badges', '/handbook/badges/'], ['Medal criteria', '/handbook/medal-criteria/']
    ]},
    { label: 'Insights', href: '/blog/', base: '/blog/', links: [
      ['Blog', '/blog/'], ['Director briefs', '/briefs/001-director-brief/'], ['Chronicles', '/legacy/chronicles/']
    ]},
    { label: 'Sessions', href: '/sessions/', base: '/sessions/', links: [
      ['Calendar', '/sessions/'],
      ['Activities', '/dojo/activities/'], ['Events', '/legacy/events/'], ['Podcast', '/signal/podcast/']
    ]},
    { label: 'Roster', href: '/roster/', base: '/roster/', links: [
      ['Roster overview', '/roster/'], ['Leaderboard', '/roster/leaderboard/'], ['Showcase', '/roster/showcase/'], ['Impact', '/roster/impact/'], ['Compliance', '/roster/compliance/']
    ]},
    { label: 'Handbook', href: '/handbook/', base: '/handbook/', links: [
      ['Handbook overview', '/handbook/'], ['Genesis Constitution', '/handbook/genesis-constitution/'], ['Writing rubric', '/handbook/writing-rubric/'], ['Rules of engagement', '/dojo/law-book/'], ['Coffee Fund', '/dojo/support/']
    ]}
  ];
  var nav = document.createElement('nav');
  nav.className = 'dojo-nav';
  nav.setAttribute('aria-label', 'Main');
  cats.forEach(function (c) {
    var wrap = document.createElement('div');
    wrap.className = 'dojo-nav-item';
    var a = document.createElement('a');
    a.href = base + c.href;
    a.textContent = c.label;
    if (location.pathname.indexOf(base + c.base) === 0) a.className = 'is-active';
    wrap.appendChild(a);
    var panel = document.createElement('div');
    panel.className = 'dojo-nav-panel';
    var inner = document.createElement('div');
    inner.className = 'dojo-nav-panel-inner';
    c.links.forEach(function (l) {
      var la = document.createElement('a');
      la.href = base + l[1];
      la.textContent = l[0];
      inner.appendChild(la);
    });
    panel.appendChild(inner);
    wrap.appendChild(panel);

    nav.appendChild(wrap);
  });
  var cta = document.createElement('a');
  cta.className = 'dojo-nav-cta';
  cta.href = base + '/handbook/genesis-constitution/';
  cta.textContent = 'Read the docs';
  nav.appendChild(cta);
  var items = [].slice.call(nav.querySelectorAll('.dojo-nav-item'));
  var timers = new WeakMap();
  function closeItem(it) {
    clearTimeout(timers.get(it));
    it.classList.remove('is-open');
    var l = it.querySelector('a');
    if (l) l.setAttribute('aria-expanded', 'false');
  }
  function closeAll() { items.forEach(closeItem); }
  function openItem(it) {
    items.forEach(function (o) { if (o !== it) closeItem(o); });
    clearTimeout(timers.get(it));
    it.classList.add('is-open');
    var l = it.querySelector('a');
    if (l) l.setAttribute('aria-expanded', 'true');
  }
  function later(it) {
    clearTimeout(timers.get(it));
    timers.set(it, setTimeout(function () { closeItem(it); }, 160));
  }
  items.forEach(function (it) {
    var link = it.querySelector('a');
    link.setAttribute('aria-haspopup', 'true');
    link.setAttribute('aria-expanded', 'false');
    it.addEventListener('mouseenter', function () { openItem(it); });
    it.addEventListener('mouseleave', function () { later(it); });
    it.addEventListener('focusin', function () { openItem(it); });
    it.addEventListener('focusout', function (e) { if (!it.contains(e.relatedTarget)) later(it); });
    link.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { var f = it.querySelector('.dojo-nav-panel a'); if (f) { e.preventDefault(); openItem(it); f.focus(); } }
    });
    it.querySelector('.dojo-nav-panel-inner').addEventListener('keydown', function (e) {
      var links = [].slice.call(it.querySelectorAll('.dojo-nav-panel a'));
      var i = links.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); (links[i + 1] || links[0]).focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); if (i <= 0) link.focus(); else links[i - 1].focus(); }
      else if (e.key === 'Home') { e.preventDefault(); links[0].focus(); }
      else if (e.key === 'End') { e.preventDefault(); links[links.length - 1].focus(); }
      else if (e.key === 'Escape') { e.preventDefault(); closeItem(it); link.focus(); }
    });
  });
  nav.addEventListener('mouseleave', function () { items.forEach(later); });
  nav.addEventListener('focusout', function (e) { if (!nav.contains(e.relatedTarget)) closeAll(); });
  document.addEventListener('pointerdown', function (e) { if (!nav.contains(e.target)) closeAll(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });
  window.addEventListener('scroll', closeAll, { passive: true });
  window.addEventListener('resize', closeAll);
  closeAll();
  var search = header.querySelector('site-search');
  var host = search ? search.parentElement : null;
  if (host) header.insertBefore(nav, host); else header.appendChild(nav);
});`,
        },
        {
          tag: 'script',
          content: `document.addEventListener('DOMContentLoaded', function () {
  var sc = document.querySelector('.sidebar-content');
  if (!sc || sc.querySelector('.dojo-side-foot')) return;
  var foot = document.createElement('div');
  foot.className = 'dojo-side-foot';
  foot.innerHTML =
    '<div class="dojo-side-social">' +
      '<a href="https://github.com/nacss-dojo-sdu">GitHub</a>' +
      '<a href="https://news.ycombinator.com">Hacker News</a>' +
      '<a href="https://discord.com/">Discord</a>' +
    '</div>' +
    '<a class="dojo-side-cta" href="/dojo-forum/onboarding/02-join-gate/">Start the join gate →</a>';
  if (!sc.querySelector('.sb-bento')) {
    var bt = document.createElement('div');
    bt.className = 'sb-bento';
    var tiles = [
      ['About', '/dojo-forum/dojo/about/', 'Mission, law book'],
      ['Onboarding', '/dojo-forum/onboarding/01-welcome/', 'Three steps in'],
      ['Modules', '/dojo-forum/courses/', 'DOJO-101 to 410'],
      ['Achievements', '/dojo-forum/handbook/achievements/', 'Emblems and tiers'],
      ['Insights', '/dojo-forum/blog/', 'Reports and notes'],
      ['Sessions', '/dojo-forum/sessions/', 'Clinics and talks'],
      ['Roster', '/dojo-forum/roster/', 'SHI leaderboard'],
      ['Handbook', '/dojo-forum/handbook/', 'Constitution, rubric']
    ];
    bt.innerHTML = tiles.map(function (t) {
      return '<a class="sb-tile" href="' + t[1] + '"><b>' + t[0] + '</b><span>' + t[2] + '</span></a>';
    }).join('');
    sc.insertBefore(bt, sc.firstChild);
  }
  sc.appendChild(foot);
});`,
        },
        {
          tag: 'script',
          content: `document.addEventListener('DOMContentLoaded', function () {
  var q = document.getElementById('catq');
  var grid = document.getElementById('catgrid');
  if (!q || !grid) return;
  var count = document.getElementById('catcount');
  var pills = [].slice.call(document.querySelectorAll('.cat-pill'));
  var filter = 'all';
  function apply() {
    var term = (q.value || '').toLowerCase();
    var n = 0;
    for (var i = 0; i < grid.children.length; i++) {
      var c = grid.children[i];
      var show = (filter === 'all' || c.dataset.level === filter) && (!term || c.innerText.toLowerCase().indexOf(term) !== -1);
      c.style.display = show ? '' : 'none';
      if (show) n++;
    }
    if (count) count.textContent = 'Showing ' + n + ' of ' + grid.children.length + ' courses';
  }
  q.addEventListener('input', apply);
  pills.forEach(function (p) {
    p.addEventListener('click', function () {
      pills.forEach(function (x) { x.classList.remove('is-on'); });
      p.classList.add('is-on');
      filter = p.dataset.f;
      apply();
    });
  });
  apply();
});`,
        },
        {
          tag: 'script',
          content: `document.addEventListener('DOMContentLoaded', function () {
  var root = document.querySelector('[data-bh-carousel]');
  if (!root) return;
  var items = [].slice.call(root.querySelectorAll('.carousel-item'));
  var dots = [].slice.call(root.querySelectorAll('.carousel-indicators li'));
  var current = items.findIndex(function (x) { return x.classList.contains('active'); });
  if (current < 0) current = 0;
  function go(i) {
    current = (i + items.length) % items.length;
    items.forEach(function (it, idx) { it.classList.toggle('active', idx === current); });
    dots.forEach(function (d, idx) { d.classList.toggle('active', idx === current); });
  }
  var prev = root.querySelector('.carousel-control-prev');
  var next = root.querySelector('.carousel-control-next');
  if (prev) prev.addEventListener('click', function (e) { e.preventDefault(); go(current - 1); });
  if (next) next.addEventListener('click', function (e) { e.preventDefault(); go(current + 1); });
  dots.forEach(function (d, i) { d.addEventListener('click', function () { go(i); }); });
});`,
        },
      ],
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/nacss-dojo-sdu' },
        { icon: 'discord', label: 'Discord', href: '/dojo-forum/onboarding/02-join-gate/' },
      ],
      sidebar: [
        {
          label: 'Start Here',
          items: [{ autogenerate: { directory: 'onboarding' } }],
        },
        {
          label: 'Roadmap',
          items: [{ autogenerate: { directory: 'roadmap' } }],
        },
        {
          label: 'Training',
          items: [{ autogenerate: { directory: 'courses' } }],
        },
        {
          label: 'Insights',
          items: [{ autogenerate: { directory: 'blog' } }],
        },
        {
          label: 'Sessions',
          items: [{ autogenerate: { directory: 'sessions' } }],
        },
        {
          label: 'Living Handbook',
          items: [{ autogenerate: { directory: 'handbook' } }],
        },
        {
          label: 'Accountability & Roster',
          items: [{ autogenerate: { directory: 'roster' } }],
        },
        {
          label: 'The Dojo',
          items: [{ autogenerate: { directory: 'dojo' } }],
        },
        {
          label: 'Legacy',
          items: [{ autogenerate: { directory: 'legacy' } }],
        },
        {
          label: 'Signal',
          items: [{ autogenerate: { directory: 'signal' } }],
        },
        {
          label: "The Director's Brief",
          items: [{ autogenerate: { directory: 'briefs' } }],
        },
      ],
    }),
  ],
});
