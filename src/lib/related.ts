// Cross-linking helpers: which guides relate to which places, categories
// and areas. Everything is derived from guide picks, so new guides surface
// across the site without hand-wiring.
import type { Guide, Place } from './content';
import { CATEGORY_GROUPS, type Area, type Category, type GuideSection } from './taxonomy';

type PlaceIndex = Map<string, Place>;

export function indexPlaces(places: Place[]): PlaceIndex {
  return new Map(places.map((p) => [p.id, p]));
}

/** Places a guide links to through its picks. */
export function guidePlaces(guide: Guide, index: PlaceIndex): Place[] {
  return guide.data.picks
    .map((pick) => (pick.place ? index.get(pick.place) : undefined))
    .filter((p): p is Place => Boolean(p));
}

/**
 * Guides for a category front: the category's own section first, then any
 * guide whose picks include places in the category, ranked by how many.
 */
export function guidesForCategory(
  category: Category,
  guides: Guide[],
  index: PlaceIndex,
  extraSections: GuideSection[] = [],
): Guide[] {
  const cats = CATEGORY_GROUPS[category];
  const sections = new Set<string>([category, ...extraSections]);
  const own = guides.filter((g) => sections.has(g.data.section));
  const scored = guides
    .filter((g) => !sections.has(g.data.section))
    .map((g) => ({ g, n: guidePlaces(g, index).filter((p) => cats.includes(p.data.category)).length }))
    .filter((x) => x.n >= 2)
    .sort((a, b) => b.n - a.n)
    .map((x) => x.g);
  return [...own, ...scored];
}

/** Guides with at least one pick in an area, most picks first. */
export function guidesForArea(area: Area, guides: Guide[], index: PlaceIndex): Guide[] {
  return guides
    .map((g) => ({ g, n: guidePlaces(g, index).filter((p) => p.data.area === area).length }))
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n)
    .map((x) => x.g);
}

/** "Keep reading": same section first, then guides that share places, categories or areas. */
export function relatedGuides(guide: Guide, guides: Guide[], index: PlaceIndex, limit = 3): Guide[] {
  const mine = guidePlaces(guide, index);
  const ids = new Set(mine.map((p) => p.id));
  const cats = new Set(mine.map((p) => p.data.category));
  const areas = new Set(mine.map((p) => p.data.area));
  return guides
    .filter((g) => g.id !== guide.id)
    .map((g) => {
      const theirs = guidePlaces(g, index);
      let score = g.data.section === guide.data.section ? 3 : 0;
      for (const p of theirs) {
        if (ids.has(p.id)) score += 2;
        else if (cats.has(p.data.category)) score += 0.5;
        if (areas.has(p.data.area)) score += 0.25;
      }
      return { g, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.g);
}
