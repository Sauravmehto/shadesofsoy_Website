import type { Product } from "@/types/product";

/**
 * SINGLE SOURCE OF TRUTH — the Shades of Soy catalogue ("The Collection", updated December 2026).
 * Codes SOS-001 to SOS-022 are the catalogue's own codes. Products that are not in the catalogue
 * (wooden bowl colours, Christmas designs, Rose Bud, Halloween Hamper) follow from SOS-023.
 * Descriptions may hold paragraphs separated by a blank line ("\n\n").
 * Photo file names in /public/images/products keep the numbers they were first saved with.
 * To add a photo: put the file in /public/images/products and add its path to `images`.
 * `description: null` means the client has not sent a description yet.
 */

const JAR_COPY =
  "Light that's better for you, better for the planet. Experience the warmth of consciously crafted candles, hand-poured with care using natural soy wax. Our candles are designed to create a beautiful ambience while supporting a cleaner, more sustainable lifestyle. Organic. Hand-poured. Made with love in India. Every Shades of Soy candle is a small choice towards a healthier home, meaningful gifting and a brighter planet.";

const WOODEN_BOWL_COPY =
  "Beautifully handcrafted in rustic wooden bowls, these elegant candles are adorned with delicate designs in vibrant colors. The candle design and color combinations can be customized to suit your preference, occasion or theme.";

const GRID_COPY = (glass: string) =>
  `Illuminate your space with our beautifully handcrafted ${glass} glass candle, made with 100% natural soy wax for a cleaner, soothing burn. Eco-conscious, elegant and lovingly hand-poured in India, it's the perfect blend of sustainable luxury and everyday indulgence.`;

const HEART_MELT_COPY = (name: string, extra = "") =>
  `A little heart, a beautiful fragrance, and a touch of warmth. Our ${name} Wax Melts are lovingly hand-poured to create a delightful home-fragrance experience. Simply melt, relax, and let your space fill with your favorite aroma.${extra} Perfect for gifting or adding a little love to everyday moments.`;
const SURPRISE_JAR_COPY =
  "A candle that is as unique as the moment you light it! The Surprise Jar Collection is called “Surprise” for a reason — no two candle designs are ever the same. Each jar is thoughtfully hand-poured and decorated with a unique combination of colors, shapes and designs, making every candle a delightful surprise. Please note: the candle shown in the image is one of the many possible designs from our Surprise Jar Collection. Your candle may feature a different design, making it truly one of a kind. Customization available in colors and designs to suit your occasion and preferences.";
const SURPRISE_JAR_DETAILS = [
  "Bulk price depends on the customization requested.",
  "More design ideas on Instagram: @shades_of_soy.",
] as const;

const CONTAINERS = {
  woodenRound: "Round wooden bowl",
  woodenRect: "Rectangular wooden bowl",
  goldenUrli: "Metal golden urli bowl",
  glassBowl: "Glass bowl",
  amberJar: "Amber glass jar with black lid",
  surpriseJar: "Transparent glass jar",
  daisyJar: "Colored glass jar with bamboo lid",
  pichwaiJar: "Metal container with lid",
  waxMeltPack: "Wax melt pouch pack",
  waxMeltSet: "Wax melt set (no pouch)",
  diyaBox: "Decorative diya gift box",
  pillar: "Freestanding pillar candle",
  floatingSet: "Floating candle set",
  roseBud: "Freestanding rose-bud candle",
  miniBubble: "Decorative candle gift box",
  hamper: "Decorative festive hamper",
  addOn: "Gift-box add-on piece",
  heartBowl: "Wooden heart bowl",
} as const;

/** One wooden bowl design variant. Price, fragrance and weight are those of SOS-001. */
const woodenBowl = (code: string, slug: string, image: string): Product => ({
  code,
  slug,
  name: "Wooden Bowl Candle",
  category: "custom",
  retail: { amount: 650, unit: "piece" },
  bulk: { amount: 360, unit: "piece" },
  moq: { qty: 10, unit: "piece" },
  customizable: true,
  priceVariesByDesign: true,
  fragrance: "Cherry Blossom",
  weight: "350–380 gms",
  container: CONTAINERS.woodenRound,
  description: WOODEN_BOWL_COPY,
  images: [image],
});

const surpriseJarVariant = (code: string, slug: string, name: string, image: string): Product => ({
  code,
  slug,
  name,
  category: "decorative",
  retail: { amount: 950, unit: "piece" },
  bulk: { quote: true },
  moq: { qty: 5, unit: "jar" },
  customizable: true,
  fragrance: "Coffee",
  weight: "750 gms",
  description: SURPRISE_JAR_COPY,
  details: [...SURPRISE_JAR_DETAILS],
  images: [image],
});

export const products: Product[] = [
  {
    code: "SOS-001",
    slug: "the-wooden-bowl-candle",
    name: "The Wooden Bowl Candle",
    category: "custom",
    retail: { amount: 650, unit: "piece" },
    bulk: { amount: 360, unit: "piece" },
    moq: { qty: 10, unit: "piece" },
    customizable: true,
    priceVariesByDesign: true,
    festive: true,
    fragrance: "Cherry Blossom",
    weight: "350–380 gms",
    container: CONTAINERS.woodenRound,
    description: WOODEN_BOWL_COPY,
    // Each colour is also its own product: SOS-023 to SOS-026.
    images: ["/images/products/sos-001.jpg", "/images/products/sos-001-pink-hearts-bowl.jpg"],
  },
  {
    code: "SOS-002",
    slug: "golden-urli-bowl-candle",
    name: "Golden Urli Bowl Candle",
    category: "custom",
    retail: { amount: 650, unit: "piece" },
    bulk: { amount: 320, unit: "piece" },
    moq: { qty: 10, unit: "piece" },
    customizable: true,
    priceVariesByDesign: true,
    festive: true,
    fragrance: "Pumpkin Spice / Banana Pie",
    weight: "350–470 gms",
    container: CONTAINERS.goldenUrli,
    imageCodes: ["01", "02", "03", "04", "05", "06"],
    description:
      "Inspired by the beauty and serenity of blooming flowers, these handcrafted decorative candles feature vibrant floral designs, delicate details and elegant golden trays. A perfect addition to festive décor, gifting and special occasions. Customization available in colors and designs to suit your occasion and preferences.",
    images: [
      "/images/products/sos-002.jpg",
      "/images/products/sos-002-lotus-blue.jpg",
      "/images/products/sos-002-orange.jpg",
      "/images/products/sos-002-heart.jpg",
      "/images/products/sos-002-pink.jpg",
      "/images/products/sos-002-blue-yellow.jpg",
      "/images/products/sos-002-coral.jpg",
      "/images/products/sos-002-butterfly.jpg",
    ],
    instagramUrl: "https://www.instagram.com/p/DdV7B3dTaND/",
  },
  {
    code: "SOS-003",
    slug: "the-glass-garden-bowl-candle",
    name: "The Glass Garden Bowl Candle",
    category: "custom",
    retail: { amount: 1950, unit: "piece" },
    bulk: { amount: 850, unit: "piece" },
    moq: { qty: 10, unit: "piece" },
    customizable: true,
    priceVariesByDesign: true,
    fragrance: "Pumpkin Spice / Banana Pie",
    weight: "750–850 gms",
    container: CONTAINERS.glassBowl,
    description:
      "A stunning handcrafted candle featuring a vibrant color & delicate floral and botanical details. Set in a beautiful glass bowl, this elegant creation brings a touch of warmth, beauty and serenity to any space. Perfect for festive décor, thoughtful gifting and special occasions. Customization is available in colors, designs to suit your preferences and celebrations.",
    images: ["/images/products/sos-003.jpg"],
    instagramUrl: "https://www.instagram.com/p/DNlOajIzYKF/",
  },
  {
    code: "SOS-004",
    slug: "coffee-at-its-best-amber-jar",
    name: "Coffee at its Best Amber Jar",
    category: "jar",
    retail: { amount: 450, unit: "piece" },
    bulk: { amount: 295, unit: "piece" },
    moq: { qty: 50, unit: "piece" },
    // Client, 16 Dec 2026: customization removed for all jar candles.
    customizable: false,
    fragrance: "Coffee",
    weight: "350–400 gms",
    container: CONTAINERS.amberJar,
    description: JAR_COPY,
    images: ["/images/products/sos-004-jar.jpg", "/images/products/sos-004-jar-infographic.jpg"],
    instagramUrl: "https://www.instagram.com/p/DC08_ugyALx/",
  },
  {
    code: "SOS-005",
    slug: "ocean-mist-amber-jar",
    name: "Ocean Mist Amber Jar",
    category: "jar",
    retail: { amount: 450, unit: "piece" },
    bulk: { amount: 310, unit: "piece" },
    moq: { qty: 50, unit: "piece" },
    customizable: false,
    fragrance: "Ocean Mist / Arctic Breeze",
    weight: "350–400 gms",
    container: CONTAINERS.amberJar,
    description: JAR_COPY,
    images: ["/images/products/sos-005-jar.jpg", "/images/products/sos-005-jar-infographic.jpg"],
    instagramUrl: "https://www.instagram.com/p/Db_JGetzyQq/",
  },
  {
    code: "SOS-006",
    slug: "vanilla-amber-jar",
    name: "Vanilla Amber Jar",
    category: "jar",
    retail: { amount: 450, unit: "piece" },
    bulk: { amount: 295, unit: "piece" },
    moq: { qty: 50, unit: "piece" },
    customizable: false,
    fragrance: "Vanilla",
    weight: "350–400 gms",
    container: CONTAINERS.amberJar,
    description: JAR_COPY,
    images: ["/images/products/sos-006-jar.jpg", "/images/products/sos-006-jar-infographic.jpg"],
  },
  {
    code: "SOS-007",
    slug: "lavender-wellness-amber-jar",
    name: "Lavender Wellness Amber Jar",
    category: "jar",
    retail: { amount: 450, unit: "piece" },
    bulk: { amount: 291, unit: "piece" },
    moq: { qty: 50, unit: "piece" },
    customizable: false,
    fragrance: "Lavender",
    weight: "350–400 gms",
    container: CONTAINERS.amberJar,
    description: JAR_COPY,
    images: ["/images/products/sos-007.jpg", "/images/products/sos-007-jar-infographic.jpg"],
    instagramUrl: "https://www.instagram.com/p/DUYtSjyjLog/",
  },
  {
    code: "SOS-008",
    slug: "surprise-jar-01",
    name: "Surprise Jar 01",
    category: "decorative",
    retail: { amount: 950, unit: "piece" },
    bulk: { quote: true },
    moq: { qty: 5, unit: "jar" },
    customizable: true,
    fragrance: "Coffee",
    weight: "750 gms",
    container: CONTAINERS.surpriseJar,
    description: SURPRISE_JAR_COPY,
    details: [...SURPRISE_JAR_DETAILS],
    images: ["/images/products/sos-008-label.jpg", "/images/products/sos-008-design.jpg"],
    instagramUrl: "https://www.instagram.com/p/DDJLRfbybkH/",
  },
  {
    code: "SOS-009",
    slug: "daisy-blossom-jar",
    name: "Daisy Blossom Jar",
    category: "decorative",
    retail: { amount: 550, unit: "piece" },
    bulk: { amount: 320, unit: "piece" },
    moq: { qty: 50, unit: "piece" },
    customizable: false,
    fragrance: "Cherry Blossom",
    weight: "350–400 gms",
    container: CONTAINERS.daisyJar,
    description:
      "Bring the beauty of blooming flowers into your space with our handcrafted floral candles. Each candle is thoughtfully designed with vibrant daisy-inspired blooms, making every piece a unique blend of art, fragrance, and warmth. Perfect for gifting, home décor, or adding a cheerful touch to any corner. Hand-poured with love for moments that deserve to bloom.",
    images: ["/images/products/sos-009.jpg"],
    // Sent by the client on 13 Dec 2026 (the catalogue's printed link was cut off).
    instagramUrl: "https://www.instagram.com/p/C-qYuTRSa_g/",
  },
  {
    code: "SOS-010",
    slug: "big-heart-wax-melts",
    name: "Big Heart Wax Melts",
    category: "wax-melt",
    retail: { amount: 180, unit: "pack" },
    bulk: { amount: 80, unit: "pack" },
    moq: { qty: 50, unit: "pack" },
    customizable: false,
    fragrance: "Mixed",
    container: CONTAINERS.waxMeltPack,
    description: HEART_MELT_COPY("Big Heart", " 20 pcs of big hearts in one pack."),
    images: ["/images/products/sos-010-pack.jpg", "/images/products/wax-melts-pouch.jpg"],
  },
  {
    code: "SOS-011",
    slug: "mini-heart-wax-melts",
    name: "Mini Heart Wax Melts",
    category: "wax-melt",
    retail: { amount: 120, unit: "pack" },
    bulk: { amount: 70, unit: "pack" },
    moq: { qty: 50, unit: "pack" },
    customizable: false,
    fragrance: "Mixed",
    weight: "100 gms",
    container: CONTAINERS.waxMeltPack,
    description: HEART_MELT_COPY("Mini Heart"),
    images: ["/images/products/sos-011-pack.jpg", "/images/products/wax-melts-pouch.jpg"],
  },
  {
    code: "SOS-012",
    slug: "heart-garden-wooden-candle",
    name: "The Heart",
    category: "custom",
    retail: { amount: 750, unit: "piece" },
    bulk: { amount: 450, unit: "piece" },
    moq: { qty: 10, unit: "piece" },
    customizable: true,
    festive: true,
    fragrance: "Orchid",
    weight: "450 gms",
    container: CONTAINERS.heartBowl,
    imageCodes: ["01", "02", "03", "04"],
    description:
      "A beautiful blend of artistry and elegance, this handcrafted heart-shaped candle features an enchanting arrangement of delicate floral embellishments in shades of pink, complemented by subtle purple accents. Set in a rustic wooden heart-shaped container, its intricate detailing makes it a statement décor piece. Perfect for adding a romantic touch to your interiors or gifting on special occasions, this floral creation brings together craftsmanship, charm and timeless elegance.",
    details: [
      "Multiple designs available in stock. Please browse through all the product pictures to explore the available designs and select your favorite before placing your order.",
    ],
    images: [
      "/images/products/sos-012-ivory.jpg",
      "/images/products/sos-012-violet.jpg",
      "/images/products/sos-012-pink.jpg",
      "/images/products/sos-012-purple.jpg",
      "/images/products/sos-012-blue.jpg",
    ],
  },
  {
    code: "SOS-013",
    slug: "amber-grid-glass-jar",
    name: "Amber Grid Glass Jar",
    category: "jar",
    retail: { amount: 1050, unit: "piece" },
    bulk: { amount: 420, unit: "piece" },
    moq: { qty: 10, unit: "piece" },
    customizable: false,
    fragrance: "Ocean Mist",
    weight: "850–950 gms",
    container: "Amber grid glass jar",
    description: GRID_COPY("amber"),
    images: ["/images/products/sos-014-amber.jpg", "/images/products/sos-014-amber-infographic.jpg"],
  },
  {
    code: "SOS-014",
    slug: "emerald-green-grid-glass-jar",
    name: "Emerald Green Grid Glass Jar",
    category: "jar",
    retail: { amount: 1050, unit: "piece" },
    bulk: { amount: 420, unit: "piece" },
    moq: { qty: 10, unit: "piece" },
    customizable: false,
    fragrance: "Ocean Mist",
    weight: "850–950 gms",
    container: "Emerald green grid glass jar",
    // The catalogue repeats the amber text here; only the glass colour is changed.
    description: GRID_COPY("emerald green"),
    // Client, 16 Dec 2026: use the latest approved poster as the second image for Emerald Green jar.
    images: ["/images/products/sos-014-green.jpg", "/images/products/sos-014-green-client-2.jpg"],
  },
  {
    code: "SOS-015",
    slug: "pichwai-jar-candle",
    name: "The Pichwai Jar",
    // Client, 15 Dec 2026: the Pichwai is a jar candle (the catalogue will be corrected).
    category: "jar",
    retail: { amount: 650, unit: "piece" },
    bulk: { amount: 350, unit: "piece" },
    moq: { qty: 5, unit: "piece" },
    customizable: false,
    fragrance: "Oudh",
    weight: "500–600 gms",
    container: CONTAINERS.pichwaiJar,
    description:
      "Add a touch of traditional Indian elegance to your space with this beautifully designed red decorative candle jar, featuring intricate cow motifs and a luxurious crystal-finish lid. A perfect blend of ethnic artistry and handcrafted charm, ideal for festive décor, thoughtful gifting and elegant home styling. Available in yellow, red and blue color designs.",
    images: [
      "/images/products/sos-025-red.jpg",
      "/images/products/sos-025-red-open.jpg",
      "/images/products/sos-025-yellow.jpg",
      "/images/products/sos-025-yellow-open.jpg",
      "/images/products/sos-025-blue.jpg",
    ],
  },
  {
    code: "SOS-016",
    slug: "ghost-wax-melts",
    name: "The Ghost Wax Melts",
    category: "wax-melt",
    // Client, 15 Dec 2026: the Ghost melts come without a pouch, so they are sold as a set (catalogue figures kept).
    retail: { amount: 250, unit: "set" },
    bulk: { amount: 100, unit: "set" },
    moq: { qty: 50, unit: "set" },
    customizable: false,
    fragrance: "Mixed",
    container: CONTAINERS.waxMeltSet,
    // The catalogue text names the Skull melts here by mistake; "Ghost" is used instead.
    description:
      "A little scare, a beautiful fragrance, and a touch of spook. Not all things spooky have to be scary! Our Ghost Wax Melts are here to add a wickedly beautiful touch to your Halloween celebrations. 5 pcs of random Ghost wax melts in each set.",
    details: ["5 pcs per set.", "Much bigger in size than our other wax melts."],
    images: ["/images/products/sos-024-pumpkins.jpg", "/images/products/sos-024-bat-skull.jpg"],
  },
  {
    code: "SOS-017",
    slug: "the-floating-peony",
    name: "The Floating Peony",
    category: "other",
    retail: { amount: 300, unit: "set" },
    bulk: { amount: 90, unit: "piece" },
    moq: { qty: 50, unit: "piece" },
    customizable: true,
    fragrance: "Mixed",
    weight: "70 gms",
    container: CONTAINERS.floatingSet,
    description:
      "A beautifully handcrafted, multi-layered floral candle featuring intricate rose-inspired petals, adding an elegant and luxurious touch to any space. Perfect for festive décor, special occasions, and thoughtful gifting. Available in customizable colors and fragrances. The color shown in the image is for reference purposes only.",
    details: ["Set of 2 candles."],
    images: ["/images/products/sos-015-peony.jpg"],
  },
  {
    code: "SOS-018",
    slug: "the-floating-snowflake",
    name: "The Floating Snowflake",
    category: "other",
    retail: { amount: 300, unit: "set" },
    bulk: { amount: 90, unit: "piece" },
    moq: { qty: 50, unit: "piece" },
    customizable: true,
    fragrance: "Mixed",
    weight: "76 gms per candle",
    container: CONTAINERS.floatingSet,
    description:
      "An intricately handcrafted floral candle in a Snowflake Design set of 2 featuring beautiful mandala-inspired detailing and layered designs, perfect for adding an artistic and elegant touch to your home décor or gifting collection. Colors and fragrances can be customized as per your preference. The colors shown in the image are for reference purposes only.",
    details: ["Set of 2 candles."],
    images: ["/images/products/sos-016-snowflake.jpg"],
  },
  {
    code: "SOS-019",
    slug: "skull-wax-melts",
    name: "Skull Wax Melts",
    category: "wax-melt",
    retail: { amount: 180, unit: "pack" },
    bulk: { amount: 70, unit: "pack" },
    moq: { qty: 50, unit: "pack" },
    customizable: false,
    fragrance: "Mixed",
    weight: "100 gms",
    container: CONTAINERS.waxMeltPack,
    description:
      "A little scare, a beautiful fragrance, and a touch of spook. Not all things spooky have to be scary! Our black & ivory Skull Wax Melts are here to add a wickedly beautiful touch to your Halloween celebrations.",
    // Client, 13 Dec 2026: the front of the packet is the thumbnail.
    images: ["/images/products/sos-023-skull.jpg"],
  },
  {
    code: "SOS-020",
    slug: "pillar-candle",
    name: "Pillar Candle",
    // Client, 13 Dec 2026: only under Other Candles.
    category: "other",
    retail: { amount: 250, unit: "piece" },
    bulk: { amount: 100, unit: "piece" },
    moq: { qty: 10, unit: "piece" },
    customizable: true,
    fragrance: "Mixed",
    weight: "70 gms",
    container: CONTAINERS.pillar,
    description:
      "A uniquely handcrafted honeycomb textured pillar candle featuring an eye-catching honeycomb-inspired geometric texture, adding a contemporary and artistic touch to your home décor. Perfect for festive styling, statement décor, and elegant gifting. Colors and fragrances can be customized as per your preference. The colors shown in the image are for reference purposes only.",
    images: ["/images/products/sos-017-red-white.jpg", "/images/products/sos-017-orange-red.jpg"],
  },
  {
    code: "SOS-021",
    slug: "diya-set-of-6",
    name: "Diya Set of 6",
    category: "diya",
    retail: { amount: 320, unit: "box" },
    bulk: { amount: 250, unit: "box" },
    moq: { qty: 50, unit: "box" },
    customizable: true,
    festive: true,
    fragrance: "Mixed",
    container: CONTAINERS.diyaBox,
    description:
      "Add a charming touch to your celebrations with these handcrafted decorative wax diyas, featuring intricate terracotta-style detailing and beautiful pink floral accents. Perfect for festive décor, pooja ceremonies and thoughtful gifting, bringing warmth and elegance to every occasion.",
    details: ["6 pcs per box."],
    images: ["/images/products/sos-018-blue.jpg", "/images/products/sos-018-pink.jpg"],
  },
  {
    code: "SOS-022",
    slug: "mini-bubble-pack-of-4",
    name: "Mini Bubble Pack of 4",
    // Client, 9 Dec 2026: Mini Bubble goes under Other Candles (it is also listed with the decorative designs).
    category: "other",
    retail: { amount: 320, unit: "box" },
    bulk: { amount: 250, unit: "box" },
    moq: { qty: 50, unit: "box" },
    customizable: true,
    fragrance: "Mixed",
    container: CONTAINERS.miniBubble,
    description:
      "A charming set of handcrafted bubble flower candles featuring a playful, sculptural design with smooth, rounded petals. Perfect for adding a modern, aesthetic touch to your décor or as a unique gifting option. Colors and fragrances can be customized as per your preference. The colors shown in the image are for reference purposes only.",
    details: ["4 pcs per pack."],
    // Photo from the client's own Instagram post. Client, 15 Dec 2026: the post is old, use it only for the
    // picture (so it is not linked), and the product is a set of 4 only.
    images: ["/images/products/sos-022-mini-bubble.jpg"],
  },
  // ---- Not in the catalogue. Added from the client's WhatsApp messages, December 2026. ----
  woodenBowl("SOS-023", "wooden-bowl-candle-pink-roses", "/images/products/sos-028-pink.jpg"),
  woodenBowl("SOS-024", "wooden-bowl-candle-yellow-roses", "/images/products/sos-029-yellow.jpg"),
  woodenBowl("SOS-025", "wooden-bowl-candle-orange-roses", "/images/products/sos-030-orange.jpg"),
  woodenBowl("SOS-026", "wooden-bowl-candle-ivory-roses", "/images/products/sos-031-ivory.jpg"),
  {
    code: "SOS-027",
    // Client, 15 Dec 2026: this design (first sent as "Christmas Boat") is the Christmas Village.
    slug: "christmas-village",
    name: "Christmas Village",
    category: "diya",
    retail: { amount: 1250, unit: "piece" },
    festive: true,
    customizable: false,
    container: CONTAINERS.woodenRound,
    description:
      "Bring the magic of Christmas into your home with our beautifully handcrafted Christmas Village, a charming festive creation inspired by the warmth and joy of the holiday season. Featuring adorable little Christmas houses, festive trees, Santa-inspired details and seasonal elements, this piece captures the enchanting spirit of a Christmas village.\n\nPart of our exclusive Christmas Festive Picks, it makes a delightful addition to your Christmas décor and a thoughtful gifting choice for the season. A little piece of Christmas magic, handcrafted with love by Shades of Soy!",
    images: [
      "/images/products/sos-020-boat-1.jpg",
      "/images/products/sos-020-boat-2.jpg",
      "/images/products/sos-020-boat-3.jpg",
      "/images/products/sos-020-boat-4.jpg",
      "/images/products/sos-020-boat-5.jpg",
    ],
  },
  {
    code: "SOS-028",
    // Client, 15 Dec 2026: the wooden bowl design. The glass bowl is its own product (SOS-032).
    slug: "christmas-wonderland",
    name: "Christmas Wonderland",
    category: "diya",
    retail: { amount: 750, unit: "bowl" },
    festive: true,
    customizable: false,
    container: CONTAINERS.woodenRect,
    description:
      "Bring home the magic of Christmas with our enchanting Christmas Wonderland Candle Centrepiece. Beautifully handcrafted in a rustic wooden-finish bowl, this festive creation features a stunning Christmas tree, adorable Santa-inspired details, miniature gift boxes and delicate floral accents, all brought together in a charming Christmas village setting.\n\nPerfect as a statement décor piece for your Christmas table, festive celebrations or as a unique gifting option for your loved ones. This creation captures the warmth, joy and sparkle of the holiday season.\n\nA little Christmas wonder, handcrafted with love by Shades of Soy!",
    images: [
      "/images/products/sos-021-wooden-1.jpg",
      "/images/products/sos-021-wooden-2.jpg",
      "/images/products/sos-021-wooden-3.jpg",
      "/images/products/sos-021-wooden-4.jpg",
      "/images/products/sos-021-wooden-5.jpg",
    ],
  },
  {
    code: "SOS-029",
    slug: "christmas-tree-candle",
    name: "Christmas Tree Candles",
    category: "diya",
    retail: { amount: 250, unit: "piece" },
    festive: true,
    customizable: false,
    container: "Freestanding Christmas tree candle",
    description:
      "Add a touch of festive magic to your celebrations with our beautifully handcrafted Christmas Tree Candles. Inspired by the charm of Christmas evergreens, these intricately layered tree-shaped candles bring warmth, elegance and a cosy holiday feel to any space.\n\nAvailable in beautiful festive shades and artistic colour combinations, they make a perfect addition to your Christmas décor, festive tablescapes and thoughtful holiday gifting.\n\nHandcrafted with love by Shades of Soy – making your Christmas a little more magical, one candle at a time!",
    images: [
      "/images/products/sos-022-trees.jpg",
      "/images/products/sos-022-ivory.jpg",
      "/images/products/sos-022-green.jpg",
      "/images/products/sos-022-wide.jpg",
    ],
  },
  {
    code: "SOS-030",
    slug: "rose-bud-candle",
    name: "Rose Bud Candle",
    category: "other",
    retail: { amount: 250, unit: "piece" },
    // Client, 15 Dec 2026: Rose Bud can be customized (the Halloween Hamper cannot).
    customizable: true,
    fragrance: "Mixed",
    container: CONTAINERS.roseBud,
    // Written from the photo for the site (15 Dec 2026); to be replaced if the client sends her own text.
    description:
      "A single rose bud, sculpted petal by petal and hand-poured with natural soy wax. Elegant on its own or as a sweet little gift for someone you love. The colour can be customized to suit your occasion or theme.\n\nA little bloom of warmth, handcrafted with love by Shades of Soy!",
    images: ["/images/products/sos-026-rose-bud.jpg"],
  },
  {
    code: "SOS-033",
    slug: "evil-eye-hanging-add-on",
    name: "Evil Eye Hanging (Add-on)",
    category: "add-on",
    retail: { amount: 250, unit: "piece" },
    customizable: false,
    container: CONTAINERS.addOn,
    description:
      "A decorative evil-eye hanging add-on for your gift box. Add this piece to make your gifting setup more festive and complete.",
    // Client, 17 Dec 2026: add-on price fixed at 250 per piece.
    images: [],
  },
  {
    ...surpriseJarVariant("SOS-034", "surprise-jar-02", "Surprise Jar 02", "/images/products/sos-034-surprise-coffee-label.jpg"),
    container: CONTAINERS.surpriseJar,
    // Client, 16 Dec 2026: Signature / Classic / Mocha views are one candle, shown as gallery photos.
    images: [
      "/images/products/sos-034-surprise-coffee-label.jpg",
      "/images/products/sos-039-surprise-coffee-back.jpg",
      "/images/products/sos-040-surprise-coffee-top.jpg",
    ],
  },
  {
    ...surpriseJarVariant("SOS-036", "surprise-jar-03", "Surprise Jar 03", "/images/products/sos-036-surprise-berry-label.jpg"),
    fragrance: "Cherry Blossom",
    container: CONTAINERS.surpriseJar,
    // Client, 16 Dec 2026: Berry Delight is one candle, with label/glass/top as gallery photos (not separate products).
    images: [
      "/images/products/sos-036-surprise-berry-label.jpg",
      "/images/products/sos-037-surprise-berry-glass.jpg",
      "/images/products/sos-038-surprise-berry-top.jpg",
    ],
  },
  {
    ...surpriseJarVariant("SOS-041", "surprise-jar-04", "Surprise Jar 04", "/images/products/sos-041-surprise-jar-label.jpg"),
    container: CONTAINERS.surpriseJar,
    images: [
      "/images/products/sos-041-surprise-jar-label.jpg",
      "/images/products/sos-041-surprise-jar-wave.jpg",
    ],
  },
  {
    code: "SOS-031",
    slug: "halloween-hamper",
    name: "Halloween Hamper",
    category: "diya",
    retail: { amount: 650, unit: "hamper" },
    festive: true,
    customizable: false,
    container: CONTAINERS.hamper,
    description: "Includes 1 pumpkin candle and 2 big bubble candles.",
    images: ["/images/products/sos-027-hamper.jpg"],
  },
  {
    code: "SOS-032",
    slug: "christmas-village-glass-bowl",
    name: "Christmas Village Glass Bowl",
    category: "diya",
    retail: { amount: 1950, unit: "piece" },
    festive: true,
    customizable: false,
    container: CONTAINERS.glassBowl,
    description:
      "Bring the magic of a winter wonderland into your home with our enchanting Christmas Village Glass Bowl Candle. Beautifully handcrafted in an elegant glass bowl, this festive creation features an adorable miniature Christmas village, complete with charming little houses, Christmas trees, gift boxes and delicate seasonal details.\n\nEvery element is thoughtfully designed to create a magical festive landscape, making it a stunning statement piece for your Christmas décor. Perfect for festive table styling, cosy celebrations and unique Christmas gifting.\n\nA little winter wonderland, beautifully handcrafted with love by Shades of Soy!",
    images: [
      "/images/products/sos-021-glass-1.jpg",
      "/images/products/sos-021-glass-3.jpg",
      "/images/products/sos-021-glass-2.jpg",
    ],
  },
];

export const getProductByCode = (code: string) => products.find((p) => p.code === code);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getRelated = (p: Product, n = 4) =>
  products.filter((x) => x.category === p.category && x.code !== p.code).slice(0, n);
