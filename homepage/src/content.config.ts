import { docsLoader } from '@astrojs/starlight/loaders';
import { defineCollection, z } from 'astro:content';

const docs = defineCollection({
  loader: docsLoader(),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    draft: z.boolean().optional(),
    template: z.string().optional(),
    tableOfContents: z.any().optional(),
    lastUpdated: z.any().optional(),
    editUrl: z.any().optional(),
    head: z.any().optional().default([]),
  }),
});

export const collections = { docs };
