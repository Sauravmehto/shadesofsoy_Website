/**
 * Home hero slides. Use ORIGINAL brand photos / video only, and keep each slide's words about
 * what its own picture shows. To add the founder making candles, add a slide, e.g.:
 *   media: { type: "video", src: "/videos/making.mp4", poster: "/images/hero/making.jpg", alt: "Pouring a candle" }
 */
export type HeroMedia =
  | {
      type: "image";
      src: string;
      alt: string;
      position?: string;
      /** "contain" = show the whole picture on the brand-green panel (used for the logo). */
      fit?: "cover" | "contain";
    }
  | { type: "video"; src: string; poster: string; alt: string }
  /** The Create-Your-Own gift box illustration (original logo + real candle photos). */
  | { type: "giftbox" }
  /** Several real photos side by side, each linking to its collection. */
  | { type: "collage"; items: { src: string; alt: string; label: string; href: string; position?: string }[] };

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  media: HeroMedia;
  /** Light slide (client mockups, 13 Dec 2026): dark text on this cream panel colour instead of brand green. */
  light?: string;
}

/** Five slides, in the order set by the client (change notes, 1 December 2026). */
export const heroSlides: HeroSlide[] = [
  {
    // Slide 1 — approved by the client, no changes.
    id: "brand",
    eyebrow: "Shades of Soy · Organic candles",
    title: "A little dream, poured with love.",
    text: "Hand-poured candles and thoughtful gifts. Our logo honours our beloved family member, Mojjo.",
    primary: { label: "Shop Candles", href: "/shop" },
    secondary: { label: "Our Story", href: "/our-story" },
    media: { type: "image", src: "/images/brand/logo-borderless.jpg", alt: "Shades of Soy Organic Candles logo", fit: "contain" },
  },
  {
    // Slide 2 — Build Your Box (Custom Gifting).
    id: "build-your-box",
    eyebrow: "Custom Gifting",
    title: "Build Your Box.",
    text: "Choose your candles, add thoughtful extras and a gift message — we pack it all together in one box.",
    primary: { label: "Build Your Box", href: "/custom-orders#build" },
    secondary: { label: "Custom Gifting", href: "/custom-orders" },
    // Layout and picture from the client's mockup (13 Dec 2026); the picture is the part without text or header.
    light: "#efd6bb",
    media: { type: "image", src: "/images/hero/build-your-box.jpg", alt: "Green Shades of Soy gift box with gold logo, beside a candle and white flowers", position: "40% 50%" },
  },
  {
    // Slide 3 — Bulk & Corporate Orders.
    id: "bulk",
    eyebrow: "Bulk & Corporate Orders",
    title: "Gifting in quantity, handcrafted with care.",
    text: "Candles for festivals, corporate gifting and events. Send us a bulk enquiry on WhatsApp and we will share the details.",
    primary: { label: "Explore Bulk Orders", href: "/bulk-gifting" },
    secondary: { label: "Send an enquiry", href: "/bulk-gifting#enquiry" },
    media: { type: "image", src: "/images/hero/bowls.jpg", alt: "Shades of Soy wooden bowl candles with wax roses", position: "50% 76%" },
  },
  {
    // Slide 4 — Featured Candle Collection: Surprise Jar, Festive Picks and Amber Jar photos.
    id: "featured",
    eyebrow: "Featured Candle Collection",
    title: "Our favourite collections.",
    text: "The Surprise Jar, our Festive Picks and the Amber Jar candles — hand-poured with natural soy wax.",
    primary: { label: "Shop the collection", href: "/shop" },
    media: {
      type: "collage",
      items: [
        { src: "/images/hero/surprise-jar.jpg", alt: "Surprise Jar candle in green, ivory and red wax", label: "Surprise Jar Collection", href: "/shop/surprise-jar", position: "50% 46%" },
        { src: "/images/hero/urli.jpg", alt: "Golden Urli bowl candles with pink lotus flowers", label: "Festive Picks", href: "/shop?category=festive", position: "50% 88%" },
        { src: "/images/hero/lavender.jpg", alt: "Lavender Wellness amber jar candle", label: "Amber Jar Collection", href: "/shop?category=jar", position: "50% 51%" },
      ],
    },
  },
  {
    // Slide 5 — Find Your Candle.
    id: "find-your-candle",
    eyebrow: "Find Your Candle",
    title: "Not sure where to start?",
    text: "Pick a style — Floral & Decorative, Classic Jar, Statement Bowl or Surprise Jar — and see the candles that suit it.",
    primary: { label: "Find Your Candle", href: "/shop/find-your-candle" },
    // Layout and picture from the client's mockup (13 Dec 2026); the site keeps its original logo in the header.
    light: "#f8e8d6",
    media: { type: "image", src: "/images/hero/find-your-candle.jpg", alt: "Daisy flower candles in green and cream bowls" },
  },
];
