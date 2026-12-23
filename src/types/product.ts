export type Unit = "piece" | "pack" | "box" | "jar" | "hamper" | "set" | "bowl";

export type CategoryId =
  | "jar"
  | "decorative"
  | "custom"
  | "wax-melt"
  | "add-on"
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
  /** null => the client has not supplied a price yet ("Price on request", Ask on WhatsApp); such a product cannot be bought. */
  retail: Price | null;
  /**
   * Catalogue bulk figures. Kept as reference data only: the website no longer shows bulk prices
   * (client, Dec 2026 — bulk is quoted on WhatsApp through the Bulk Orders page).
   */
  bulk?: Price | QuoteOnly;
  moq?: { qty: number; unit: Unit };
  customizable: boolean;
  /** Catalogue states "Price subject to change based on the designs". */
  priceVariesByDesign?: boolean;
  /** null => the catalogue has no description yet ("ADD PRODUCT"). */
  description: string | null;
  /** Catalogue fragrance, e.g. "Orchid". */
  fragrance?: string;
  /** Catalogue weight, e.g. "350–380 gms". */
  weight?: string;
  /** Product container type shown on PDP Product Information. */
  container?: string;
  /** Optional image labels shown as Image 01, Image 02... in Product Information. */
  imageCodes?: string[];
  /** Optional per-image full design codes, e.g. SOS-002, SOS-003. */
  variantCodes?: string[];
  /** Optional per-image design names used on gallery variants. */
  variantNames?: string[];
  /** Extra catalogue facts shown under "Product information". */
  details?: string[];
  /** Public paths, e.g. "/images/products/sos-002.jpg". [] => placeholder. */
  images: string[];
  instagramUrl?: string;
  /** Part of the "Festive Picks" collection (the product also stays in its own category). */
  festive?: boolean;
  /** Shown but not purchasable ("Launching Soon"). */
  launchingSoon?: boolean;
}

/** Can be added to the cart / a gift box: it has a price and is not "Launching Soon". */
export const isBuyable = (p: Product): p is Product & { retail: Price } => p.retail !== null && !p.launchingSoon;

