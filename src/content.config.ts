import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const entries = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/entries' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      status: z.enum(['idea', 'wip', 'works', 'abandoned']),
      summary: z.string(),
      tags: z.array(z.string()).default([]),
      tools: z.array(z.string()).default([]),
      cover: image(),
      coverAlt: z.string(),
      coverCaption: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { entries };
