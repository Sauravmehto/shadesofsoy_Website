// Sanity-checks src/data/products.ts against the catalogue figures.
// Run: node scripts/verify-catalogue.mjs
import { existsSync, readFileSync } from "node:fs";

// Normalise Windows (CRLF) line endings so the check works on any checkout.
const src = readFileSync(new URL("../src/data/products.ts", import.meta.url), "utf8").replace(/\r\n/g, "\n");

// code, retail, bulk (null = quote), moq, customizable
const expected = [
  ["SOS-001", 650, 360, 10, true],
  ["SOS-002", 650, 320, 10, true],
  ["SOS-003", 1950, 850, 10, true],
  ["SOS-004", 450, 295, 50, true],
  ["SOS-005", 450, 310, 50, false],
  ["SOS-006", 450, 295, 50, false],
  ["SOS-007", 450, 291, 50, false],
  ["SOS-008", 850, null, 5, true],
  ["SOS-009", 550, 320, 50, false],
  ["SOS-010", 180, 80, 50, false],
  ["SOS-011", 120, 70, 50, false],
  ["SOS-012", 1250, 600, 10, true],
  ["SOS-013", 250, null, 50, true],
  ["SOS-014", 1050, 420, 10, false],
  ["SOS-015", 250, 90, 50, true],
  ["SOS-016", 250, 90, 50, true],
  ["SOS-017", 250, 90, 50, true],
  ["SOS-018", 320, 250, 50, false],
  ["SOS-019", 320, 250, 50, true],
];

let bad = 0;
const fail = (m) => (console.error("FAIL", m), bad++);

const blocks = src.split(/\n  \{\n    code:/).slice(1);
if (blocks.length !== 27) fail(`expected 27 products, found ${blocks.length}`);

for (const [code, retail, bulk, moq, custom] of expected) {
  const b = blocks.find((x) => x.trimStart().startsWith(`"${code}"`));
  if (!b) { fail(`${code} missing`); continue; }
  const num = (re) => Number(b.match(re)?.[1]);
  if (num(/retail: \{ amount: (\d+)/) !== retail) fail(`${code} retail`);
  // Bulk figures are kept as reference data only (not displayed on the site).
  if (bulk === null ? !/bulk: \{ quote: true \}/.test(b) : num(/bulk: \{ amount: (\d+)/) !== bulk) fail(`${code} bulk`);
  if (num(/moq: \{ qty: (\d+)/) !== moq) fail(`${code} moq`);
  if (!new RegExp(`customizable: ${custom}`).test(b)) fail(`${code} customizable`);
}

const slugs = [...src.matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]);
if (new Set(slugs).size !== slugs.length) fail("duplicate slugs");

// Every photo listed in products.ts must exist.
for (const [, img] of src.matchAll(/"(\/images\/products\/[^"]+)"/g))
  if (!existsSync(new URL(`../public${img}`, import.meta.url))) fail(`missing photo ${img}`);

console.log(bad ? `\n${bad} problem(s)` : "OK — all 19 catalogue products match; 27 products in total.");
process.exit(bad ? 1 : 0);
