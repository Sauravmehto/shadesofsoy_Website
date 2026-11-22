export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

const nav: NavItem[] = [
  {
    label: "Home",
    href: "/",
    children: [
      { label: "Home 1", href: "/" },
      { label: "Home 2", href: "/home-2" },
      { label: "Home 3", href: "/home-3" },
    ],
  },
  { label: "Shop", href: "/shop" },
  { label: "Our Story", href: "/our-story" },
  { label: "Bulk Gifting", href: "/bulk-gifting" },
  { label: "Custom Orders", href: "/custom-orders" },
  { label: "Contact", href: "/contact" },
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

  announcement: "Handcrafted with love  |  Custom creations  |  Bulk & corporate gifting",

  nav,
} as const;

export type Site = typeof site;
