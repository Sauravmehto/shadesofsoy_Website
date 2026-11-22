import Link from "next/link";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ProductImage } from "@/components/product/ProductImage";
import { getProduct } from "@/data/products";

const picks = [
  { slug: "daisy-blossom-jar", label: "Decorative floral candles", span: "" },
  { slug: "golden-urli-bowl-candle", label: "Bowl candles", span: "lg:mt-14" },
  { slug: "lavender-wellness-amber-jar", label: "Jar candles", span: "" },
  { slug: "surprise-jar", label: "Personalized creations", span: "lg:mt-14" },
] as const;

export function SignatureCreations() {
  return (
    <section className="section bg-ivory" aria-labelledby="sig-h">
      <div className="container-x">
        <Reveal className="max-w-xl">
          <p className="eyebrow">Signature creations</p>
          <h2 id="sig-h" className="h2 mt-4 text-forest">Made by hand, made to be noticed.</h2>
        </Reveal>
        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {picks.map(({ slug, label, span }) => {
            const p = getProduct(slug);
            if (!p) return null;
            return (
              <StaggerItem key={slug} className={span}>
                <Link
                  href={`/shop/${p.slug}`}
                  className="group relative block h-full overflow-hidden hairline"
                >
                  <ProductImage product={p} sizes="(min-width:1024px) 25vw, 50vw" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-deep/90 to-transparent p-5 pt-16 text-ivory">
                    <p className="eyebrow !text-gold-light">{label}</p>
                    <p className="mt-1 font-heading text-2xl">{p.name}</p>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
