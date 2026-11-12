import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { AREAS, CATEGORIES, GUIDE_SECTIONS, INTENTS, PRICE_LEVELS, SEASONS } from './lib/taxonomy';

// Places: one Markdown file per listing in src/content/places/.
// The file name is the URL slug: persephone-bakery.md -> /eat/persephone-bakery
const places = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/places' }),
  schema: z.object({
    name: z.string(),
    category: z.enum(CATEGORIES),
    area: z.enum(AREAS),
    seasons: z.array(z.enum(SEASONS)).min(1),
    intents: z.array(z.enum(INTENTS)).default([]),
    summary: z.string().max(200),
    website: z.string().url().optional(),
    address: z.string().optional(),
    phone: z.string().optional(),
    price: z.enum(PRICE_LEVELS).optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    imageCredit: z.string().optional(),
    tips: z.array(z.string()).default([]),
    lat: z.number().optional(),
    lng: z.number().optional(),
    // Tag Responsibly: fragile spots never get an exact pin.
    sensitive: z.boolean().default(false),
    featured: z.boolean().default(false),
    // The trust signal: when someone last confirmed this listing in person.
    lastChecked: z.coerce.date().optional(),
    sponsored: z.boolean().default(false),
  }),
});

// Guides: articles, listicles and stories in src/content/guides/.
const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(220),
    section: z.enum(GUIDE_SECTIONS),
    seasons: z.array(z.enum(SEASONS)).default([]),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    lastChecked: z.coerce.date().optional(),
    author: z.string().default('JH Dreaming'),
    heroImage: z.string().optional(),
    heroAlt: z.string().optional(),
    heroCredit: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    sponsored: z.boolean().default(false),
    // Numbered picks that link to place pages (hub-and-spoke SEO).
    picks: z
      .array(
        z.object({
          title: z.string(),
          place: z.string().optional(), // a slug from src/content/places
          note: z.string(),
        }),
      )
      .default([]),
  }),
});

export const collections = { places, guides };
