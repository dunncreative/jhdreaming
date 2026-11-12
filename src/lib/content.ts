import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE, type Season } from './taxonomy';

export type Place = CollectionEntry<'places'>;
export type Guide = CollectionEntry<'guides'>;

/** All places, featured first, then in-season, then A–Z. */
export async function getPlaces(season: Season = SITE.currentSeason) {
  const all = await getCollection('places');
  return all.sort((a, b) => {
    if (a.data.featured !== b.data.featured) return a.data.featured ? -1 : 1;
    const ain = a.data.seasons.includes(season), bin = b.data.seasons.includes(season);
    if (ain !== bin) return ain ? -1 : 1;
    return a.data.name.localeCompare(b.data.name);
  });
}

/** Published guides, newest first. Drafts show in `astro dev` only. */
export async function getGuides() {
  const all = await getCollection('guides', (g) => import.meta.env.DEV || !g.data.draft);
  return all.sort(
    (a, b) =>
      (b.data.updatedDate ?? b.data.publishDate).valueOf() - (a.data.updatedDate ?? a.data.publishDate).valueOf(),
  );
}

export function placeUrl(p: Place) {
  return `/${p.data.category}/${p.id}`;
}

export function guideUrl(g: Guide) {
  return `/guides/${g.id}`;
}
