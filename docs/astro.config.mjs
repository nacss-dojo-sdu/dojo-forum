import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://nacss-dojo-sdu.github.io',
  base: '/dojo-forum',
  integrations: [
    starlight({
      title: 'NACSS SDU Dojo',
      description: 'The NACSS SDU Dojo — a four-year, compressed cybersecurity standard from pre-security to Vanguard: belts, labs, a public Hacker Index, and proof-of-work reviewed by pull request. Instance #001: Southern Delta University.',
      logo: { src: './src/assets/shugyo-logo.svg', alt: '修行 · Shugyō' },
      customCss: ['./src/styles/custom.css'],
      lastUpdated: true,
      editLink: {
        baseUrl: 'https://github.com/nacss-dojo-sdu/dojo-forum/edit/main/docs/',
      },
      head: [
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
      ],
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/nacss-dojo-sdu' },
        { icon: 'discord', label: 'Discord', href: '#' },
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
