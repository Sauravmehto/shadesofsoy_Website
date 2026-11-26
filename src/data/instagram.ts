import { products } from "@/data/products";

/**
 * The brand's own Instagram content only. Add reels / posts at the top of `manual`, e.g.:
 *   { type: "reel", url: "https://www.instagram.com/reel/XXXX/", image: "/images/instagram/reel-1.jpg", alt: "…" }
 * (`image` is a cover picture you save from your own reel.)
 */
export interface InstagramItem {
  type: "post" | "reel";
  url: string;
  image: string;
  alt: string;
}

const manual: InstagramItem[] = [];

/** Post links printed in the catalogue, paired with the catalogue photo of that product. */
const fromCatalogue: InstagramItem[] = products
  .filter((p) => p.instagramUrl && p.images[0])
  .map((p) => ({ type: "post", url: p.instagramUrl!, image: p.images[0], alt: p.name }));

export const instagramItems: InstagramItem[] = [...manual, ...fromCatalogue].slice(0, 6);
