import { site } from "@/config/site";
import { formatQty } from "@/lib/format";
import { isQuote, type Product } from "@/types/product";

export type OrderType = "Retail" | "Bulk";

/** Standard WhatsApp click-to-chat URL with the message URL-encoded. */
export const waLink = (text?: string) =>
  `https://wa.me/${site.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const generalEnquiry = () =>
  waLink("Hello Shades of Soy!\n\nI would like to know more about your candles.");

export function buildProductMessage(
  product: Product,
  opts: { quantity: number; orderType: OrderType; customization?: boolean },
) {
  const customization = product.customizable
    ? opts.customization
      ? "Yes"
      : "No"
    : "Not available for this product";
  const note =
    opts.orderType === "Bulk" && isQuote(product.bulk)
      ? "\nI would like a bulk quote."
      : "";
  return [
    "Hello Shades of Soy!",
    "",
    "I am interested in ordering:",
    "",
    `Product: ${product.name}`,
    `Product Code: ${product.code}`,
    `Quantity: ${formatQty(opts.quantity, product.retail.unit)}`,
    `Order Type: ${opts.orderType}`,
    `Customization: ${customization}`,
    note,
    "",
    "Please share more details and confirm availability.",
  ]
    .filter((l, i, a) => !(l === "" && a[i - 1] === ""))
    .join("\n");
}

/** Quick enquiry from a card: 1 retail unit, or MOQ when bulk. */
export const productQuickLink = (product: Product) =>
  waLink(
    buildProductMessage(product, {
      quantity: 1,
      orderType: "Retail",
      customization: false,
    }),
  );

/** Generic "label: value" builder for the enquiry forms. */
export function buildFormMessage(
  title: string,
  rows: [label: string, value: string | number | undefined | null][],
  footer = "Please get in touch. Thank you!",
) {
  const body = rows
    .filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== "")
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
  return `Hello Shades of Soy!\n\n${title}\n\n${body}\n\n${footer}`;
}
