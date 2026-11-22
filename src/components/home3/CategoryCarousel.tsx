import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { CategoryIcon } from "@/components/svg/CategoryIcon";
import { SnapRow } from "@/components/home2/SnapRow";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import type { CategoryId } from "@/types/product";

// A representative real photo per category. Categories with no catalogue photo get a placeholder.
const photos: Partial<Record<CategoryId, string>> = {
  jar: "/images/products/sos-007.jpg",
  decorative: "/images/products/sos-009.jpg",
  custom: "/images/products/sos-002.jpg",
};

export function CategoryCarousel() {
  return (
    <section className="section bg-ivory" aria-labelledby="c3-h">
      <div className="container-x">
        <Reveal className="max-w-xl">
          <p className="eyebrow">Browse</p>
          <h2 id="c3-h" className="h2 mt-4 text-forest">Shop by category</h2>
        </Reveal>
        <div className="mt-4">
          <SnapRow>
            {categories.map((c) => {
              const n = products.filter((p) => p.category === c.id).length;
              const src = photos[c.id];
              return (
                <Link
                  key={c.id}
                  href={`/shop?category=${c.id}`}
                  className="group block w-[46%] shrink-0 snap-start sm:w-[230px] lg:w-[calc((100%-80px)/6)]"
                >
                  <div className="hairline relative aspect-[4/5] overflow-hidden bg-[#ece5d3]">
                    {src ? (
                      <Image
                        src={src}
                        alt={`${c.label} by Shades of Soy`}
                        fill
                        sizes="(min-width:1024px) 16vw, 46vw"
                        className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
                      />
                    ) : (
                      <div className="grid h-full place-items-center text-center">
                        <div>
                          <CategoryIcon id={c.id} className="mx-auto h-14 w-14 text-gold-deep opacity-80" />
                          <p className="mt-3 text-[0.6rem] tracking-[0.26em] text-gold-deep uppercase">Photo coming soon</p>
                        </div>
                      </div>
                    )}
                    <span className="absolute inset-0 bg-forest-deep/0 transition-colors duration-500 group-hover:bg-forest-deep/20" aria-hidden />
                  </div>
                  <p className="mt-4 text-center text-[0.78rem] tracking-[0.2em] text-forest uppercase">{c.label}</p>
                  <p className="mt-1 text-center text-[0.65rem] tracking-[0.22em] text-gold-deep uppercase">
                    {n} {n === 1 ? "design" : "designs"}
                  </p>
                </Link>
              );
            })}
          </SnapRow>
        </div>
      </div>
    </section>
  );
}
