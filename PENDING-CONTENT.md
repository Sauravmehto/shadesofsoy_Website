# Shades of Soy — pending content (what the client still needs to send or confirm)

Checked against `src/data/products.ts` on 15 Dec 2026 (31 products). Codes SOS-001 to SOS-022 now match
the December 2026 catalogue; SOS-023 to SOS-031 are products that are not in the catalogue.

## 1. Please confirm

- **Categories:** the catalogue lists the Pichwai Jar under "Other" and Mini Bubble under "Decorative".
  On the site, Pichwai is under Jar Candles and Mini Bubble under Other Candles (also shown with the decorative designs).
- **Ghost Wax Melts text:** the catalogue says "Our black & ivory Skull Wax Melts" for the Ghost melts.
  The site says "Our Ghost Wax Melts" instead.
- **Emerald Green Grid Jar text:** the catalogue repeats "amber glass candle"; the site says "emerald green glass candle".
- **Wooden bowl colours (SOS-023 to SOS-026):** they use SOS-001's price (650), fragrance (Orchid) and weight (350–380 gms).
- **Peony and Snowflake:** shown as "₹300 per set" (set of 2). The bulk figure of 90 per piece is kept for reference only.
- **Mini Bubble Instagram post:** it says "set of 6" and an old phone number (8130034123); the catalogue says pack of 4.
- **Deep Emerald #052C15:** applied to the whole site (header, buttons, footer, slide 1) and to the logo's green background.
  The logo artwork itself is unchanged.
- Rose Bud and Halloween Hamper: can they be customized? (Shown as not available.)

## 2. Still missing

- Prices: Christmas Boat (SOS-027), Christmas Bowl (SOS-028), Christmas Tree Candle (SOS-029) — still "Launching Soon".
- Descriptions: Rose Bud (SOS-030) and the three Christmas designs.
- Fragrance and weight: Rose Bud, Halloween Hamper, Christmas designs, Ghost Wax Melts (weight), Big Heart Wax Melts (weight).
- Photo: blue Pichwai Jar (only red and yellow are on the site).
- Slides 2 and 5: the pictures were cut from the client's mockups (1600px wide, with words and a header printed on them).
  A clean picture without text, at least 2400 x 1350 px, will look sharper.
- Written customer reviews as text (the review reel shows them only inside the video).
- Real founder photos for Our Story (4 empty frames).
- Business email address, delivery-charge policy and payment methods.
- Multi Color Shot Glasses: removed for now (client, 13 Dec 2026); to be added later.

## 3. Photo sizes to ask for

- Product photos: portrait 4:5, at least 1600 x 2000 px.
- Slide pictures: landscape 16:9, at least 2400 x 1350 px, with no text on them.
- Send them on WhatsApp as a **Document** (not as a photo) or by Google Drive, so they are not compressed.

## Notes

- `node scripts/build-client-photos.mjs` makes the site copies from the client's files in `public/images`
  (those originals are git-ignored; only `public/images/products` and `hero` are published).
- `node scripts/build-images.mjs` makes the logo, icons and sharing picture (with the Deep Emerald background).
  It also rewrites some old catalogue photos that are no longer used; delete those afterwards.
- The green grid jar poster is shown without its bottom strip ("Place your order by sending DM").
- Instagram reels are shown with Instagram's own player (plain embed, no captions, because old captions carry an
  outdated phone number). Story highlights cannot be shown inside a website; they are linked instead.
