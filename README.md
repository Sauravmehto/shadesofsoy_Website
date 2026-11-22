# Shades of Soy — website

WhatsApp-first brand and catalogue site. Next.js 15 (App Router) · TypeScript · Tailwind v4 · Framer Motion · Three.js (react-three-fiber) · React Hook Form + Zod. No backend, database or payment gateway.

Three homepage designs: `/` (Home 1), `/home-2`, `/home-3` (Home 2 and 3 are `noindex` so they don't compete with the main page in search).

```bash
pnpm install
pnpm dev                              # http://localhost:3000
pnpm run build && pnpm start          # production build
pnpm run lint
node scripts/verify-catalogue.mjs     # checks all 19 products vs. catalogue figures
node scripts/build-images.mjs         # re-crops product photos/logo from _source/media (local only)
```

Requires Node 20.9+ (`.nvmrc` says 22) and pnpm 9 (`corepack enable` picks it up from `packageManager`).

## Deploy to Netlify

1. Push this folder to GitHub (the repo root = this folder).
2. Netlify → **Add new site → Import an existing project** → pick the repo. Netlify detects Next.js; `netlify.toml` already sets the build command (`pnpm run build`) and Node 22. Leave the publish directory empty / default.
3. **Site configuration → Environment variables**: add `NEXT_PUBLIC_SITE_URL` = your real domain, e.g. `https://www.yourdomain.com` (used for the sitemap, Open Graph and structured data). Without it the build falls back to Netlify's `URL`.
4. Deploy. Then add your custom domain under **Domain management**.

`/custom-orders` is rendered on demand (it reads the `?colour=` pre-fill); Netlify runs that as a serverless function automatically. Everything else is static.

## Where things live

| What | File |
| --- | --- |
| Phone, WhatsApp number, currency, Instagram, email, nav | `src/config/site.ts` |
| All 19 products (single source of truth) | `src/data/products.ts` |
| Categories | `src/data/categories.ts` |
| WhatsApp links & message templates | `src/lib/whatsapp.ts` |
| Form validation (Zod) | `src/lib/schemas.ts` |
| Homepages | `src/app/page.tsx`, `src/app/home-2/`, `src/app/home-3/` |
| 3D candle (lazy-loaded, SVG fallback on phones / reduced motion) | `src/components/three/` |
| Logo path | `LOGO_SRC` in `src/components/layout/Logo.tsx` |

## Before launch — confirm

1. **WhatsApp number** — `whatsappNumber` is `918130054077` (assumes +91 for the catalogue's 8130054077).
2. **Currency** — catalogue prices have no currency; `₹ INR` is assumed.
3. **Email** — `site.email` is `null`, so no email is shown anywhere. Set it and it appears on the contact page.
4. **Site URL** — set `NEXT_PUBLIC_SITE_URL` (see above).
5. **SOS-009 Instagram link** — the URL was line-wrapped in the catalogue PDF; verify it opens.
6. **Custom packaging** — not in the catalogue, so it is intentionally not mentioned.

## Images

Product photos, the logo, favicon and Open Graph card come from the catalogue's embedded images
(`_source/media`, git-ignored — the built results are committed in `public/images`) via `scripts/build-images.mjs`.

- SOS-004 / SOS-005 photos are cropped from catalogue posters (low source resolution); the full posters are kept as the second gallery image.
- No photo exists in the catalogue for SOS-006, 010, 011, 013–019 — they show a "Photo coming soon" card. To add one: drop the file in `public/images/products/` and add its path to `images: []` in `src/data/products.ts`.

## Content still missing from the catalogue

Descriptions for SOS-012, 013, 015–019 (shown as "details coming soon").
