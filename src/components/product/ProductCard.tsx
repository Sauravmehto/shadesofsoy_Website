import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { categoryLabel } from "@/data/categories";
import { productQuickLink } from "@/lib/whatsapp";
import type { Product } from "@/types/product";
import { isBuyable } from "@/types/product";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { PriceBlock } from "./PriceBlock";
import { ProductImage } from "./ProductImage";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  return (
    <article className="group flex h-full flex-col bg-white/60 hairline transition-shadow duration-500 hover:shadow-soft">
      {/* Image link duplicates the title link below, so it is hidden from keyboard/AT users. */}
      <Link href={`/shop/${product.slug}`} className="relative block" aria-hidden="true" tabIndex={-1}>
        <div style={{ viewTransitionName: `p-${product.code}` }}>
          <ProductImage product={product} priority={priority} />
        </div>
        <span
          className="absolute inset-0 bg-forest-deep/0 transition-colors duration-500 group-hover:bg-forest-deep/20"
          aria-hidden="true"
        />
        {product.launchingSoon && (
          <span className="absolute top-3 right-3 bg-gold px-2.5 py-1 text-[0.58rem] tracking-[0.22em] text-forest-deep uppercase" data-testid="launching-soon-badge">
            Launching Soon
          </span>
        )}
        {product.customizable && (
          <span className="absolute top-3 left-3 bg-forest px-2.5 py-1 text-[0.58rem] tracking-[0.22em] text-gold-light uppercase">
            Customizable
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="eyebrow !text-[0.62rem]">{product.code}</p>
        <h3 className="mt-1.5 text-[1.3rem] leading-tight text-forest sm:text-[1.45rem]">
          <Link href={`/shop/${product.slug}`} className="hover:text-forest-deep">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 mb-4 text-xs text-charcoal/70">{categoryLabel(product.category)}</p>

        <div className="mt-auto">
          <PriceBlock product={product} compact />
          {isBuyable(product) ? (
            <AddToCartButton product={product} className="mt-4 w-full" />
          ) : (
            <button type="button" disabled className="btn btn-forest mt-4 w-full cursor-not-allowed !px-3 !text-[0.66rem] opacity-60">
              {product.launchingSoon ? "Launching Soon" : "Price on request"}
            </button>
          )}
          <div className="mt-2 flex gap-2">
            <Link href={`/shop/${product.slug}`} className="btn btn-outline-forest flex-1 !px-3 !text-[0.66rem]">
              View
            </Link>
            {!product.launchingSoon && (
            <a
              href={productQuickLink(product)}
              target="_blank"
              rel="noopener noreferrer"
              className="grid min-h-[46px] w-12 shrink-0 place-items-center border border-forest text-forest transition-colors hover:bg-forest hover:text-ivory"
              aria-label={`Ask about ${product.name} on WhatsApp`}
              title="Ask on WhatsApp"
            >
              <MessageCircle size={17} aria-hidden />
            </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
