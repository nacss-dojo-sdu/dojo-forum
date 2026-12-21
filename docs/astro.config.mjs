import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://nacss-dojo-sdu.github.io',
  base: '/dojo-forum',
  integrations: [
    starlight({
      title: 'NACSS Dojo — SDU Cyber Command',
      description: 'Cybersecurity Roadmap, Handbook & Proof-of-Work Ledger',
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
