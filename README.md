# Shades of Soy — website

Candle and gifting brand site built to the Final Website Design Brief. Next.js 15 (App Router) · TypeScript · Tailwind v4 · Framer Motion · React Hook Form + Zod. No backend, database or payment gateway.

**Ordering (hybrid):** retail pieces and Create-Your-Own gift boxes go into a cart and the order is sent on WhatsApp (payment, delivery and gift-box packaging are agreed there). Bulk orders and custom requests are WhatsApp enquiries.

```bash
pnpm install
pnpm dev                              # http://localhost:3000
pnpm run build && pnpm start          # production build
pnpm run lint
node scripts/verify-catalogue.mjs     # checks all 19 products vs. catalogue figures
node scripts/build-images.mjs         # rebuilds photos from _source/media (local only)
```

Requires Node 20.9+ (`.nvmrc` says 22) and pnpm 9.

## Deploy to Netlify

1. Push to GitHub (the repo root = this folder). Netlify redeploys on every push.
2. First time: **Add new site → Import an existing project**. `netlify.toml` sets the build command and Node 22.
3. **Environment variables:** `NEXT_PUBLIC_SITE_URL` = your real domain.

## Adding content (no code changes needed)

| Content | File | Notes |
| --- | --- | --- |
| Hero slides / video | `src/data/hero.ts` | Put files in `public/images/hero` or `public/videos` |
| Customer testimonials | `src/data/testimonials.ts` | Real reviews only, with permission. Empty = "share your story" invite |
| Our Story photos | `src/data/story.ts` | Founder, YouTube learning, notes, development |
| Instagram reels / posts | `src/data/instagram.ts` | Add to `manual`, with a cover image |
| Make It Yours colours | `src/data/customization.ts` | Curated set only |
| Gift box candles and add-ons | `src/data/giftBox.ts` | Product codes only; prices come from `products.ts` |
| Products and prices | `src/data/products.ts` | Single source of truth; `festive: true` = Festive Picks |
| Shop categories | `src/data/categories.ts` | |
| Phone, WhatsApp, currency, Instagram, email, menu | `src/config/site.ts` | |

## Where things live

- Home page sections: `src/components/home/` (order set in `src/app/page.tsx`)
- Cart: `src/lib/cart.tsx`, `src/components/cart/`, `/cart`
- WhatsApp messages: `src/lib/whatsapp.ts` · form validation: `src/lib/schemas.ts`
- Find Your Candle: `/shop/find-your-candle` · Custom Gifting: `/custom-orders` (`#gift-box` builder, `#custom-enquiry` incl. Make It Yours and the "Describe Your Candle" form) · Bulk Orders: `/bulk-gifting`

## Brand

Brand green `#023A1B` (sampled from the official logo background, so the site matches the logo), gold `#C6A04A`, champagne `#F1E2C9`, ivory `#FFFFF0` (tokens in `src/app/globals.css`). Cormorant Garamond for headings, Montserrat for everything else. The logo is used exactly as supplied.

## Cart notes

The cart keeps only product codes, quantities, the customize flag and gift-box grouping (with the optional gift message) in the visitor's browser. Prices always come from `products.ts`, and delivery details are never stored. To add online payment later (e.g. Razorpay), add a server route that recalculates the amount from `products.ts` — never trust a price sent by the browser.

## Before launch — confirm

1. WhatsApp number `918130054077` (assumes +91) and currency ₹ INR.
2. What to quote for delivery charges and which payment methods you accept.
3. Business email (`site.email` is `null`, so none is shown).
4. SOS-009 Instagram link (line-wrapped in the catalogue PDF).
5. Real customization colours.

## Still missing from the catalogue

Photos for SOS-006, 010, 011, 013–019; descriptions for SOS-012, 013, 015–019.
