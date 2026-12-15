// Builds the optimised site copies of the photos the client sent in December 2026.
// Source: the client's own folders under public/images (git-ignored; originals are only read, never changed).
// Run:    node scripts/build-client-photos.mjs            (all photos)
//         node scripts/build-client-photos.mjs name …     (only the named outputs, e.g. sos-021-wooden-3)
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const images = path.join(root, "public", "images");
const FEST = "For Festive Picks/Festive Picks";
const JAR = "This is only for Jar/Jar candles";
const WAX = "Only for Wax melts/Wax melts";
const OTHER = "other candles";

/**
 * [output name, source, options]
 *  pos:  where the 4:5 crop sits on the longer side, 0 = top/left … 1 = bottom/right (default 0.5), chosen by eye.
 *  pad:  keep the whole photo and add champagne borders instead of cropping.
 *  full: no crop. Posters: the file name must contain "infographic" so the site shows them uncropped.
 *  keep: use only this top fraction of the picture.
 */
const photos = [
  ["sos-028-pink", "wooden bowls pink.jpeg", { pos: 0.58 }],
  ["sos-029-yellow", "wooden bowls yellow.jpeg"],
  ["sos-030-orange", "wooden bowls orange.jpeg"],
  ["sos-031-ivory", "wooden bowls skin.jpeg"],
  // Urli -4 is the same picture as the existing sos-002.jpg, so it is not repeated.
  ["sos-002-lotus-blue", `${FEST}/Urli-7.jpeg`],
  ["sos-002-orange", `${FEST}/Urli-1.jpeg`],
  ["sos-002-heart", `${FEST}/Urli-2.jpeg`],
  ["sos-002-pink", `${FEST}/Urli-3.jpeg`],
  ["sos-002-blue-yellow", `${FEST}/urli-5.jpeg`],
  ["sos-002-coral", `${FEST}/Urli-6.jpeg`, { pos: 0.45 }],
  ["sos-002-butterfly", `${FEST}/Urli-8.jpeg`],
  ["sos-004-jar", `${JAR}/Coffee image 2.jpeg`],
  ["sos-004-jar-infographic", `${JAR}/Coffee image 1.jpeg`, { full: true }],
  ["sos-005-jar", `${JAR}/ocean mist image 2.jpeg`, { pos: 0.4 }],
  ["sos-005-jar-infographic", `${JAR}/OCean Mist imge 1.jpeg`, { full: true }],
  ["sos-006-jar", `${JAR}/Vanilla image 2.jpeg`, { pos: 0.6 }],
  ["sos-006-jar-infographic", `${JAR}/Vanilla image 1.jpeg`, { full: true }],
  ["sos-007-jar-infographic", `${JAR}/Lavender inage 1.jpeg`, { full: true }],
  ["sos-008-label", "surprise jar.jpeg"],
  ["sos-008-design", "surprise jar 2.jpeg"],
  ["sos-010-pack", `${WAX}/big heart wax melts.jpeg`, { pos: 0.45 }],
  ["sos-011-pack", `${WAX}/mini heart wax melts.jpeg`, { pos: 0.45 }],
  ["wax-melts-pouch", `${WAX}/wax melts image 1.jpeg`, { pos: 0.47 }],
  ["sos-012-ivory", `${FEST}/Heart-1.jpeg`, { pos: 0.4 }],
  ["sos-012-violet", `${FEST}/Heart-2.jpeg`],
  ["sos-012-pink", `${FEST}/Heart-3.jpeg`],
  ["sos-012-purple", `${FEST}/Heart-4.jpeg`],
  ["sos-012-blue", `${FEST}/Heart-5.jpeg`],
  ["sos-014-amber", `${JAR}/amber jar image 2.jpeg`, { pos: 0.75 }],
  ["sos-014-green", `${JAR}/Green emerald image 2.jpeg`, { pos: 0.4 }],
  ["sos-014-amber-infographic", `${JAR}/Amber grid jr image 1.jpeg`, { full: true }],
  // The bottom strip says "Place your order by sending DM", which is not how the website takes orders.
  ["sos-014-green-infographic", `${JAR}/Emerald Green Grid Jar -imge 1.jpeg`, { full: true, keep: 0.865 }],
  ["sos-015-peony", `${OTHER}/For peony candle.jpeg`],
  ["sos-016-snowflake", `${OTHER}/For snowflake candles.jpeg`, { pos: 0.27 }],
  ["sos-017-red-white", `${OTHER}/For pillar candle.jpeg`],
  ["sos-017-orange-red", `${OTHER}/For pillar candle 2.jpeg`, { pos: 0.13 }],
  ["sos-018-blue", `${FEST}/Diya Image 1.jpeg`, { pos: 0.43 }],
  ["sos-018-pink", `${FEST}/Diya image 2.jpeg`, { pad: true }],
  ["sos-020-boat-1", `${FEST}/Christmas Boat Image 1.jpeg`],
  ["sos-020-boat-2", `${FEST}/Christmas Boat 4.jpeg`],
  ["sos-020-boat-3", `${FEST}/Christmas Boat 5.jpeg`],
  ["sos-020-boat-4", `${FEST}/Christmas Boat 3.jpeg`],
  ["sos-020-boat-5", `${FEST}/Christmas Boat -2.jpeg`],
  ["sos-021-wooden-1", `${FEST}/Christmas Bowl -2.jpeg`],
  ["sos-021-wooden-2", `${FEST}/Christmas Bowl -1.jpeg`, { pos: 0.75 }],
  ["sos-021-glass-1", `${FEST}/Christmas Glass Bowl-Image 2.jpeg`],
  ["sos-021-glass-2", `${FEST}/Christmas Bowl-Image 1.jpeg`],
  // Client, 15 Dec 2026 (WhatsApp): Christmas Wonderland in both colours, and the Christmas Village Glass Bowl.
  ["sos-021-wooden-3", "christmas wonderland wooden bowls (client).png", { pos: 0.6 }],
  ["sos-021-glass-3", "christmas village glass bowl (client).png", { pos: 0.4 }],
  ["sos-022-trees", `${FEST}/Christmas Tree image 3.jpeg`],
  ["sos-022-ivory", `${FEST}/Christmas Tree image 1.jpeg`, { pos: 0.35 }],
  ["sos-022-green", `${FEST}/Christmas Tree image 2.jpeg`, { pos: 0.4 }],
  ["sos-022-wide", `${FEST}/Christmas Tree image 4.jpeg`],
  // Client, 13 Dec 2026: the front of the packet is the thumbnail, so the crop starts at the top.
  ["sos-023-skull", `${WAX}/Skull Melts.jpeg`, { pos: 0.03 }],
  // Mini Bubble: photo from the client's own Instagram post (sent 13 Dec 2026).
  ["sos-022-mini-bubble", "mini bubble instagram.jpg"],
  ["sos-024-pumpkins", "wax melts only but a lot bigger in size.jpeg", { pos: 0.45 }],
  ["sos-024-bat-skull", "wax melts only but a lot bigger in size 2.jpeg"],
  ["sos-025-red", `${JAR}/REd pichwai image 1.jpeg`],
  ["sos-025-red-open", `${JAR}/REd image 2.jpeg`],
  ["sos-025-yellow", `${JAR}/Yelow Image 1.jpeg`],
  ["sos-025-yellow-open", `${JAR}/Yellow Image 2.jpeg`],
  ["sos-026-rose-bud", `${OTHER}/rose bud candle.jpeg`],
  ["sos-027-hamper", `${FEST}/Halloween Hamper.jpeg`],
];

const RATIO = 4 / 5;
const only = process.argv.slice(2);
for (const [name, file, o = {}] of photos.filter(([n]) => !only.length || only.includes(n))) {
  const input = path.join(images, file);
  const { width: w, height: h } = await sharp(input).metadata();
  let img = sharp(input);
  if (o.full) {
    if (o.keep) img = img.extract({ left: 0, top: 0, width: w, height: Math.round(h * o.keep) });
  } else if (o.pad) {
    const extra = Math.round((w / RATIO - h) / 2);
    img = img.extend({ top: extra, bottom: extra, background: "#f1e2c9" });
  } else {
    const cw = Math.min(w, Math.round(h * RATIO));
    const ch = Math.min(h, Math.round(w / RATIO));
    const pos = o.pos ?? 0.5;
    img = img.extract({ left: Math.round((w - cw) * pos), top: Math.round((h - ch) * pos), width: cw, height: ch });
  }
  await img
    .withIccProfile("srgb")
    .jpeg({ quality: o.full ? 85 : 84, mozjpeg: true })
    .toFile(path.join(images, "products", `${name}.jpg`));
}
console.log("product photos done");
if (only.length) process.exit(0);

// Home slider (Featured Candle Collection): the whole frame; the banner crops it itself.
await sharp(path.join(images, "surprise jar 2.jpeg"))
  .withIccProfile("srgb")
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(path.join(images, "hero", "surprise-jar.jpg"));
console.log("hero photo done");

// Slides 2 and 5: the client's own mockups (13 Dec 2026). Only the picture part is used: the mockup's
// header, logo and words are cut off, because the site draws those itself (with the original logo).
for (const [name, file, left] of [
  ["build-your-box", "slide 2 build your box (client mockup).png", 690],
  ["find-your-candle", "slide 5 find your candle (client mockup).png", 615],
]) {
  const input = path.join(images, file);
  const { width, height } = await sharp(input).metadata();
  await sharp(input)
    .extract({ left, top: 157, width: width - left, height: height - 157 })
    .withIccProfile("srgb")
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(path.join(images, "hero", `${name}.jpg`));
}
console.log("slide 2 and 5 pictures done");
