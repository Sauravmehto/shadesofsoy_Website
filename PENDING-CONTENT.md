# Shades of Soy — pending content (what the client still needs to send)

Checked against `src/data/products.ts` and `public/images/products/` on 13 Dec 2026 (27 products).

## 1. Photos missing: 3 of 27 products

| Code | Product | Action required |
|---|---|---|
| SOS-013 | Multi Color Shot Glasses | Client to provide (not on the client's own missing list, so please point it out) |
| SOS-019 | Mini Bubble Pack of 4 | Client to provide |
| SOS-024 | Ghost Wax Melts | The "Ghost Melts" photo received shows pumpkins. Please send the right one. |

Low resolution: the four single wooden bowl photos (SOS-001) are only 360x640. Originals are welcome.

## 2. Prices missing

- SOS-026 Rose Bud Candle and SOS-027 Halloween Hamper: shown as "Price coming soon", cannot be bought yet.
- Shown as "Launching Soon": SOS-020 Christmas Boat, SOS-021 Christmas Bowl, SOS-022 Christmas Tree Candle,
  SOS-023 Skull Wax Melts, SOS-024 Ghost Wax Melts, SOS-025 Pichwai Jar Candle.

## 3. Descriptions missing

SOS-012, SOS-013 and SOS-015 to SOS-027 (SOS-014 has only one line). For the Halloween Hamper, also what is included.

## 4. Questions for the client

- Pillar Candle: the notes list it under Custom Gifting / Decorative and also say "remove pillar candle only".
  For now it stays there and in Other Candles.
- iPhone / Mac: a screenshot and the device model showing what looks different.

## 5. Other open items

- Real founder photos for Our Story (4 empty frames).
- Customer reviews (with permission) for the home page.
- Correct Instagram link for SOS-009 (the one in the catalogue looks cut off).
- Business email address, delivery-charge policy and payment methods.

## Notes on the photos

- `node scripts/build-client-photos.mjs` makes the site copies from the client's folders in `public/images`
  (those folders are git-ignored; only `public/images/products` and `hero` are published).
- The green grid jar poster is shown without its bottom strip ("Place your order by sending DM").
