"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Expand, X } from "lucide-react";
import type { Product } from "@/types/product";
import { ProductImage } from "./ProductImage";

export function ProductGallery({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const swipeStartX = useRef<number | null>(null);
  const has = product.images.length > 0;
  const canSwipe = product.images.length > 1;
  const last = product.images.length - 1;
  const designCodeFromIndex = (i: number) => {
    const full = product.variantCodes?.[i];
    if (full) return full;
    const fromData = product.imageCodes?.[i];
    if (fromData) return `${product.code}-${fromData}`;
    return `${product.code}-${String(i + 1).padStart(2, "0")}`;
  };
  const activeDesignCode = canSwipe ? designCodeFromIndex(active) : product.code;
  const activeDesignName = canSwipe ? product.variantNames?.[active] ?? null : null;
  const go = (delta: number) =>
    setActive((cur) => {
      if (!canSwipe) return cur;
      const next = cur + delta;
      if (next < 0) return last;
      if (next > last) return 0;
      return next;
    });

  return (
    <div>
      <div
        className="relative touch-pan-y"
        style={{ viewTransitionName: `p-${product.code}` }}
        onTouchStart={(e) => {
          if (!canSwipe) return;
          const x = e.touches[0]?.clientX;
          if (x === undefined) return;
          swipeStartX.current = x;
        }}
        onTouchEnd={(e) => {
          if (!canSwipe) return;
          const start = swipeStartX.current;
          swipeStartX.current = null;
          if (start === null) return;
          const end = e.changedTouches[0]?.clientX;
          if (end === undefined) return;
          const dx = end - start;
          if (Math.abs(dx) < 40) return;
          go(dx < 0 ? 1 : -1);
        }}
      >
        <div className="group hairline">
          <ProductImage product={product} index={active} priority sizes="(min-width:1024px) 50vw, 100vw" />
        </div>
        <div className="absolute left-3 bottom-3 max-w-[80%] bg-forest-deep/88 px-2.5 py-1 text-gold-light">
          <p className="text-[0.62rem] tracking-[0.16em] uppercase">{activeDesignCode}</p>
          {activeDesignName ? <p className="mt-0.5 text-[0.68rem] leading-tight">{activeDesignName}</p> : null}
        </div>

        {has && (
          <Dialog.Root>
            <Dialog.Trigger
              className="absolute right-3 bottom-3 grid h-11 w-11 place-items-center bg-forest-deep/85 text-gold-light transition hover:bg-gold hover:text-forest-deep"
              aria-label="Expand image"
            >
              <Expand size={18} />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-[80] bg-black/85" />
              <Dialog.Content
                className="fixed inset-4 z-[90] grid place-items-center sm:inset-10"
                aria-describedby={undefined}
              >
                <Dialog.Title className="sr-only">{product.name} — enlarged photo</Dialog.Title>
                <div className="relative h-full w-full">
                  <Image
                    src={product.images[active]}
                    alt={`${product.name} (${activeDesignCode}) enlarged`}
                    fill
                    sizes="100vw"
                    quality={90}
                    className="object-contain"
                  />
                </div>
                <Dialog.Close
                  className="absolute top-0 right-0 grid h-12 w-12 place-items-center bg-forest-deep text-gold-light"
                  aria-label="Close"
                >
                  <X size={22} />
                </Dialog.Close>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        )}

        {canSwipe && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="absolute top-1/2 left-3 grid h-10 w-10 -translate-y-1/2 place-items-center bg-forest-deep/78 text-gold-light transition hover:bg-gold hover:text-forest-deep"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photo"
              className="absolute top-1/2 right-3 grid h-10 w-10 -translate-y-1/2 place-items-center bg-forest-deep/78 text-gold-light transition hover:bg-gold hover:text-forest-deep"
            >
              ›
            </button>
          </>
        )}
      </div>

      {product.images.length > 1 && (
        <ul className="mt-3 grid grid-cols-5 gap-2" aria-label="Product photos">
          {product.images.map((src, i) => (
            <li key={src}>
              <button
                onClick={() => setActive(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === active}
                className={`relative block aspect-square w-full overflow-hidden border ${
                  i === active ? "border-gold" : "border-forest/20 opacity-70 hover:opacity-100"
                }`}
              >
                <Image src={src} alt="" fill sizes="96px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
