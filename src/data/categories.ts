import type { CategoryId, Product } from "@/types/product";
import { getProductByCode } from "@/data/products";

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

/**
 * Product lists below are by catalogue code, so the same product records are reused everywhere
 * (no duplicates). Source: client change notes, December 2026.
 */

/** Custom Gifting Candles and Decorative Candles show the same 11 designs — no amber jars, grid jar or diyas. */
const DECORATIVE_CODES = [
  "SOS-008", // Surprise Jar
  "SOS-001", // Wooden Bowl
  "SOS-012", // Heart Bowl
  "SOS-003", // Glass Garden Bowl
  "SOS-002", // Metal Urli
  "SOS-009", // Daisy Blossom
  "SOS-013", // Multi Color Shot Glasses
  "SOS-015", // Floating Peony
  "SOS-016", // Floating Snowflake
  "SOS-017", // Pillar Candle
  "SOS-019", // Mini Bubble
];

/** Festive Picks: diyas, metal urli, heart wooden bowl and the three Christmas designs (launching soon). */
const FESTIVE_CODES = ["SOS-018", "SOS-002", "SOS-012", "SOS-020", "SOS-021", "SOS-022"];

const inList = (codes: string[]) => (p: Product) => codes.includes(p.code);

export const isDecorativeOrCustom = inList(DECORATIVE_CODES);
export const isFestivePick = inList(FESTIVE_CODES);

/**
 * The four "Find Your Candle" styles, plus Festive Picks (used by Build Your Box).
 * Used by the Find Your Candle quiz and by the Build Your Box "Choose Your Candle" step.
 */
export type CandleGroupId = "floral" | "jar" | "bowl" | "surprise" | "festive";

export interface CandleGroup {
  id: CandleGroupId;
  label: string;
  hint: string;
  codes: string[];
}

export const candleGroups: CandleGroup[] = [
  {
    id: "floral",
    label: "Floral & Decorative",
    hint: "Blooms, floating candles and botanical details",
    codes: ["SOS-009", "SOS-015", "SOS-016", "SOS-019", "SOS-013", "SOS-017"],
  },
  {
    id: "jar",
    label: "Classic Jar",
    hint: "Amber jar and grid jar candles",
    codes: ["SOS-004", "SOS-005", "SOS-006", "SOS-007", "SOS-014"],
  },
  {
    id: "bowl",
    label: "Statement Bowl",
    hint: "Glass garden, wooden and heart bowls",
    codes: ["SOS-003", "SOS-001", "SOS-012"],
  },
  { id: "surprise", label: "Surprise Jar", hint: "A one-of-a-kind candle every time", codes: ["SOS-008"] },
  { id: "festive", label: "Festive Picks", hint: "Diyas, urli, heart bowl and Christmas designs", codes: FESTIVE_CODES },
];

export const productsInGroup = (g: CandleGroup): Product[] =>
  g.codes.map(getProductByCode).filter((p): p is Product => !!p);

export interface ShopCategory {
  id:
    | "jar"
    | "decorative"
    | "custom"
    | "festive"
    | "other"
    | "finder"
    | "wax-melt"
    | "skull-melt"
    | "ghost-melt";
  label: string;
  blurb: string;
  href: string;
  /** Which line icon to use when there is no photo. */
  icon: CategoryId;
  /** Real catalogue photo representing the category. Omit => "Photo coming soon". */
  image?: string;
  /** Products shown when filtering the shop. Omit => the tile is only a link (Find Your Candle). */
  match?: (p: Product) => boolean;
  /** Shown as "Launching Soon" with no products. Not used right now: every category has products. */
  soon?: boolean;
}

/** "Shop by Category" — the categories, their order and their contents come from the client's change notes. */
export const shopCategories: ShopCategory[] = [
  {
    id: "jar",
    label: "Jar Candles",
    blurb: "Amber jars and grid jars, hand-poured in soy wax.",
    href: "/shop?category=jar",
    icon: "jar",
    image: "/images/products/sos-007.jpg",
    match: (p) => p.category === "jar",
  },
  {
    id: "decorative",
    label: "Decorative Candles",
    blurb: "Floral, sculpted and bowl candles.",
    href: "/shop?category=decorative",
    icon: "decorative",
    image: "/images/products/sos-009.jpg",
    match: isDecorativeOrCustom,
  },
  {
    id: "custom",
    label: "Custom Gifting Candles",
    blurb: "Every candle, made around your occasion.",
    href: "/shop?category=custom",
    icon: "custom",
    image: "/images/products/sos-012-roses.jpg",
    match: isDecorativeOrCustom,
  },
  {
    id: "festive",
    label: "Festive Picks",
    blurb: "Diyas, metal urli, heart bowl and Christmas designs.",
    href: "/shop?category=festive",
    icon: "diya",
    image: "/images/products/sos-002.jpg",
    match: isFestivePick,
  },
  {
    id: "other",
    label: "Other Candles",
    blurb: "Floating Peony, Floating Snowflake and Pillar Candle.",
    href: "/shop?category=other",
    icon: "other",
    match: (p) => p.category === "other",
  },
  {
    id: "finder",
    label: "Find Your Candle",
    blurb: "Pick a style and see the candles that suit it.",
    href: "/shop/find-your-candle",
    icon: "decorative",
    image: "/images/products/sos-008.jpg",
  },
  {
    id: "wax-melt",
    label: "Wax Melts",
    blurb: "Mini Heart, Big Heart, Skull and Ghost wax melts.",
    href: "/shop?category=wax-melt",
    icon: "wax-melt",
    match: (p) => p.category === "wax-melt",
  },
  {
    id: "skull-melt",
    label: "Skull Wax Melts",
    blurb: "A new wax melt collection.",
    href: "/shop?category=skull-melt",
    icon: "wax-melt",
    match: (p) => p.group === "skull",
  },
  {
    id: "ghost-melt",
    label: "Ghost Wax Melts",
    blurb: "A new wax melt collection.",
    href: "/shop?category=ghost-melt",
    icon: "wax-melt",
    match: (p) => p.group === "ghost",
  },
];
