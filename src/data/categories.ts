import type { CategoryId, Product } from "@/types/product";

/** Label of a product's own category (used on cards, breadcrumbs and product pages). */
const labels: Record<CategoryId, string> = {
  jar: "Jar Candles",
  decorative: "Decorative Candles",
  custom: "Custom Gifting Candles",
  "wax-melt": "Wax Melts",
  diya: "Festive Picks",
  other: "Other Candles",
};

export const categoryLabel = (id: CategoryId) => labels[id];

/** Wax melts are home fragrance, not candles. */
export const isCandle = (p: Product) => p.category !== "wax-melt";
/** Amber jar candles (SOS-004 to SOS-007). */
export const isAmberJar = (p: Product) => p.category === "jar";

export interface ShopCategory {
  id: "jar" | "decorative" | "custom" | "festive" | "other" | "finder" | "wax-melt";
  label: string;
  blurb: string;
  href: string;
  /** Which line icon to use when there is no photo. */
  icon: CategoryId;
  /** Real catalogue photo representing the category. Omit => "Photo coming soon". */
  image?: string;
  /** Products shown when filtering the shop. Omit => the tile is only a link (Find Your Candle) or launching soon. */
  match?: (p: Product) => boolean;
  /** Shown as "Launching Soon" (no products yet). */
  soon?: boolean;
}

/**
 * "Shop by Category" — the categories, their order and their placement rules come from the client's
 * change notes of 1 December 2026.
 */
export const shopCategories: ShopCategory[] = [
  {
    id: "jar",
    label: "Jar Candles",
    blurb: "Hand-poured soy wax in amber jars.",
    href: "/shop?category=jar",
    icon: "jar",
    image: "/images/products/sos-007.jpg",
    match: isAmberJar,
  },
  {
    id: "decorative",
    label: "Decorative Candles",
    blurb: "Floral, sculpted and bowl candles.",
    href: "/shop?category=decorative",
    icon: "decorative",
    image: "/images/products/sos-009.jpg",
    match: (p) => isCandle(p) && !isAmberJar(p),
  },
  {
    id: "custom",
    label: "Custom Gifting Candles",
    blurb: "Every candle, made around your occasion.",
    href: "/shop?category=custom",
    icon: "custom",
    image: "/images/products/sos-012.jpg",
    match: isCandle,
  },
  {
    id: "festive",
    label: "Festive Picks",
    blurb: "Diyas, metal urli and wooden-bowl candles.",
    href: "/shop?category=festive",
    icon: "diya",
    image: "/images/products/sos-002.jpg",
    match: (p) => !!p.festive,
  },
  {
    id: "other",
    label: "Other Candles",
    blurb: "New designs on the way.",
    href: "/shop?category=other",
    icon: "other",
    soon: true,
  },
  {
    id: "finder",
    label: "Find Your Candle",
    blurb: "Two quick questions, three picks.",
    href: "/shop/find-your-candle",
    icon: "decorative",
    image: "/images/products/sos-008.jpg",
  },
  {
    id: "wax-melt",
    label: "Wax Melts",
    blurb: "Heart-shaped home fragrance.",
    href: "/shop?category=wax-melt",
    icon: "wax-melt",
    match: (p) => p.category === "wax-melt",
  },
];
