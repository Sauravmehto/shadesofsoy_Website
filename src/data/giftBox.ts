import { products } from "@/data/products";
import type { Product } from "@/types/product";

/**
 * "Create Your Own Gift Box" configuration. Only product codes are listed here — names, photos and
 * retail prices always come from products.ts. Edit the lists to change what can go in a box.
 */

/** Step 1 — candles that can be the centrepiece: photographed jar, decorative and custom designs. */
export const boxCandles: Product[] = products.filter(
  (p) => ["jar", "decorative", "custom"].includes(p.category) && p.images.length > 0,
);

/** Step 2 — small extras from the catalogue that pair well with a candle. */
const ADD_ON_CODES = ["SOS-010", "SOS-011", "SOS-019", "SOS-015", "SOS-016", "SOS-018"];
export const boxAddOns: Product[] = ADD_ON_CODES.map((c) => products.find((p) => p.code === c)).filter(
  (p): p is Product => !!p,
);

export const MAX_ADD_ONS = 4;

/** The four steps shown to customers. They describe exactly what the builder below does. */
export const giftBoxSteps = [
  { title: "Choose Your Candle", text: "Find your favourite candle." },
  { title: "Pick Your Add-ons", text: "Add thoughtful extras." },
  { title: "Create Your Box", text: "Make it truly yours." },
  { title: "Add to Cart", text: "Ready to gift." },
] as const;
