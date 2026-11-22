import type { Category } from "@/types/product";

export const categories: Category[] = [
  { id: "jar", label: "Jar Candles", blurb: "Hand-poured soy wax in glass jars." },
  { id: "decorative", label: "Decorative Candles", blurb: "Floral and sculpted pieces." },
  { id: "custom", label: "Custom Order Candles", blurb: "Designed around your occasion." },
  { id: "wax-melt", label: "Wax Melts", blurb: "Heart-shaped home fragrance." },
  { id: "diya", label: "Diyas", blurb: "Festive light, by the box." },
  { id: "other", label: "Other Candles", blurb: "Floating and pillar candles." },
];

export const categoryLabel = (id: string) =>
  categories.find((c) => c.id === id)?.label ?? id;
