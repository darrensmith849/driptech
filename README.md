# DripTech Irrigation — website

Marketing site for **DripTech**, Zimbabwe's end-to-end irrigation & urban-water
provider (est. 1995). Built by CrossCoders on the data-driven **factory-template**
(Bold / Studio skin), deployed to Cloudflare Pages.

## How it works

The entire site derives from **`src/content.json`** (validated by
`src/lib/content-schema.ts`). Copy, sections, palette (`ocean` — water blue),
fonts and layout are all data. To change content, edit `content.json` — no
component changes needed.

- `brand.templateKey: "bold"` — the brutalist-Swiss studio skin
- `brand.paletteKey: "ocean"` — water-blue with a gold accent

## Imagery

Licensed **Pexels** irrigation/agriculture pool, fetched + optimised to WebP via
`scripts/fetch-pexels.mjs` (key in gitignored `.dev.vars`). Attribution in
`public/assets/CREDITS.txt`. These are a premium placeholder set — swap in
DripTech's own product photography when available.

## Local dev

```
npm install
npm run dev        # → localhost:4321 (or --port)
npm run build      # → dist/
wrangler pages deploy dist/ --project-name=driptech
```

## Source content

Content, testimonials, product range and contact details were taken from
driptech.co.zw. Verify email, exact branch addresses and hours before launch.
