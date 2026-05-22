import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const papers = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/papers' }),
  schema: z.object({
    title: z.string(),
    year: z.number(),
    authors: z.array(z.string()),
    venue: z.string(),
    url: z.string().url().optional(),
    pdf: z.string().url().optional(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    inPress: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    mode: z.enum(['product', 'creative']),
    role: z.string().optional(),
    year: z.number().optional(),
    dates: z.string().optional(),
    description: z.string(),
    url: z.string().url().optional(),
    placeholder: z.boolean().default(false),
  }),
});

const talks = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/talks' }),
  schema: z.object({
    title: z.string(),
    year: z.number(),
    venue: z.string(),
    type: z.enum(['talk', 'interview', 'press', 'podcast']),
    url: z.string().url(),
    embed: z.string().optional(),
  }),
});

export const collections = { papers, projects, talks };
