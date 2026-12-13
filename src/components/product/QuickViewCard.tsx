"use client";

import Link from "next/link";
import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Eye, X } from "lucide-react";
import { categoryLabel } from "@/data/categories";
import type { Product } from "@/types/product";
import { PriceBlock } from "./PriceBlock";
import { ProductCard } from "./ProductCard";
import { ProductEnquiry } from "./ProductEnquiry";
import { ProductImage } from "./ProductImage";

/**
 * Standard product card plus a "Quick view" popup: photo, price, add to cart and WhatsApp enquiry —
 * without leaving the page.
 */
export function QuickViewCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative h-full">
      <ProductCard product={product} priority={priority} />

      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Trigger
          aria-label={`Quick view: ${product.name}`}
          className={`absolute right-3 z-10 grid h-10 w-10 place-items-center bg-ivory/95 text-forest shadow-soft transition-colors hover:bg-gold hover:text-forest-deep ${
            product.launchingSoon ? "top-12" : "top-3" /* keeps clear of the "Launching Soon" badge */
          }`}
        >
          <Eye size={18} aria-hidden />
        </Dialog.Trigger>

        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-[2px]" />
          <Dialog.Content
            aria-describedby={undefined}
            className="fixed inset-x-0 bottom-0 z-[90] max-h-[92vh] overflow-y-auto bg-ivory shadow-2xl outline-none md:inset-auto md:top-1/2 md:left-1/2 md:max-h-[88vh] md:w-[min(960px,92vw)] md:-translate-x-1/2 md:-translate-y-1/2"
          >
            <Dialog.Close
              className="absolute top-3 right-3 z-10 grid h-11 w-11 place-items-center bg-forest-deep text-gold-light"
              aria-label="Close quick view"
            >
              <X size={20} />
            </Dialog.Close>

            <div className="grid md:grid-cols-[0.9fr_1.1fr]">
              <div className="hairline m-5 mb-0 self-start md:m-6 md:mr-0">
                <ProductImage product={product} sizes="(min-width:768px) 420px, 90vw" />
              </div>

              <div className="space-y-5 p-5 md:p-8">
                <div>
                  <p className="eyebrow">{product.code}</p>
                  <Dialog.Title className="mt-2 font-heading text-[2rem] leading-tight text-forest">
                    {product.name}
                  </Dialog.Title>
                  <p className="mt-1 text-sm text-charcoal/70">
                    {categoryLabel(product.category)} ·{" "}
                    {product.customizable ? "Customization available" : "Customization not available"}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-charcoal/80">
                  {product.description ?? "Full product details are coming soon. Message us on WhatsApp for more information."}
                </p>

                <PriceBlock product={product} />
                <ProductEnquiry product={product} onAdded={() => setOpen(false)} />

                <Link
                  href={`/shop/${product.slug}`}
                  className="link-sweep inline-block pb-1 text-[0.72rem] tracking-[0.14em] text-forest uppercase"
                >
                  View full details →
                </Link>
              </div>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
