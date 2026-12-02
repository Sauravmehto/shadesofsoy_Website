"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ShoppingBag, X } from "lucide-react";
import { site } from "@/config/site";
import { useCart } from "@/lib/cart";
import { formatAmount } from "@/lib/format";
import { CartLines } from "./CartLines";

export function CartDrawer() {
  const { isOpen, openCart, closeCart, lines, count, subtotal } = useCart();
  const pathname = usePathname();

  useEffect(() => closeCart(), [pathname, closeCart]);

  return (
    <Dialog.Root open={isOpen} onOpenChange={(o) => (o ? openCart() : closeCart())}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[95] bg-black/60 backdrop-blur-[2px]" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed top-0 right-0 bottom-0 z-[96] flex w-[min(100vw,440px)] flex-col bg-ivory shadow-2xl outline-none"
        >
          <div className="flex items-center justify-between bg-forest px-5 py-4 text-ivory">
            <Dialog.Title className="font-heading text-2xl">Your cart ({count})</Dialog.Title>
            <Dialog.Close className="grid h-10 w-10 place-items-center text-gold-light" aria-label="Close cart">
              <X size={20} />
            </Dialog.Close>
          </div>

          {lines.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
              <ShoppingBag size={40} strokeWidth={1.1} className="text-gold-deep" aria-hidden />
              <p className="mt-4 font-heading text-2xl text-forest">Your cart is empty</p>
              <Link href="/shop" onClick={closeCart} className="btn btn-forest mt-6">Browse the collection</Link>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto px-5">
                <CartLines onNavigate={closeCart} />
              </div>
              <div className="border-t border-gold/50 bg-champagne/50 px-5 py-5">
                <p className="flex items-baseline justify-between">
                  <span className="eyebrow">Subtotal (retail)</span>
                  <span className="font-heading text-3xl text-forest">{formatAmount(subtotal)}</span>
                </p>
                <p className="mt-1 text-xs text-charcoal/75">
                  Subtotal {site.deliveryChargeNote}. Delivery: {site.delivery.toLowerCase()}.
                </p>
                <Link href="/cart" onClick={closeCart} className="btn btn-forest mt-4 w-full">Checkout</Link>
                <button onClick={closeCart} className="link-sweep mx-auto mt-3 block pb-0.5 text-xs text-forest">
                  Continue shopping
                </button>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
