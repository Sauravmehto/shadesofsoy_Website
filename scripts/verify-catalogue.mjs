// Sanity-checks src/data/products.ts for internal consistency.
// Run: node scripts/verify-catalogue.mjs
import { existsSync, readFileSync } from "node:fs";

// Normalise Windows (CRLF) line endings so the check works on any checkout.
const src = readFileSync(new URL("../src/data/products.ts", import.meta.url), "utf8").replace(/\r\n/g, "\n");

let bad = 0;
const fail = (m) => (console.error("FAIL", m), bad++);

const codes = [...src.matchAll(/code: "(SOS-\d+)"/g)].map((m) => m[1]);
if (!codes.length) fail("no product codes found");
if (new Set(codes).size !== codes.length) fail("duplicate product codes");

const slugs = [...src.matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]);
if (new Set(slugs).size !== slugs.length) fail("duplicate slugs");

// Retail units should always be one of the allowed unit literals.
const badUnits = [...src.matchAll(/retail: \{ amount: \d+, unit: "([^"]+)"/g)]
  .map((m) => m[1])
  .filter((u) => !["piece", "pack", "box", "jar", "hamper", "set", "bowl"].includes(u));
if (badUnits.length) fail(`unknown retail units: ${[...new Set(badUnits)].join(", ")}`);

// Every photo listed in products.ts must exist.
for (const [, img] of src.matchAll(/"(\/images\/products\/[^"]+)"/g))
  if (!existsSync(new URL(`../public${img}`, import.meta.url))) fail(`missing photo ${img}`);

console.log(bad ? `\n${bad} problem(s)` : `OK — ${codes.length} products; catalogue data is internally consistent.`);
process.exit(bad ? 1 : 0);
