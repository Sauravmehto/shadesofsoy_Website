import Image from "next/image";
import Link from "next/link";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { CategoryIcon } from "@/components/svg/CategoryIcon";
import { shopCategories } from "@/data/categories";
import { products } from "@/data/products";

export function CategoryTiles() {
  return (
    <section className="section bg-ivory" aria-labelledby="cat-h">
      <div className="container-x">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="eyebrow">Browse</p>
          <h2 id="cat-h" className="h2 mt-4 text-forest">Shop by Category</h2>
        </Reveal>
        <Stagger className="mt-12 flex flex-wrap justify-center gap-x-3 gap-y-8 sm:gap-x-5">
          {shopCategories.map((c) => {
            const items = c.match ? products.filter(c.match) : [];
            const count = items.length;
            const sub = c.soon || (count > 0 && items.every((p) => p.launchingSoon))
              ? "Launching soon"
              : c.match
                ? `${count} ${count === 1 ? "design" : "designs"}`
                : c.blurb;
            return (
              <StaggerItem
                key={c.id}
                className="w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.84rem)] lg:w-[calc(25%-0.94rem)]"
              >
                <Link href={c.href} className="group block text-center" data-testid="category-tile">
                  <div className="hairline relative aspect-[4/5] overflow-hidden bg-champagne">
                    {c.image ? (
                      <Image
                        src={c.image}
                        alt=""
                        fill
                        sizes="(min-width:1024px) 25vw, 50vw"
                        className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
                      />
                    ) : (
                      <div className="grid h-full place-items-center">
                        <div>
                          <CategoryIcon id={c.icon} className="mx-auto h-16 w-16 text-gold-deep" />
                          <p className="mt-3 text-[0.6rem] tracking-[0.18em] text-gold-deep uppercase">
                            {c.soon ? "Launching soon" : "Photo coming soon"}
                          </p>
                        </div>
                      </div>
                    )}
                    <span className="absolute inset-0 bg-forest-deep/0 transition-colors duration-500 group-hover:bg-forest-deep/20" aria-hidden />
                  </div>
                  <h3 className="mt-4 text-[1.35rem] leading-tight text-forest sm:text-[1.55rem]">{c.label}</h3>
                  <p className="mt-1 text-[0.62rem] tracking-[0.18em] text-gold-deep uppercase">{sub}</p>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
