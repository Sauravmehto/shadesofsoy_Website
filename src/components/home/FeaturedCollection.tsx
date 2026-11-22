import Link from "next/link";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { GoldDivider } from "@/components/svg/GoldDivider";
import { ProductCard } from "@/components/product/ProductCard";
import { getFeatured } from "@/data/products";

export function FeaturedCollection() {
  const items = getFeatured();
  return (
    <section className="section bg-ivory pt-0" aria-labelledby="featured-h">
      <div className="container-x">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="eyebrow">Featured</p>
          <h2 id="featured-h" className="h2 mt-4 text-forest">Featured Collection</h2>
          <GoldDivider className="mt-6" />
        </Reveal>
        <Stagger className="mt-14 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
          {items.map((p, i) => (
            <StaggerItem key={p.code}>
              <ProductCard product={p} priority={i < 2} />
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-12 text-center">
          <Link href="/shop" className="btn btn-outline-forest">View the full collection</Link>
        </Reveal>
      </div>
    </section>
  );
}
