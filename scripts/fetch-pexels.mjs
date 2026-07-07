// Fetch a licensed architecture image pool from Pexels → optimized WebP.
// Usage: node scripts/fetch-pexels.mjs   (reads PEXELS_API_KEY from .dev.vars or env)
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const KEY = (process.env.PEXELS_API_KEY ||
  (await readFile(new URL('../.dev.vars', import.meta.url), 'utf8').catch(() => ''))
    .match(/PEXELS_API_KEY=(.+)/)?.[1] || '').trim();
if (!KEY) { console.error('No PEXELS_API_KEY found'); process.exit(1); }

const OUT = new URL('../public/assets/', import.meta.url);
await mkdir(OUT, { recursive: true });

// query, output file, width, height, orientation, index
// DripTech — irrigation & urban-water imagery (reuses the bold grid's asset slots/proportions)
const JOBS = [
  ['center pivot irrigation field aerial',     'hero-main', 1800, 1120, 'landscape', 0],
  ['plastic water storage tank',               'proj-1',     980, 1240, 'portrait',  0],
  ['industrial water pump machine',            'proj-2',     980, 1240, 'portrait',  0],
  ['drip irrigation vegetable field',          'proj-3',    1240,  940, 'landscape', 0],
  ['agricultural sprinkler irrigation water',  'proj-4',     980, 1240, 'portrait',  0],
  ['aerial green circle irrigation field',     'proj-5',    1240,  940, 'landscape', 0],
  ['stacked pvc pipes construction',           'proj-6',     980, 1240, 'portrait',  0],
  ['african farmer green field agriculture',   'studio',    1240,  940, 'landscape', 0],
  ['lush green agricultural field crops',      'concrete',  1600, 1000, 'landscape', 0],
  ['water filtration system pipes',            'proj-7',     980, 1240, 'portrait',  0],
  ['diesel power generator machine',           'proj-8',    1240,  940, 'landscape', 0],
  ['borehole water well drilling',             'proj-9',     980, 1240, 'portrait',  0],
  ['water splash drops blue clean',            'band',      2000,  900, 'landscape', 0],
];

const credits = [];
for (const [q, name, w, h, orientation, idx] of JOBS) {
  try {
    const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(q)}&per_page=6&orientation=${orientation}`;
    const res = await fetch(url, { headers: { Authorization: KEY } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const photo = data.photos?.[idx] ?? data.photos?.[0];
    if (!photo) { console.warn(`✗ ${name}: no results for "${q}"`); continue; }
    const buf = Buffer.from(await (await fetch(photo.src.original)).arrayBuffer());
    await sharp(buf).resize(w, h, { fit: 'cover', position: 'attention' })
      .webp({ quality: 82 }).toFile(new URL(`${name}.webp`, OUT).pathname);
    credits.push(`${name}.webp — Photo by ${photo.photographer} (${photo.url})`);
    console.log(`✓ ${name}.webp  ← "${q}" [#${idx}] by ${photo.photographer}`);
  } catch (e) {
    console.warn(`✗ ${name}: ${e.message}`);
  }
}
await writeFile(new URL('CREDITS.txt', OUT), 'DRIPTECH — image credits (Pexels License, free to use)\n\n' + credits.join('\n') + '\n');
console.log(`\nWrote ${credits.length} images + CREDITS.txt`);
