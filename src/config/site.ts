import { shopCategories } from "@/data/categories";

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

/** Header order is fixed by the Final Design Brief (Bulk Gifting renamed Bulk Orders per client). The cart icon follows these. */
const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Our Story", href: "/our-story" },
  {
    label: "Shop",
    href: "/shop",
    // Shop All → product categories (from the category data, so links never drift) → Find Your Candle.
    children: [
      { label: "Shop All", href: "/shop" },
      ...shopCategories.map((c) => ({ label: c.soon ? `${c.label} (Launching Soon)` : c.label, href: c.href })),
    ],
  },
  { label: "Bulk Orders", href: "/bulk-gifting" },
  {
    label: "Custom Gifting",
    href: "/custom-orders",
    children: [
      { label: "Create Your Own Gift Box", href: "/custom-orders#gift-box" },
      { label: "Custom Enquiry", href: "/custom-orders#custom-enquiry" },
    ],
  },
];

/**
 * Centralised brand + contact configuration.
 * Everything that must be confirmed before launch lives here (and only here).
 */
export const site = {
  name: "Shades of Soy",
  shortName: "Shades of Soy",
  tagline: "Handcrafted organic candles",
  description:
    "Shades of Soy creates handcrafted organic candles — bowl candles, jar candles, decorative florals and wax melts — for thoughtful gifting, festive décor and custom celebrations.",
  // Set NEXT_PUBLIC_SITE_URL to the real domain. On Netlify, `URL` (the site's primary URL) is the build-time fallback.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? process.env.URL ?? "http://localhost:3000",

  /** Number exactly as printed in the catalogue. */
  phoneDisplay: "8130054077",
  /**
   * International-format number used for wa.me links (digits only, no "+").
   * ASSUMPTION (confirm before launch): the catalogue number is an Indian
   * mobile number, so country code 91 is prefixed.
   */
  whatsappNumber: "918130054077",

  /** ASSUMPTION (confirm before launch): catalogue prices carry no currency. */
  currency: { code: "INR", symbol: "₹", locale: "en-IN" },

  instagram: {
    handle: "shades_of_soy",
    url: "https://www.instagram.com/shades_of_soy/",
  },

  /** The catalogue's email field is blank. Leave null until supplied. */
  email: null as string | null,

  announcement: "Hand-poured candles  |  Custom gifting  |  Bulk & Corporate orders",

  /** Client, 1 Dec 2026: working timings shown at the bottom of every page. */
  hours: "Monday – Friday, 9:00 a.m. – 9:00 p.m.",

  /** Client, 1 Dec 2026: minimum delivery & shipping timeline. */
  delivery: "Minimum 4–5 working days",

  /** Client, 15 Dec 2026: delivery charges are not fixed; they depend on the full address and are shared once the order is ready. */
  deliveryChargeNote: "+ delivery charges (based on your full address, shared on WhatsApp once your order is ready)",

  /** Client, 15 Dec 2026: UPI only (Paytm, Google Pay), no cash on delivery. */
  payment: "UPI only (Paytm, Google Pay). No cash on delivery.",

  /** WhatsApp order ids: SOS-WA-<year>-00001, -00002 … (five digits, restarts at 00001 each year). */
  orderIdPrefix: "SOS-WA",

  nav,
} as const;

export type Site = typeof site;
