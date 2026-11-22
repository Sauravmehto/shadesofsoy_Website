import { Reveal } from "@/components/motion/Reveal";
import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/data/products";
import { SnapRow } from "./SnapRow";

export function DesignShowcase() {
  // Designs that have real photography, in catalogue order.
  const items = products.filter((p) => p.images.length > 0);
  return (
    <section className="section bg-ivory" aria-labelledby="show-h">
      <div className="container-x">
        <Reveal className="max-w-xl">
          <p className="eyebrow">Handpicked designs</p>
          <h2 id="show-h" className="h2 mt-4 text-forest">Swipe through the collection</h2>
        </Reveal>
        <div className="mt-6">
          <SnapRow>
            {items.map((p, i) => (
              <div key={p.code} className="w-[72%] shrink-0 snap-start sm:w-[300px] lg:w-[320px]">
                <ProductCard product={p} priority={i < 3} />
              </div>
            ))}
          </SnapRow>
        </div>
      </div>
    </section>
  );
}
