/**
 * Image pipeline configuration (npm run images → scripts/process-images.mjs).
 *
 * List every photo the site uses. Each entry produces responsive WebP files
 * (public/images/<name>-<width>.webp), one JPEG fallback and an entry in
 * src/data/images.generated.json (intrinsic size for width/height → no layout shift).
 * Render them with <ResponsiveImage name="…" alt="…" sizes="…" /> (src/core/media).
 *
 * Follow the Master Prompt image policy: authentic company photos first, licensed stock as a
 * documented fallback (docs/ASSET_PROVENANCE.md, docs/IMAGE_REPLACEMENT_LIST.md), never AI photos.
 *
 * Example:
 *   images: {
 *     hero: { file: 'source-assets/original/hero.jpg', widths: [480, 720, 960, 1280, 1600] },
 *     team: { file: 'source-assets/original/team.jpg', widths: [480, 800, 1200], crop: [0, 0, 1600, 1000] },
 *   }
 */
export default {
  outDir: 'public/images',
  manifest: 'src/data/images.generated.json',
  /** WebP quality: authentic low-resolution photos often deserve a higher value (85+). */
  quality: 80,
  images: {
    // Licensed Unsplash stock (docs/ASSET_PROVENANCE.md) – illustrations only, tagged "Kuvituskuva".
    julkisivu: { file: 'source-assets/stock/julkisivu.jpg', widths: [480, 720, 960, 1280] },
    keskus: { file: 'source-assets/stock/keskus.jpg', widths: [480, 720, 960, 1280] },
    mittaus: { file: 'source-assets/stock/mittaus.jpg', widths: [480, 720, 960, 1280] },
    'din-kisko': { file: 'source-assets/stock/din-kisko.jpg', widths: [480, 720, 960, 1280] },
    pihtimittari: { file: 'source-assets/stock/pihtimittari.jpg', widths: [480, 720, 960, 1280] },
    'talvitie-linja': { file: 'source-assets/stock/talvitie-linja.jpg', widths: [400, 600, 800, 1000], crop: [900, 0, 1278, 1597] },
    'mokki-ilta': { file: 'source-assets/stock/mokki-ilta.jpg', widths: [400, 600, 800, 1000], crop: [620, 0, 1440, 1800] },
  },
}
