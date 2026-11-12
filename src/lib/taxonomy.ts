// One source of truth for the site's tags. The content schema, Tina CMS
// and every page read from here, so adding a category means editing one file.

export const SITE = {
  name: 'JH Dreaming',
  tagline: "Jackson Hole's insider guide",
  description:
    'The insider’s guide to Jackson Hole, Wyoming: independent picks for trails, cafés, stays and après, checked every season.',
  url: 'https://jhdreaming.com',
  hashtag: 'jhdreaming',
  // Community page (the #jhdreaming wall).
  communityPath: '/jhlife',
  instagram: 'https://www.instagram.com/explore/tags/jhdreaming/',
  // Drives the homepage hero and which places are surfaced first.
  currentSeason: 'winter' as Season,
  independence:
    'Independent guide. Not affiliated with Jackson Hole Mountain Resort, the Jackson Hole Travel & Tourism Board or the National Park Service.',
};

export const SEASONS = ['winter', 'spring', 'summer', 'fall'] as const;
export type Season = (typeof SEASONS)[number];
export const SEASON_LABELS: Record<Season, string> = {
  winter: 'Winter',
  spring: 'Spring',
  summer: 'Summer',
  fall: 'Fall',
};
export const SEASON_KICKERS: Record<Season, string> = {
  winter: 'Winter in the Hole',
  spring: 'Spring: quiet trails, waking wildlife',
  summer: 'Summer in the Tetons',
  fall: 'Fall: golden aspens, elk bugling',
};
// Season chips use the Design System tints with ink text.
export const SEASON_CHIP: Record<Season, string> = {
  winter: 'bg-sky-tint',
  spring: 'bg-sage-tint',
  summer: 'bg-golden-tint',
  fall: 'bg-golden-tint',
};

// Place categories double as URL segments: /eat/persephone-bakery
export const CATEGORIES = ['adventures', 'sights', 'eat', 'apres', 'stays', 'wellness', 'shop', 'entertainment', 'weddings'] as const;
export type Category = (typeof CATEGORIES)[number];
export const CATEGORY_LABELS: Record<Category, string> = {
  adventures: 'Adventures',
  sights: 'Sights & culture',
  eat: 'Eat & drink',
  apres: 'Après & nightlife',
  stays: 'Stays',
  wellness: 'Wellness',
  shop: 'Shops & galleries',
  entertainment: 'Entertainment',
  weddings: 'Weddings',
};
// Après lives inside Eat & drink on the site: its places list on /eat and
// its place pages breadcrumb to Eat & drink. The /apres URLs stay valid.
export const CATEGORY_GROUPS: Record<Category, readonly Category[]> = {
  adventures: ['adventures'],
  sights: ['sights'],
  eat: ['eat', 'apres'],
  apres: ['apres'],
  stays: ['stays'],
  wellness: ['wellness'],
  shop: ['shop'],
  entertainment: ['entertainment'],
  weddings: ['weddings'],
};
/** The section front a place's category belongs to (après → eat). */
export function categoryHome(c: Category): Category {
  return c === 'apres' ? 'eat' : c;
}
/** Categories shown in directory lists (footer, homepage chips). */
export const DIRECTORY_CATEGORIES = CATEGORIES.filter((c) => c !== 'apres');

export const CATEGORY_INTROS: Record<Category, string> = {
  adventures: 'Ski hills, trails, rivers and the wild places between them.',
  sights: 'Museums, landmarks and the stories behind the valley.',
  eat: 'Where we actually eat and drink, from first-chair burritos to the long dinner, plus the bars, breweries and après spots.',
  apres: 'Where the day ends: bars, breweries and live music.',
  stays: 'Hotels, lodges and ranches we would book ourselves.',
  wellness: 'Spas, yoga, hot springs, bodywork and quiet places to slow down.',
  shop: 'Hat makers, bookshops and galleries worth the detour.',
  entertainment: 'Western theater, live music, rodeo, concerts and the festivals worth planning around.',
  weddings: 'Ceremony sites, ranches and barns for getting married in Jackson Hole. Lodges and resorts that host weddings are under Stays.',
};

export const AREAS = ['town', 'teton-village', 'wilson', 'gtnp', 'yellowstone', 'teton-valley', 'hoback', 'star-valley', 'pinedale', 'gros-ventre'] as const;
export type Area = (typeof AREAS)[number];
export const AREA_LABELS: Record<Area, string> = {
  town: 'Town of Jackson',
  'teton-village': 'Teton Village',
  wilson: 'Wilson',
  gtnp: 'Grand Teton',
  yellowstone: 'Yellowstone',
  'teton-valley': 'Teton Valley',
  hoback: 'Hoback',
  'star-valley': 'Star Valley',
  pinedale: 'Pinedale & Upper Green',
  'gros-ventre': 'Kelly & Gros Ventre',
};

// Intents cut across categories: /places?intent=with-kids
export const INTENTS = ['with-kids', 'date-night', 'rainy-day', 'on-a-budget', 'quiet', 'big-views', 'groups', 'first-timers'] as const;
export type Intent = (typeof INTENTS)[number];
export const INTENT_LABELS: Record<Intent, string> = {
  'with-kids': 'With kids',
  'date-night': 'Date night',
  'rainy-day': 'Rainy day',
  'on-a-budget': 'On a budget',
  quiet: 'Quiet',
  'big-views': 'Big views',
  groups: 'Groups',
  'first-timers': 'First-timers',
};

// Editorial sections for guides and stories.
export const GUIDE_SECTIONS = [
  'best-of',
  'adventures',
  'eat',
  'apres',
  'stays',
  'families',
  'weddings',
  'wellness',
  'entertainment',
  'news',
  'stories',
] as const;
export type GuideSection = (typeof GUIDE_SECTIONS)[number];
export const GUIDE_SECTION_LABELS: Record<GuideSection, string> = {
  'best-of': 'Best of',
  adventures: 'Adventures',
  eat: 'Eat & drink',
  apres: 'Après',
  stays: 'Stays',
  families: 'Families',
  weddings: 'Weddings',
  wellness: 'Wellness',
  entertainment: 'Entertainment',
  news: 'Valley news',
  stories: 'Stories',
};

// Editorial-only section fronts (no place category behind them).
export const EDITORIAL_FRONTS = {
  'best-of': { title: 'Best of Jackson Hole', intro: 'Numbered lists of the places we’d send a friend, checked in person.' },
  families: { title: 'Jackson Hole with kids', intro: 'Rainy days, first ski days and easy adventures that work for the whole crew.' },
  news: { title: 'Valley news', intro: 'Openings, closings, conditions and what’s open this season.' },
} as const;

export const PRICE_LEVELS = ['$', '$$', '$$$', '$$$$'] as const;

// Main nav. Après was folded into Eat & drink on Nov 6, 2026.
export const NAV = [
  { href: '/adventures', label: 'Adventures' },
  { href: '/best-of', label: 'Best of' },
  { href: '/stays', label: 'Stays' },
  { href: '/eat', label: 'Eat & drink' },
  { href: '/wellness', label: 'Wellness' },
  { href: '/entertainment', label: 'Entertainment' },
  { href: '/sights', label: 'Sights & culture' },
  // Families hidden from the header for now (Nov 6, 2026); /families still works.
  // Valley news hidden from the header until it has stories (Nov 6, 2026).
];

export function formatDate(d: Date) {
  return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}
