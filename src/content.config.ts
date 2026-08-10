import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Blog posts live in `src/content/blog/<lang>/<slug>.md`, so an entry id looks
 * like `en/dinacharya-daily-routine`. The language is derived from that prefix
 * rather than duplicated in frontmatter — see `src/lib/blog.ts`.
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string(),
    tags: z.array(z.string()).default([]),
    /** Hides the post from listings without deleting it. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
