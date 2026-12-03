/*
 * Image optimiser — turns original images into small, responsive WebP files.
 *
 * HOW TO USE
 *   1. Put the original images (PNG / JPG / WebP) inside `assets-source/`, keeping the
 *      folder structure you want on the site, e.g. assets-source/posters/tie-and-dye.png
 *   2. Run:  npm run images
 *   3. Optimised files appear in `public/images/` with the same folders and names:
 *        public/images/posters/tie-and-dye-400.webp   (cards, thumbnails)
 *        public/images/posters/tie-and-dye-800.webp   (large cards, hero)
 *        public/images/posters/tie-and-dye.webp       (1080px, lightbox)
 *   4. Register the image in `src/data/assets.js` (one line) — components pick it up automatically.
 *
 * `assets-source/` is NOT shipped with the website (it is only the raw material).
 * Logos are prepared separately (transparent background) and live directly in public/images/logo/.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SRC = path.resolve('assets-source');
const OUT = path.resolve('public/images');
const WIDTHS = [400, 800, 1080]; // the largest width is saved without a suffix
const QUALITY = 78;

if (!fs.existsSync(SRC)) {
  console.log('No assets-source/ folder found — nothing to optimise.');
  process.exit(0);
}

const files = [];
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(png|jpe?g|webp)$/i.test(entry.name)) files.push(full);
  }
})(SRC);

let total = 0;
for (const file of files) {
  const rel = path.relative(SRC, file).replace(/\.(png|jpe?g|webp)$/i, '');
  const meta = await sharp(file).metadata();
  for (const w of WIDTHS) {
    const largest = w === WIDTHS[WIDTHS.length - 1];
    const out = path.join(OUT, rel + (largest ? '' : `-${w}`) + '.webp');
    fs.mkdirSync(path.dirname(out), {recursive: true});
    await sharp(file)
      .resize({width: Math.min(w, meta.width), withoutEnlargement: true})
      .webp({quality: QUALITY, effort: 5, alphaQuality: 90})
      .toFile(out);
    total += fs.statSync(out).size;
  }
  console.log('✓', rel);
}
console.log(`\n${files.length} images → ${files.length * WIDTHS.length} WebP files, ${(total / 1024 / 1024).toFixed(1)} MB total.`);
