# Shades of Soy — pending content (what the client still needs to send or confirm)

Checked against `src/data/products.ts` on 15 Dec 2026 (32 products). Codes SOS-001 to SOS-022 match
the December 2026 catalogue; SOS-023 to SOS-032 are products that are not in the catalogue.

Answered by the client on 15 Dec 2026 (done on the site): Pichwai is a jar; yellow = Amber, green = Emerald
Green; Mini Bubble is a set of 4 (the old Instagram post is used only for the picture, not linked); Rose Bud can
be customized, the Halloween Hamper cannot; all wooden bowls are Orchid; delivery charges depend on the full
address and are shared once the order is ready; payment is UPI only (Paytm, Google Pay), no cash on delivery;
Christmas descriptions added (Christmas Village, Christmas Wonderland, Christmas Village Glass Bowl, Christmas
Tree Candles).

## 1. Decided on our side (15 Dec 2026) — please check with the client

- **Christmas Village (SOS-027):** the "Christmas Village" description is on the design first sent as the
  "Christmas Boat" (wooden tray with a house and tree).
- **Christmas designs (SOS-027, 028, 029, 032):** no prices yet, so they show "Price on request" with an
  "Ask on WhatsApp" button (instead of "Launching Soon"), so Christmas orders can come in now.
  No prices, fragrances or weights were made up.
- **Ghost Wax Melts (SOS-016):** sold without a pouch, so the site now says "₹250 per set" and "5 pcs per set"
  (the catalogue's figures, only the word "pack" changed to "set").
- **Rose Bud (SOS-030):** a short description was written from the photo (no fragrance, size or weight claims).
  Replace it if the client sends her own text.
- **Wooden bowl colours (SOS-023 to SOS-026):** kept at SOS-001's price (650) and weight (350–380 gms).
- **Peony and Snowflake:** shown as "₹300 per set" (set of 2). The bulk figure of 90 per piece is kept for reference only.
- **Deep Emerald #052C15:** applied to the whole site and to the logo's green background. The logo artwork is unchanged.

## 2. Still missing

- Prices, fragrance and weight: the four Christmas designs (SOS-027, 028, 029, 032).
- Fragrance and weight: Rose Bud, Halloween Hamper, Ghost Wax Melts (weight), Big Heart Wax Melts (weight).
- Photo: blue Pichwai Jar (only red and yellow are on the site).
- Slides 2 and 5: the pictures were cut from the client's mockups (1600px wide, with words and a header printed on them).
  A clean picture without text, at least 2400 x 1350 px, will look sharper.
- Written customer reviews as text (the review reel shows them only inside the video).
- Real founder photos for Our Story (4 empty frames).
- Business email address.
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
