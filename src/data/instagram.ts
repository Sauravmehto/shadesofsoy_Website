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

/**
 * Reels the client chose for the website (WhatsApp, 13 Dec 2026), shown as cards that open the reel on Instagram.
 * `id` is the code in the reel's address: https://www.instagram.com/reel/<id>/
 */
export interface InstagramReel {
  id: string;
  title: string;
  /** Cover picture saved from the reel itself: /public/images/instagram/reel-<id>.jpg */
  cover: string;
}

const reel = (id: string, title: string): InstagramReel => ({ id, title, cover: `/images/instagram/reel-${id}.jpg` });

/** Home page, "From our customers": the reviews reel ("Last one has written customer reviews") and repeat customers. */
export const reviewReels: InstagramReel[] = [
  reel("DarnnEMznCS", "Love in every word: what our customers say"),
  reel("DfplO4CzgSD", "Customers who keep coming back"),
  reel("DKGrAkWTLnj", "Appreciated by every visitor at our stall"),
];

/** Our Story: "the reels that we made for the exhibition we have done so far". */
export const exhibitionReels: InstagramReel[] = [
  reel("DfAGV-Fz4rz", "From our little candle studio to a stall full of love"),
  reel("DfCrTJxzXSG", "Another exhibition this festival season"),
  reel("DKGrAkWTLnj", "Another night of hard work, appreciated"),
];

/** Instagram story highlights (open on Instagram; they cannot be shown inside a website). */
export const highlights = {
  reviews: { label: "Customer Review", url: "https://www.instagram.com/stories/highlights/17932505167896994/" },
  nightMarket: { label: "Night Market 2024", url: "https://www.instagram.com/stories/highlights/17896708769960789/" },
};
