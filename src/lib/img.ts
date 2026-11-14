// Netlify Image CDN helper.
// On Netlify builds, local photos are served through /.netlify/images, which
// resizes them per device and negotiates AVIF/WebP automatically. Everywhere
// else (astro dev, local builds) the original file is used unchanged.
const ON_NETLIFY = process.env.NETLIFY === 'true';
const WIDTHS = [400, 640, 960, 1280, 1440];

const cdn = (src: string, w: number) =>
  `/.netlify/images?url=${encodeURIComponent(src)}&w=${w}&q=72`;

export function responsive(src?: string, maxWidth = 1440) {
  if (!src || !ON_NETLIFY || !src.startsWith('/images/')) {
    return { src, srcset: undefined };
  }
  const widths = WIDTHS.filter((w) => w <= maxWidth);
  return {
    src: cdn(src, widths.at(-1) ?? maxWidth),
    srcset: widths.map((w) => `${cdn(src, w)} ${w}w`).join(', '),
  };
}
