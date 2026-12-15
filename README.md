# Shades of Soy — website

Candle and gifting brand site built to the Final Website Design Brief. Next.js 15 (App Router) · TypeScript · Tailwind v4 · Framer Motion · React Hook Form + Zod. No backend, database or payment gateway.

**Ordering (hybrid):** retail pieces and Create-Your-Own gift boxes (one or more candles plus add-ons) go into a cart and the order is sent on WhatsApp with an order id (`SOS-WA-2026-00001`, `-00002` …). Prices are shown "+ delivery charges"; delivery, payment and gift-box packaging are agreed on WhatsApp. **Bulk prices are not shown anywhere**: bulk orders start only from the Bulk Orders page and are quoted on WhatsApp. Products with no price yet (`retail: null`) or marked `launchingSoon` cannot be bought. See `PENDING-CONTENT.md`.

```bash
pnpm install
pnpm dev                              # http://localhost:3000
pnpm run build && pnpm start          # production build
pnpm run lint
node scripts/verify-catalogue.mjs     # checks the 19 catalogue products and that every photo exists
node scripts/build-images.mjs         # rebuilds photos from _source/media (local only)
```

Requires Node 20.9+ (`.nvmrc` says 22) and pnpm 9.

## Deploy to Netlify

1. Push to GitHub (the repo root = this folder). Netlify redeploys on every push.
2. First time: **Add new site → Import an existing project**. `netlify.toml` sets the build command and Node 22.
3. **Environment variables:** `NEXT_PUBLIC_SITE_URL` = your real domain.

## Order ids

`POST /api/order-id` (`src/app/api/order-id/route.ts`) hands out the next id. The counter is stored in **Netlify Blobs** (built in, no keys), updated with a conditional write so two orders never share a number, and restarts at 00001 each year (India time). It only works on Netlify: locally, or if the counter is unreachable, the order still goes through but with **no order number** (the message and the screen say it will be confirmed on WhatsApp) — a random id is never shown. To reset or inspect the counter: Netlify dashboard → Blobs → store `orders`.

## Colours on every device

The site is light-colour only (`color-scheme: only light`) so phone "dark mode for websites" cannot re-colour the brand green; all photos and the logo are exported as sRGB (`scripts/build-images.mjs`); the browser bar uses #052C15 on iPhone and Android.

## Adding content (no code changes needed)

| Content | File | Notes |
| --- | --- | --- |
| Hero slides (5, in the client order) / video | `src/data/hero.ts` | Put files in `public/images/hero` or `public/videos` |
| Customer testimonials | `src/data/testimonials.ts` | Real reviews only, with permission. Empty = "share your story" invite |
| Our Story photos | `src/data/story.ts` | Founder, YouTube learning, notes, development |
| Instagram reels / posts | `src/data/instagram.ts` | Add to `manual`, with a cover image |
| Make It Yours colours | `src/data/customization.ts` | Curated set only |
| Gift box candles and add-ons | `src/data/giftBox.ts` | Product codes only; prices come from `products.ts` |
| Products and prices | `src/data/products.ts` | Single source of truth; `festive: true` = Festive Picks |
| Shop categories and their placement rules | `src/data/categories.ts` | Jar = amber jars + grid jar; Decorative and Custom Gifting = the same 11 designs (no jars, no diyas); Festive = diya, urli, heart bowl + 3 Christmas (launching soon); Other = Floating Peony, Floating Snowflake, Pillar Candle; Wax Melts incl. Skull and Ghost. Find Your Candle / Build Your Box groups are in `candleGroups` |
| Phone, WhatsApp, currency, Instagram, email, menu, working hours, delivery time | `src/config/site.ts` | |

## Where things live

- Home page sections: `src/components/home/` (order set in `src/app/page.tsx`)
- Cart: `src/lib/cart.tsx`, `src/components/cart/`, `/cart`
- WhatsApp messages: `src/lib/whatsapp.ts` · form validation: `src/lib/schemas.ts`
- Find Your Candle: `/shop/find-your-candle` · Custom Gifting: `/custom-orders` (`#gift-box` builder, `#custom-enquiry` incl. Make It Yours and the "Describe Your Candle" form) · Bulk Orders: `/bulk-gifting`

## Brand

Brand green Deep Emerald `#052C15` (chosen by the client, Dec 2026; the logo images get the same background colour in `scripts/build-images.mjs`), gold `#C6A04A`, champagne `#F1E2C9`, ivory `#FFFFF0` (tokens in `src/app/globals.css`). Cormorant Garamond for headings, Montserrat for everything else. The logo artwork is used exactly as supplied; only its green background is shifted to Deep Emerald.

## Cart notes

The cart keeps only product codes, quantities, the customize flag and gift-box grouping (with the optional gift message) in the visitor's browser. Prices always come from `products.ts`, and delivery details are never stored. To add online payment later (e.g. Razorpay), add a server route that recalculates the amount from `products.ts` — never trust a price sent by the browser.

## Before launch — confirm

1. WhatsApp number `918130054077` (assumes +91) and currency ₹ INR.
2. What to quote for delivery charges and which payment methods you accept.
3. Business email (`site.email` is `null`, so none is shown).
4. SOS-009 Instagram link (line-wrapped in the catalogue PDF).
5. Real customization colours.

## Still missing from the catalogue

See `PENDING-CONTENT.md`.
