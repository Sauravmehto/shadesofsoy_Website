/**
 * "Make It Yours" — a deliberately small, curated set of choices (Final Design Brief).
 * Edit these lists to match what you actually offer. `hex` is only used for the on-screen preview.
 */
export interface Swatch {
  name: string;
  hex: string;
}

export const waxColours: Swatch[] = [
  { name: "Ivory", hex: "#F3EBD6" },
  { name: "Blush", hex: "#E8B4B8" },
];

/** Flower colours seen in the catalogue's Wooden Bowl Candle photo. */
export const flowerColours: Swatch[] = [
  { name: "Rose Pink", hex: "#E4447E" },
  { name: "Marigold", hex: "#F08A1D" },
  { name: "Yellow", hex: "#F5CB1F" },
  { name: "Ivory", hex: "#F6E9C4" },
];
