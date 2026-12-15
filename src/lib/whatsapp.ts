import { site } from "@/config/site";
import { formatAmount, formatQty } from "@/lib/format";
import type { Price, Product } from "@/types/product";

/** Standard WhatsApp click-to-chat URL with the message URL-encoded. */
export const waLink = (text?: string) =>
  `https://wa.me/${site.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const generalEnquiry = () =>
  waLink("Hello Shades of Soy!\n\nI would like to know more about your candles.");

export function buildProductMessage(product: Product, opts: { quantity: number; customization?: boolean }) {
  const customization = product.customizable
    ? opts.customization
      ? "Yes"
      : "No"
    : "Not available for this product";
  return [
    "Hello Shades of Soy!",
    "",
    "I am interested in ordering:",
    "",
    `Product: ${product.name}`,
    `Product Code: ${product.code}`,
    `Quantity: ${formatQty(opts.quantity, product.retail?.unit ?? "piece")}`,
    `Customization: ${customization}`,
    "",
    product.retail ? "Please share more details and confirm availability." : "Please share the price and confirm availability.",
  ].join("\n");
}

/** Quick enquiry from a card: 1 unit. */
export const productQuickLink = (product: Product) =>
  waLink(buildProductMessage(product, { quantity: 1, customization: false }));

type OrderLine = { product: Product & { retail: Price }; qty: number; customize: boolean; lineTotal: number; box?: string };

/**
 * Retail cart order, sent to the owner on WhatsApp. Delivery and payment are agreed in the chat.
 * Gift-box items are listed under their own heading so they are packed together, with the gift message.
 */
export function buildOrderMessage(
  lines: OrderLine[],
  subtotal: number,
  customer: { fullName: string; whatsapp: string; address: string; city: string; pincode: string; notes?: string },
  boxNotes: Record<string, string> = {},
  orderId?: string,
) {
  let n = 0;
  const item = (l: OrderLine) =>
    [
      `${++n}. ${l.product.name} (${l.product.code})`,
      `   ${formatQty(l.qty, l.product.retail.unit)} x ${formatAmount(l.product.retail.amount)} = ${formatAmount(l.lineTotal)}`,
      l.customize ? "   Customization requested" : "",
    ]
      .filter(Boolean)
      .join("\n");

  const loose = lines.filter((l) => !l.box).map(item);
  const boxIds = [...new Set(lines.map((l) => l.box).filter((b): b is string => !!b))];
  const boxes = boxIds.flatMap((id, i) => [
    "",
    `Gift box${boxIds.length > 1 ? ` ${i + 1}` : ""} (please pack these together):`,
    ...lines.filter((l) => l.box === id).map(item),
    ...(boxNotes[id] ? [`   Gift message: ${boxNotes[id]}`] : []),
  ]);

  return [
    "Hello Shades of Soy!",
    "",
    "I would like to place a retail order:",
    ...(orderId ? ["", `Order ID: ${orderId}`] : []),
    "",
    ...loose,
    ...boxes,
    ...(boxIds.length ? ["", "Gift box packaging and any charges to be confirmed on WhatsApp."] : []),
    "",
    `Subtotal (retail): ${formatAmount(subtotal)} + delivery charges`,
    `Delivery time: ${site.delivery.toLowerCase()}`,
    "",
    `Name: ${customer.fullName}`,
    `WhatsApp: ${customer.whatsapp}`,
    `Delivery address: ${customer.address}`,
    `City: ${customer.city}`,
    `PIN code: ${customer.pincode}`,
    ...(customer.notes?.trim() ? [`Notes: ${customer.notes.trim()}`] : []),
    "",
    "Please send the payment details (UPI) to confirm my order.",
  ].join("\n");
}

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

/** Bulk enquiry from the Bulk Orders form — the only place bulk enquiries start. Uses the configured WhatsApp number. */
export function buildBulkMessage(v: {
  fullName: string;
  whatsapp: string;
  requirement: string;
  quantity: number | string;
  notes?: string;
  company?: string;
  email?: string;
  occasion?: string;
  city?: string;
}) {
  const extra = [
    v.company ? `Company: ${v.company}` : "",
    v.email ? `Email: ${v.email}` : "",
    v.occasion ? `Occasion: ${v.occasion}` : "",
    v.city ? `Delivery city: ${v.city}` : "",
  ].filter(Boolean);
  return [
    "Hello Shades of Soy,",
    "",
    "I am interested in placing a bulk order.",
    "",
    `Name: ${v.fullName}`,
    `Phone: ${v.whatsapp}`,
    `Product/Category: ${v.requirement}`,
    `Required Quantity: ${v.quantity}`,
    `Additional Requirements: ${v.notes?.trim() || "-"}`,
    ...(extra.length ? ["", ...extra] : []),
    "",
    "Please share the details and pricing.",
    "",
    "Thank you.",
  ].join("\n");
}
