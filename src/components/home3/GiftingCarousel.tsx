import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { SnapRow } from "@/components/home2/SnapRow";
import { getProduct } from "@/data/products";
import { QuickViewCard } from "./QuickViewCard";

// Named "Popular for gifting" (not "Bestsellers"): the catalogue does not say which designs sell best.
const slugs = [
  "golden-urli-bowl-candle",
  "the-glass-garden-bowl-candle",
  "daisy-blossom-jar",
  "surprise-jar",
  "lavender-wellness-amber-jar",
  "heart-garden-wooden-candle",
  "coffee-at-its-best-amber-jar",
  "the-wooden-bowl-candle",
];

export function GiftingCarousel() {
  const items = slugs.map(getProduct).filter((p) => !!p);
  return (
    <section className="section bg-ivory" aria-labelledby="pg-h">
      <div className="container-x">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <p className="eyebrow">Gifting favourites</p>
            <h2 id="pg-h" className="h2 mt-4 text-forest">Popular for gifting</h2>
          </div>
          <Link href="/shop" className="btn btn-outline-forest">View all</Link>
        </Reveal>
        <div className="mt-4">
          <SnapRow>
            {items.map((p) =>
              p ? (
                <div key={p.code} className="w-[72%] shrink-0 snap-start sm:w-[300px] lg:w-[calc((100%-48px)/4)]">
                  <QuickViewCard product={p} />
                </div>
              ) : null,
            )}
          </SnapRow>
        </div>
      </div>
    </section>
  );
}
