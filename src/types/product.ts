export type Unit = "piece" | "pack" | "box" | "jar";

export type CategoryId =
  | "jar"
  | "decorative"
  | "custom"
  | "wax-melt"
  | "diya"
  | "other";

export interface Price {
  amount: number;
  unit: Unit;
}

export interface QuoteOnly {
  quote: true;
}

export interface Product {
  /** Catalogue code, e.g. "SOS-002". Never change. */
  code: string;
  slug: string;
  name: string;
  category: CategoryId;
  retail: Price;
  bulk: Price | QuoteOnly;
  /** Minimum quantity to qualify for the bulk price. */
  moq: { qty: number; unit: Unit };
  customizable: boolean;
  /** Catalogue states "Price subject to change based on the designs". */
  priceVariesByDesign?: boolean;
  /** null => the catalogue has no description yet ("ADD PRODUCT"). */
  description: string | null;
  /** Extra catalogue facts shown under "Product information". */
  details?: string[];
  /** Public paths, e.g. "/images/products/sos-002.jpg". [] => placeholder. */
  images: string[];
  instagramUrl?: string;
  /** Part of the "Festive Picks" collection (the product also stays in its own category). */
  festive?: boolean;
}

export const isQuote = (b: Product["bulk"]): b is QuoteOnly => "quote" in b;
