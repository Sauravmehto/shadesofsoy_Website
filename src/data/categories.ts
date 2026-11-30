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

export interface ShopCategory {
  id: "jar" | "decorative" | "custom" | "wax-melt" | "festive" | "other" | "bulk";
  label: string;
  blurb: string;
  href: string;
  /** Which line icon to use when there is no photo. */
  icon: CategoryId;
  /** Real catalogue photo representing the category. Omit => "Photo coming soon". */
  image?: string;
  /** Products shown when filtering the shop. Omit => the tile is only a link (Bulk Orders). */
  match?: (p: Product) => boolean;
}

/** "Shop by Category" — the seven categories and their order come from the Final Design Brief. */
export const shopCategories: ShopCategory[] = [
  {
    id: "jar",
    label: "Jar Candles",
    blurb: "Hand-poured soy wax in glass jars.",
    href: "/shop?category=jar",
    icon: "jar",
    image: "/images/products/sos-007.jpg",
    match: (p) => p.category === "jar",
  },
  {
    id: "decorative",
    label: "Decorative Candles",
    blurb: "Floral and sculpted pieces.",
    href: "/shop?category=decorative",
    icon: "decorative",
    image: "/images/products/sos-009.jpg",
    match: (p) => p.category === "decorative",
  },
  {
    id: "custom",
    label: "Custom Gifting Candles",
    blurb: "Designed around your occasion.",
    href: "/shop?category=custom",
    icon: "custom",
    image: "/images/products/sos-012.jpg",
    match: (p) => p.category === "custom",
  },
  {
    id: "wax-melt",
    label: "Wax Melts",
    blurb: "Heart-shaped home fragrance.",
    href: "/shop?category=wax-melt",
    icon: "wax-melt",
    match: (p) => p.category === "wax-melt",
  },
  {
    id: "festive",
    label: "Festive Picks",
    blurb: "Diyas and bowls for festive décor.",
    href: "/shop?category=festive",
    icon: "diya",
    image: "/images/products/sos-002.jpg",
    match: (p) => !!p.festive,
  },
  {
    id: "other",
    label: "Other Candles",
    blurb: "Floating and pillar candles.",
    href: "/shop?category=other",
    icon: "other",
    match: (p) => p.category === "other",
  },
  {
    id: "bulk",
    label: "Bulk Orders",
    blurb: "For festivals, events and teams.",
    href: "/bulk-gifting",
    icon: "other",
    image: "/images/products/sos-001.jpg",
  },
];
