import type { CategoryId, Product } from "@/types/product";
import { getProductByCode } from "@/data/products";

/** Label of a product's own category (used on cards, breadcrumbs and product pages). */
const labels: Record<CategoryId, string> = {
  jar: "Jar Candles",
  decorative: "Decorative Candles",
  custom: "Custom Gifting Candles",
  "wax-melt": "Wax Melts",
  "add-on": "Add-ons",
  diya: "Festive Picks",
  other: "Other Candles",
};

export const categoryLabel = (id: CategoryId) => labels[id];

/** Wax melts and add-ons are not candles. */
export const isCandle = (p: Product) => p.category !== "wax-melt" && p.category !== "add-on";

/**
 * Product lists below are by catalogue code, so the same product records are reused everywhere
 * (no duplicates). Source: client change notes, December 2026.
 */

/** The wooden bowl: the catalogue product and its four colour designs. */
const WOODEN_BOWL_CODES = ["SOS-001", "SOS-023", "SOS-024", "SOS-025", "SOS-026"];

/** Custom Gifting Candles and Decorative Candles show the same designs — no jars, diyas or pillar candle. */
const SURPRISE_JAR_CODES = ["SOS-057", "SOS-034", "SOS-036", "SOS-041"];
const DECORATIVE_CODES = [
  ...SURPRISE_JAR_CODES, // Surprise Jar collection
  ...WOODEN_BOWL_CODES,
  "SOS-012", // Heart Bowl
  "SOS-013", // Heart variant
  "SOS-014", // Heart variant
  "SOS-015", // Heart variant
  "SOS-016", // Heart variant
  "SOS-052", // Glass Garden Bowl
  "SOS-002", // Urli variant 1
  "SOS-003", // Urli variant 2
  "SOS-004", // Urli variant 3
  "SOS-005", // Urli variant 4
  "SOS-006", // Urli variant 5
  "SOS-007", // Urli variant 6
  "SOS-008", // Urli variant 7
  "SOS-009", // Urli variant 8
  "SOS-058", // Daisy Blossom
  "SOS-043", // Floating Peony
  "SOS-018", // Floating Snowflake
  "SOS-022", // Mini Bubble
];

/** Festive Picks: diyas, metal urli, heart wooden bowl, Halloween Hamper and the four Christmas designs (price on request). */
const FESTIVE_CODES = ["SOS-021", "SOS-002", "SOS-003", "SOS-004", "SOS-005", "SOS-006", "SOS-007", "SOS-008", "SOS-009", "SOS-012", "SOS-013", "SOS-014", "SOS-015", "SOS-016", "SOS-031", "SOS-027", "SOS-028", "SOS-032", "SOS-044", "SOS-029"];

/** Jar Candles: amber jars, the amber and emerald green grid jars and Pichwai variants. */
const JAR_CODES = ["SOS-053", "SOS-054", "SOS-055", "SOS-056", "SOS-059", "SOS-060", "SOS-061", "SOS-062", "SOS-063"];
const ADD_ON_CODES = ["SOS-033"];

/** Other Candles: Peony, Snowflake, Pillar, Rose Bud and Mini Bubble. */
const OTHER_CODES = ["SOS-043", "SOS-018", "SOS-020", "SOS-030", "SOS-022"];

const inList = (codes: string[]) => (p: Product) => codes.includes(p.code);

export const isDecorativeOrCustom = inList(DECORATIVE_CODES);
export const isFestivePick = inList(FESTIVE_CODES);

export interface CandleGroup {
  id: string;
  label: string;
  hint: string;
  codes: string[];
}

/** The four styles of the Find Your Candle quiz. */
export const finderGroups: CandleGroup[] = [
  {
    id: "floral",
    label: "Floral & Decorative",
    hint: "Every decorative design: blooms, bowls, floating and sculpted candles",
    codes: DECORATIVE_CODES,
  },
  {
    id: "jar",
    label: "Classic Jar",
    hint: "Amber, grid and Pichwai jar candles",
    codes: JAR_CODES,
  },
  {
    id: "bowl",
    label: "Statement Bowl",
    hint: "Glass garden, wooden and heart bowls, and the Christmas bowls",
    codes: ["SOS-052", ...WOODEN_BOWL_CODES, "SOS-012", "SOS-013", "SOS-014", "SOS-015", "SOS-016", "SOS-027", "SOS-028", "SOS-032", "SOS-044"],
  },
  { id: "surprise", label: "Surprise Jar", hint: "A one-of-a-kind candle every time", codes: SURPRISE_JAR_CODES },
];

/**
 * Build Your Box, step 1: the shop's main candle categories. Decorative and Custom Gifting hold the same
 * designs, so they are one choice here. Wax melts are offered as add-ons (data/giftBox.ts).
 */
export const boxGroups: CandleGroup[] = [
  { id: "jar", label: "Jar Candles", hint: "Amber, grid and Pichwai jars", codes: JAR_CODES },
  { id: "decorative", label: "Decorative & Custom Gifting", hint: "Florals, bowls and sculpted candles", codes: DECORATIVE_CODES },
  { id: "festive", label: "Festive Picks", hint: "Diyas, urli, heart bowl, Halloween and Christmas", codes: FESTIVE_CODES },
  { id: "other", label: "Other Candles", hint: "Peony, snowflake, pillar, rose bud and mini bubble", codes: OTHER_CODES },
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
    | "add-ons";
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
    blurb: "Amber, grid and Pichwai jars, hand-poured in soy wax.",
    href: "/shop?category=jar",
    icon: "jar",
    image: "/images/products/sos-007.jpg",
    match: inList(JAR_CODES),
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
    image: "/images/products/sos-012-ivory.jpg",
    match: isDecorativeOrCustom,
  },
  {
    id: "festive",
    label: "Festive Picks",
    blurb: "Diyas, metal urli, heart bowl, Halloween and Christmas designs.",
    href: "/shop?category=festive",
    icon: "diya",
    image: "/images/products/sos-002.jpg",
    match: isFestivePick,
  },
  {
    id: "other",
    label: "Other Candles",
    blurb: "Peony, Snowflake, Pillar, Rose Bud and Mini Bubble.",
    href: "/shop?category=other",
    icon: "other",
    image: "/images/products/sos-015-peony.jpg",
    match: inList(OTHER_CODES),
  },
  {
    id: "add-ons",
    label: "Add-ons",
    blurb: "Gift-box extras such as evil-eye hangings.",
    href: "/shop?category=add-ons",
    icon: "add-on",
    image: "/images/products/sos-033-evil-eye.png",
    match: inList(ADD_ON_CODES),
  },
  {
    id: "finder",
    label: "Find Your Candle",
    blurb: "Pick a style and see the candles that suit it.",
    href: "/shop/find-your-candle",
    icon: "decorative",
    image: "/images/products/find-your-candle-tile.jpg",
  },
  {
    id: "wax-melt",
    label: "Wax Melts",
    blurb: "Mini Heart, Big Heart, Skull and Ghost wax melts.",
    href: "/shop?category=wax-melt",
    icon: "wax-melt",
    image: "/images/products/sos-010-pack.jpg",
    match: (p) => p.category === "wax-melt",
  },
];
