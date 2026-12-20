import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://nacss-dojo-sdu.github.io',
  base: '/dojo-forum',
  integrations: [
    starlight({
      title: 'NACSS Dojo — SDU Cyber Command',
      description: 'Cybersecurity Roadmap, Handbook & Proof-of-Work Ledger',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/nacss-dojo-sdu' },
        { icon: 'discord', label: 'Discord', href: '#' },
      ],
      sidebar: [
        { label: 'Start Here', autogenerate: { directory: 'onboarding' } },
        { label: 'Roadmap', autogenerate: { directory: 'roadmap' } },
        { label: 'Living Handbook', autogenerate: { directory: 'handbook' } },
        { label: 'Accountability & Roster', autogenerate: { directory: 'roster' } },
        { label: "The Director's Brief", autogenerate: { directory: 'briefs' } },
      ],
    }),
  ],
});
