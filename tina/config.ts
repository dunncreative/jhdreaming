import { defineConfig } from 'tinacms';
import {
  AREAS,
  AREA_LABELS,
  CATEGORIES,
  CATEGORY_LABELS,
  GUIDE_SECTIONS,
  GUIDE_SECTION_LABELS,
  INTENTS,
  INTENT_LABELS,
  PRICE_LEVELS,
  SEASONS,
  SEASON_LABELS,
} from '../src/lib/taxonomy';

// Tina edits the same Markdown files Astro reads. Fields here mirror
// src/content.config.ts — keep the two in step when you add a field.

const opts = <T extends string>(values: readonly T[], labels: Record<T, string>) =>
  values.map((value) => ({ value, label: labels[value] }));

export default defineConfig({
  branch: process.env.TINA_BRANCH || process.env.GITHUB_BRANCH || 'main',
  clientId: process.env.TINA_CLIENT_ID || null,
  token: process.env.TINA_TOKEN || null,
  build: { outputFolder: 'admin', publicFolder: 'public' },
  media: { tina: { mediaRoot: 'images', publicFolder: 'public' } },
  schema: {
    collections: [
      {
        name: 'place',
        label: 'Places',
        path: 'src/content/places',
        format: 'md',
        ui: {
          filename: { slugify: (v) => (v?.name || 'new-place').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') },
        },
        fields: [
          { type: 'string', name: 'name', label: 'Name', isTitle: true, required: true },
          { type: 'string', name: 'category', label: 'Category', required: true, options: opts(CATEGORIES, CATEGORY_LABELS) },
          { type: 'string', name: 'area', label: 'Area', required: true, options: opts(AREAS, AREA_LABELS) },
          { type: 'string', name: 'seasons', label: 'Best seasons', list: true, required: true, options: opts(SEASONS, SEASON_LABELS) },
          { type: 'string', name: 'intents', label: 'Good for', list: true, options: opts(INTENTS, INTENT_LABELS) },
          { type: 'string', name: 'summary', label: 'One-line summary (max 200 characters)', required: true, ui: { component: 'textarea' } },
          { type: 'datetime', name: 'lastChecked', label: 'Last checked in person' },
          { type: 'string', name: 'website', label: 'Website' },
          { type: 'string', name: 'address', label: 'Address' },
          { type: 'string', name: 'phone', label: 'Phone' },
          { type: 'string', name: 'price', label: 'Price', options: [...PRICE_LEVELS] },
          { type: 'image', name: 'image', label: 'Photo' },
          { type: 'string', name: 'imageAlt', label: 'Photo description (alt text)' },
          { type: 'string', name: 'imageCredit', label: 'Photo credit' },
          { type: 'string', name: 'tips', label: 'Insider tips', list: true },
          { type: 'number', name: 'lat', label: 'Latitude' },
          { type: 'number', name: 'lng', label: 'Longitude' },
          { type: 'boolean', name: 'sensitive', label: 'Fragile spot (hide exact location)' },
          { type: 'boolean', name: 'featured', label: 'Featured' },
          { type: 'boolean', name: 'sponsored', label: 'Sponsored (shows a label)' },
          { type: 'rich-text', name: 'body', label: 'Write-up', isBody: true },
        ],
      },
      {
        name: 'guide',
        label: 'Guides & stories',
        path: 'src/content/guides',
        format: 'md',
        fields: [
          { type: 'string', name: 'title', label: 'Title', isTitle: true, required: true },
          { type: 'string', name: 'description', label: 'Description (max 220 characters)', required: true, ui: { component: 'textarea' } },
          { type: 'string', name: 'section', label: 'Section', required: true, options: opts(GUIDE_SECTIONS, GUIDE_SECTION_LABELS) },
          { type: 'string', name: 'seasons', label: 'Seasons', list: true, options: opts(SEASONS, SEASON_LABELS) },
          { type: 'datetime', name: 'publishDate', label: 'Published', required: true },
          { type: 'datetime', name: 'updatedDate', label: 'Updated' },
          { type: 'datetime', name: 'lastChecked', label: 'Facts last checked' },
          { type: 'string', name: 'author', label: 'Author' },
          { type: 'image', name: 'heroImage', label: 'Hero photo' },
          { type: 'string', name: 'heroAlt', label: 'Hero photo description (alt text)' },
          { type: 'string', name: 'heroCredit', label: 'Hero photo credit' },
          { type: 'boolean', name: 'featured', label: 'Lead story on the homepage' },
          { type: 'boolean', name: 'draft', label: 'Draft (hidden on the live site)' },
          { type: 'boolean', name: 'sponsored', label: 'Sponsored (shows a label)' },
          {
            type: 'object',
            name: 'picks',
            label: 'Numbered picks',
            list: true,
            ui: { itemProps: (item) => ({ label: item?.title }) },
            fields: [
              { type: 'string', name: 'title', label: 'Pick title', required: true },
              { type: 'string', name: 'place', label: 'Place slug (file name without .md), optional' },
              { type: 'string', name: 'note', label: 'Why it made the list', required: true, ui: { component: 'textarea' } },
            ],
          },
          { type: 'rich-text', name: 'body', label: 'Intro', isBody: true },
        ],
      },
    ],
  },
});
