"use client";

import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";
import type { Product } from "@/types/product";

/** One-tap retail add used on product cards. */
export function AddToCartButton({ product, className = "" }: { product: Product; className?: string }) {
  const { add, openCart } = useCart();
  return (
    <button
      type="button"
      onClick={() => {
        add(product.code, 1);
        openCart();
      }}
      aria-label={`Add to cart: ${product.name}`}
      className={`btn btn-forest !px-3 !text-[0.66rem] ${className}`}
    >
      <ShoppingBag size={14} aria-hidden /> Add to cart
    </button>
  );
}
