import { ArrowUpRight } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ProductImage } from "@/components/product/ProductImage";
import { site } from "@/config/site";
import { products } from "@/data/products";

/** Only products with a real Instagram post link from the catalogue — nothing fabricated. */
export function InstagramGallery() {
  const posts = products.filter((p) => p.instagramUrl).slice(0, 6);
  return (
    <section className="section bg-ivory" aria-labelledby="ig-h">
      <div className="container-x">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="eyebrow">Instagram</p>
          <h2 id="ig-h" className="h2 mt-4 text-forest">@{site.instagram.handle}</h2>
          <p className="mt-3 text-sm text-charcoal/70">See our latest creations and more design ideas.</p>
        </Reveal>
        <Stagger className="mt-12 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {posts.map((p) => (
            <StaggerItem key={p.code}>
              <a
                href={p.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${p.name} on Instagram`}
                className="group relative block aspect-square overflow-hidden hairline"
              >
                <ProductImage product={p} sizes="(min-width:1024px) 16vw, 33vw" className="!aspect-auto h-full" />
                <span className="absolute inset-0 grid place-items-center bg-forest-deep/70 text-gold-light opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <ArrowUpRight size={26} aria-hidden />
                </span>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-10 text-center">
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline-forest">
            Follow @{site.instagram.handle}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
