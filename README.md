# JH Dreaming

The insider's guide to Jackson Hole, Wyoming: [jhdreaming.com](https://jhdreaming.com).

Astro 5 + Tina CMS + Tailwind 4. Brand tokens, type and components follow the **JH Dreaming Design System** (Basecamp palette; Newsreader + Work Sans; Crimson Pro for the logo only). Change the Design System first, then `src/styles/global.css`. Static output, so it deploys to Netlify, Vercel, Cloudflare Pages or Hostinger (via the same GitHub Actions FTP workflow as the Dunn Creative site).

## Run it

```bash
npm install
npm run dev          # Astro + Tina editor → http://localhost:4321 and http://localhost:4321/admin/index.html
npm run dev:site     # Astro only, no CMS
npm run build        # static site → dist/
npm run build:cms    # Tina admin + site (needs TINA_CLIENT_ID / TINA_TOKEN, see below)
```

Node 20+ recommended.

## How the site is organised

| URL | File | What it is |
| --- | --- | --- |
| `/` | `src/pages/index.astro` | Homepage: scoops, curated guides, directory, in-season picks, #jhdreaming wall, newsletter |
| `/places` | `src/pages/places.astro` | Whole directory with search + type/area/season filters (URL-shareable) |
| `/adventures`, `/eat`, `/stays`, `/apres`, `/sights`, `/wellness`, `/shop` | `src/pages/[category]/index.astro` | One page per place category |
| `/best-of`, `/families`, `/news` | `src/pages/<section>.astro` + `SectionFront.astro` | Editorial section fronts (guide tiles) |
| `/eat/persephone-bakery` | `src/pages/[category]/[slug].astro` | Listing page with JSON-LD, details box, "Featured in", nearby places |
| `/areas/town` | `src/pages/areas/[area].astro` | One page per area |
| `/guides`, `/guides/<slug>` | `src/pages/guides/` | Articles and numbered lists that link to listing pages |
| `/jhlife` | `src/pages/jhlife.astro` | #jhdreaming community wall + photo submission form (`/jhdreaming` redirects here) |
| `/about` | `src/pages/about.astro` | About, list your business, pitch us |

Categories, areas, seasons and nav live in **`src/lib/taxonomy.ts`**. Change them there; the content schema, Tina and every page read from it. `SITE.currentSeason` switches the homepage hero and "Good right now" section.

## Content

- **Places:** `src/content/places/<slug>.md`. File name = URL slug.
- **Guides:** `src/content/guides/<slug>.md`. `picks` makes a numbered list; give a pick a `place` slug and it links to that listing (and the listing shows "Featured in").
- **Photos:** owned photos go in `public/images/photos/` (resized to web size) and are referenced as `/images/photos/name.jpg`, with alt text and a credit (`imageCredit`, `heroCredit`). Originals stay in `Dropbox/Dunn Creative Studio/Clients/JH Dreaming/02_Source/photos-owned`. Until a photo is set, cards show a labelled placeholder.
- Schema for both lives in `src/content.config.ts`; the Tina form fields in `tina/config.ts` mirror it.

### The "checked" stamp

Every place and guide has an optional `lastChecked` date. When it's empty the page says "Not yet checked in person". **All starter content ships unchecked.** The facts were pulled from official pages in October 2026 (sleigh ride season, Granite Hot Springs access, Teton Park Road grooming, tram stats), but websites, addresses, hours and descriptions should be confirmed in person before you set `lastChecked`.

## Social wall (#jhdreaming)

Instagram's API only returns hashtag posts from the last 24 hours and doesn't return usernames, so the wall is curated, not automatic:

1. Find a post you love under #jhdreaming (or via an aggregator like Curator.io / EmbedSocial).
2. Comment asking permission; wait for the "#yesjhdreaming" reply.
3. Save the image to `public/images/wall/` and add an entry to `src/data/wall.json`:

```json
{
  "image": "/images/wall/oxbow-sunrise.jpg",
  "alt": "Sunrise over Oxbow Bend with Mount Moran",
  "creator": "photographer_handle",
  "permalink": "https://www.instagram.com/p/XXXX/",
  "place": "teton-park-road-winter-trail",
  "approved": true
}
```

`place` is optional; with it, the photo also shows on that listing page.

## Tina CMS

Local editing works out of the box with `npm run dev` → `/admin/index.html` (Astro's dev server doesn't map `/admin` to it; live hosts like Netlify and Vercel do). To edit on the live site, create a project at app.tina.io, connect the GitHub repo, and set `TINA_CLIENT_ID`, `TINA_TOKEN` (and `TINA_BRANCH`) as env vars locally and on the host. See `.env.example`.

## Before launch

- [ ] Trademark search / opinion on "JH Dreaming" before final logo
- [ ] Real photos (yours or licensed) for every featured place and guide
- [ ] Check each starter listing in person and set `lastChecked`
- [ ] Newsletter endpoint in `src/components/Subscribe.astro`
- [ ] Photo submission endpoint in `src/pages/jhdreaming.astro`
- [ ] Contact email on `/about`
- [ ] Analytics (Plausible) + Google Search Console
- [ ] Replace the placeholder founder story on `/about`

## Content verification

`deliverables/place-verification.csv` lists every launch place with the sources its facts came from and what still needs confirming in person (websites, addresses). Fill in `lastChecked` in a place file only after you've confirmed it yourself; the site shows "Not yet checked in person" until then.
