/*
 * Content guard (runs at the end of `npm run build`).
 * Fails the build if the built site contains anything the brief prohibits (Acceptance test 8 and section 10),
 * or if a raw PNG / oversized image would be shipped (Acceptance test 9).
 */
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const banned = [
  [/by\s*bhavani/i, '“By Bhavani” (different business, Bangalore)'],
  [/@?bybhavani/i, '@bybhavani'],
  [/bhavani_fashion_designs/i, 'separate Boduppal boutique handle'],
  [/8106741149|81067\s?41149/, 'boutique phone 8106741149'],
  [/7671965684|76719\s?65684/, 'unconfirmed phone 7671965684'],
  [/lorem/i, 'lorem ipsum'],
  [/\bcooking\b/i, 'Cooking course'],
  [/\bentertainment\b/i, 'Entertainment course'],
  [/aggregateRating|reviewRating/, 'rating structured data'],
  [/₹|\bRs\.?\s?\d|\bINR\b/, 'a price'],
  [/\[to confirm|coming soon|staging (preview|only|review)|pending verification/i, 'a pending / staging / coming-soon label'],
  [/3\s?dec(ember)?\s?2026|dec(ember)?\s?3\b/i, 'the old Boduppal opening date'],
  [/fee\s*\/\s*duration/i, 'a course fee / duration field']
];

const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, {withFileTypes: true})) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full); else files.push(full);
  }
})(dist);

const problems = [];
for (const file of files) {
  const rel = path.relative(dist, file);
  const size = fs.statSync(file).size;
  if (/\.png$/i.test(file) && !/(favicon|icon|apple-touch)/.test(rel)) problems.push(`${rel}: raw PNG image shipped`);
  if (/\.(webp|jpe?g|png)$/i.test(file) && size > 400 * 1024) problems.push(`${rel}: image larger than 400 KB`);
  if (/\.(html|js|css|txt|xml|json|webmanifest)$/.test(file)) {
    const text = fs.readFileSync(file, 'utf8');
    for (const [re, label] of banned) if (re.test(text)) problems.push(`${rel}: contains ${label}`);
  }
}

if (problems.length) {
  console.error('\n✗ Content check failed:\n  ' + problems.join('\n  '));
  process.exit(1);
}
console.log(`✓ Content check passed (${files.length} files): no prohibited names, numbers, prices, dummy text or raw PNGs.`);
