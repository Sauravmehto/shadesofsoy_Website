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
  | { type: "video"; src: string; poster: string; alt: string };

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  media: HeroMedia;
}

export const heroSlides: HeroSlide[] = [
  {
    // Client: "Keep this as 1st slide" — the logo, shown without its decorative frame.
    id: "brand",
    eyebrow: "Shades of Soy · Organic candles",
    title: "A little dream, poured with love.",
    text: "Hand-poured candles and thoughtful gifts. Our logo honours our beloved family member, Mojjo.",
    primary: { label: "Shop Candles", href: "/shop" },
    secondary: { label: "Our Story", href: "/our-story" },
    media: { type: "image", src: "/images/brand/logo-borderless.jpg", alt: "Shades of Soy Organic Candles logo", fit: "contain" },
  },
  {
    id: "bowls",
    eyebrow: "Wooden bowl candles",
    title: "Handcrafted candles, made for gifting.",
    text: "Rustic wooden bowls adorned with delicate wax roses — colours can be customized for your occasion.",
    primary: { label: "Shop Candles", href: "/shop" },
    secondary: { label: "Custom Gifting", href: "/custom-orders" },
    media: { type: "image", src: "/images/hero/bowls.jpg", alt: "Shades of Soy wooden bowl candles with wax roses", position: "50% 76%" },
  },
  {
    id: "surprise",
    eyebrow: "The Surprise Jar",
    title: "No two are ever the same.",
    text: "Each jar is hand-poured and decorated, making every candle a delightful surprise.",
    primary: { label: "View the Surprise Jar", href: "/shop/surprise-jar" },
    media: { type: "image", src: "/images/hero/surprise.jpg", alt: "Surprise Jar candle with yellow and white wax flowers", position: "50% 46%" },
  },
  {
    id: "jars",
    eyebrow: "Jar candles",
    title: "Hand-poured with natural soy wax.",
    text: "Light that's better for you, better for the planet. Made with love in India.",
    primary: { label: "Shop Jar Candles", href: "/shop?category=jar" },
    media: { type: "image", src: "/images/hero/lavender.jpg", alt: "Lavender Wellness amber jar candle", position: "50% 51%" },
  },
  {
    id: "decorative",
    eyebrow: "Decorative candles",
    title: "Florals, handcrafted.",
    text: "Daisy-inspired blooms — a blend of art, fragrance and warmth for gifting and home décor.",
    primary: { label: "Shop Decorative", href: "/shop?category=decorative" },
    media: { type: "image", src: "/images/hero/daisy.jpg", alt: "Daisy Blossom candles in colourful jars" },
  },
  {
    id: "festive",
    eyebrow: "Festive picks",
    title: "Gifting that blooms.",
    text: "Floral designs, delicate details and golden trays for festive décor and special occasions.",
    primary: { label: "Shop Festive Picks", href: "/shop?category=festive" },
    secondary: { label: "Bulk Orders", href: "/bulk-gifting" },
    media: { type: "image", src: "/images/hero/urli.jpg", alt: "Golden Urli bowl candles with pink lotus flowers", position: "50% 88%" },
  },
];
