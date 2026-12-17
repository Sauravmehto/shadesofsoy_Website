import { products } from "@/data/products";
import { isBuyable, type Product } from "@/types/product";

/**
 * "Create Your Own Gift Box" configuration. Only product codes are listed here — names, photos and
 * retail prices always come from products.ts. Step 1 ("Choose Your Candle") is organised by the candle
 * categories in data/categories.ts (boxGroups); this file holds the add-ons and limits.
 */

/** Step 2 — small extras from the catalogue that pair well with a candle. */
const ADD_ON_CODES = ["SOS-010", "SOS-011", "SOS-022", "SOS-017", "SOS-018", "SOS-021", "SOS-033"];

export const MAX_CANDLES = 6;
export const MAX_ADD_ONS = 4;

export const boxAddOns: Product[] = ADD_ON_CODES.map((c) => products.find((p) => p.code === c)).filter(
  (p): p is Product => !!p && isBuyable(p),
);

/** The four steps shown to customers. They describe exactly what the builder below does. */
export const giftBoxSteps = [
  { title: "Choose Your Candle", text: "Pick a category, then your favourite candle." },
  { title: "Pick Your Add-ons", text: "Add thoughtful extras." },
  { title: "Create Your Box", text: "Make it truly yours." },
  { title: "Add to Cart", text: "Ready to gift." },
] as const;
