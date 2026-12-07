import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const faq = z.array(z.object({ q: z.string(), a: z.string() })).default([]);

/**
 * Service pages. The file name is the URL slug (identical to the old WordPress URLs).
 * Body = long-form Markdown text; frontmatter = structured blocks rendered by the template.
 */
const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: ({ image }) =>
    z.object({
      /** Full URL path, e.g. "/vyrivnyuvannya-zubiv/brekety/" */
      path: z.string(),
      title: z.string(), // <title>
      description: z.string(), // meta description
      h1: z.string(),
      menuTitle: z.string(),
      category: z.enum(['ortho', 'aesthetic', 'surgery', 'therapy']),
      order: z.number(),
      icon: z.string(),
      parent: z.string().optional(),
      eyebrow: z.string(),
      lead: z.string(),
      summary: z.string(), // card text
      priceFrom: z.string().optional(),
      hero: image(),
      heroAlt: z.string(),
      facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      benefits: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
      steps: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
      /** ids from src/data/prices.ts */
      prices: z.array(z.string()).default([]),
      priceNote: z.string().optional(),
      gallery: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      galleryTitle: z.string().optional(),
      faq,
      cases: z.array(z.string()).default([]),
      related: z.array(z.string()).default([]),
      videos: z.array(z.string()).default([]),
    }),
});

const cases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cases' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      title: z.string(),
      summary: z.string(),
      order: z.number(),
      tags: z.array(z.string()),
      services: z.array(z.string()).default([]),
      cover: image(),
      facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      before: z.array(z.string()).default([]),
      done: z.array(z.string()).default([]),
      pairs: z.array(z.object({ before: image(), after: image() })).default([]),
      gallery: z.array(image()).default([]),
      featured: z.boolean().default(false),
    }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      cover: image(),
      coverAlt: z.string(),
      readingTime: z.number(),
      service: z.string().optional(),
    }),
});

export const collections = { services, cases, blog };
