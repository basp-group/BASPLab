import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    area: z.enum(['astronomy', 'medicine', 'methods']),
    stage: z.enum(['ongoing', 'latest', 'earlier']).default('latest'),
    statusLabel: z.string().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    imageCaption: z.string().optional(),
    date: z.coerce.date().optional(),
    publishedLabel: z.string().optional(),
    year: z.number().int().optional(),
    authors: z.string().optional(),
    venue: z.string().optional(),
    order: z.number().default(100),
    paperUrl: z.string().url().optional(),
    codeUrl: z.string().url().optional(),
    sourceUrl: z.string().url().optional(),
  }),
});

const people = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/people' }),
  schema: z.object({
    name: z.string(),
    displayName: z.string().optional(),
    role: z.string(),
    group: z.enum(['faculty', 'member', 'alumni']),
    interests: z.array(z.string()).default([]),
    image: z.string().optional(),
    url: z.string().url().optional(),
    scholarUrl: z.string().url().optional(),
    groupUrl: z.string().url().optional(),
    email: z.string().email().optional(),
    sourceUrl: z.string().url(),
    order: z.number().default(100),
  }),
});

const opportunities = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/opportunities' }),
  schema: z.object({
    title: z.string(),
    kind: z.string(),
    summary: z.string(),
    deadline: z.coerce.date().optional(),
    url: z.string().url(),
    status: z.enum(['open', 'closed']),
    sourceUrl: z.string().url(),
  }),
});

export const collections = { research, people, opportunities };
