// Builds the optimised site images from the catalogue's embedded photos.
// Source: _source/media/imageN.jpeg (unzipped from the catalogue .docx -> word/media)
// Run:    node scripts/build-images.mjs
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = (n) => path.join(root, "_source", "media", `image${n}.jpeg`);
// Every output is tagged sRGB (the colour space of the site CSS), so phones and Macs with wide-gamut
// screens show photos and the logo green exactly like the page colours instead of guessing.
const srgb = (input) => sharp(input).withIccProfile("srgb");
// Brand artwork keeps full colour detail (no chroma subsampling) so the green stays clean at the edges.
const BRAND_JPEG = { quality: 90, chromaSubsampling: "4:4:4" };
const out = (...p) => path.join(root, "public", "images", ...p);
mkdirSync(out("products"), { recursive: true });
mkdirSync(out("brand"), { recursive: true });

// 4:5 crops (left, top, width, height) chosen by eye so each product is fully framed.
const products = [
  { code: "sos-001", img: 2, box: [259, 0, 768, 960] }, // wooden bowl candles
  { code: "sos-002", img: 3, box: [135, 0, 1003, 1254] }, // golden urli
  { code: "sos-003", img: 4, box: [0, 190, 720, 900] }, // glass garden bowl
  { code: "sos-004", img: 5, box: [450, 255, 348, 435], scale: 2.6 }, // coffee jar (cut from poster)
  { code: "sos-005", img: 6, box: [153, 292, 296, 370], scale: 3.3 }, // ocean mist jar (cut from poster)
  { code: "sos-007", img: 7, box: [0, 200, 853, 1066] }, // lavender wellness
  { code: "sos-008", img: 8, box: [150, 0, 1003, 1254] }, // surprise jar
  { code: "sos-009", img: 9, box: [0, 80, 1512, 1890] }, // daisy blossom
  { code: "sos-012", img: 10, box: [125, 0, 1005, 1256] }, // heart garden wooden candle
];

for (const p of products) {
  const [left, top, width, height] = p.box;
  let img = srgb(src(p.img)).extract({ left, top, width, height });
  const targetW = p.scale ? Math.round(width * p.scale) : Math.min(width, 1200);
  img = img.resize({ width: targetW, kernel: "lanczos3" }).sharpen({ sigma: 0.6 });
  await img.jpeg({ quality: 84, mozjpeg: true }).toFile(out("products", `${p.code}.jpg`));
  console.log("product", p.code);
}

// Hero banner: full original frames (the banner crops them with object-fit, so nothing is upscaled from a 4:5 crop).
mkdirSync(out("hero"), { recursive: true });
for (const [name, n] of [["bowls", 2], ["urli", 3], ["lavender", 7], ["surprise", 8], ["daisy", 9]]) {
  await srgb(src(n)).resize({ width: 1600, withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toFile(out("hero", `${name}.jpg`));
  console.log("hero", name);
}

// Full infographics from the catalogue, kept as a second gallery image (shown uncropped).
for (const [code, n] of [["sos-004", 5], ["sos-005", 6]]) {
  await srgb(src(n)).jpeg({ quality: 85, mozjpeg: true }).toFile(out("products", `${code}-infographic.jpg`));
  console.log("infographic", code);
}

// Logo: used exactly as supplied (never redrawn).
await srgb(src(1)).resize(512).jpeg(BRAND_JPEG).toFile(out("brand", "logo.jpg"));
await srgb(src(1)).resize(256).png().toFile(path.join(root, "src", "app", "icon.png"));
await srgb(src(1)).resize(180).png().toFile(path.join(root, "src", "app", "apple-icon.png"));
// Same logo artwork without its decorative gold frame (the frame lines sit 25–51px in from each edge
// of the 1254px original), for the first hero slide. The artwork itself is untouched.
await srgb(src(1)).extract({ left: 60, top: 60, width: 1134, height: 1134 }).resize(900).jpeg(BRAND_JPEG).toFile(out("brand", "logo-borderless.jpg"));

// Open Graph card 1200x630: brand-green canvas with the logo centred.
const logo = await sharp(src(1)).resize(560).toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#023A1B" } })
  .composite([{ input: logo, gravity: "center" }])
  .withIccProfile("srgb")
  .jpeg(BRAND_JPEG)
  .toFile(path.join(root, "src", "app", "opengraph-image.jpg"));
console.log("logo + icons + og done");
