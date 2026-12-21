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
