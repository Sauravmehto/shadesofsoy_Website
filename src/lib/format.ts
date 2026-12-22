import { site } from "@/config/site";
import type { Price, Unit } from "@/types/product";

const nf = new Intl.NumberFormat(site.currency.locale);

export const formatAmount = (n: number) => `${site.currency.symbol}${nf.format(n)}`;

export const unitLabel = (unit: Unit, qty = 1) => {
  const plural: Record<Unit, string> = {
    piece: "pieces",
    pack: "packs",
    box: "boxes",
    jar: "jars",
    hamper: "hampers",
    set: "sets",
    bowl: "bowls",
  };
  return qty === 1 ? unit : plural[unit];
};

/** "₹650 per piece" */
export const formatPrice = (p: Price) => `${formatAmount(p.amount)} per ${p.unit}`;

/** "10 pieces" */
export const formatQty = (qty: number, unit: Unit) => `${qty} ${unitLabel(unit, qty)}`;

export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");
