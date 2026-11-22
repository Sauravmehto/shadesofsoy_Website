import Link from "next/link";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { CategoryIcon } from "@/components/svg/CategoryIcon";
import { categories } from "@/data/categories";
import { products } from "@/data/products";

export function CategoryTiles() {
  return (
    <section className="section bg-[#ece5d3]" aria-labelledby="cat-h">
      <div className="container-x">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="eyebrow">Browse</p>
          <h2 id="cat-h" className="h2 mt-4 text-forest">Shop by Category</h2>
        </Reveal>
        <Stagger className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {categories.map((c) => {
            const n = products.filter((p) => p.category === c.id).length;
            return (
              <StaggerItem key={c.id}>
                <Link
                  href={`/shop?category=${c.id}`}
                  className="group relative flex h-full min-h-[200px] flex-col items-center justify-center bg-ivory px-4 py-10 text-center hairline transition-all duration-500 hover:-translate-y-1 hover:bg-forest hover:text-ivory"
                >
                  <CategoryIcon
                    id={c.id}
                    className="h-14 w-14 text-gold transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110"
                  />
                  <h3 className="mt-5 text-[1.5rem] text-forest transition-colors group-hover:text-gold-light">
                    {c.label}
                  </h3>
                  <p className="mt-1 hidden max-w-[16rem] text-sm text-charcoal/65 transition-colors group-hover:text-ivory/75 sm:block">
                    {c.blurb}
                  </p>
                  <p className="mt-3 text-[0.65rem] tracking-[0.24em] text-gold-deep uppercase transition-colors group-hover:text-gold-light">
                    {n} {n === 1 ? "design" : "designs"}
                  </p>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
