"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Minus, Plus, MessageCircle, ShoppingBag } from "lucide-react";
import { site } from "@/config/site";
import { useCart } from "@/lib/cart";
import { unitLabel } from "@/lib/format";
import { buildProductMessage, waLink } from "@/lib/whatsapp";
import { isBuyable, type Product } from "@/types/product";

/** Retail only: add to cart, or ask on WhatsApp. Bulk orders are handled on the Bulk Orders page. */
export function ProductEnquiry({ product, onAdded }: { product: Product; onAdded?: () => void }) {
  const { add, openCart } = useCart();
  const [qty, setQty] = useState(1);
  const [custom, setCustom] = useState(false);

  if (product.launchingSoon)
    return (
      <div className="space-y-3 border border-gold/40 bg-white/50 p-5 sm:p-6" data-testid="launching-soon-note">
        <button type="button" disabled className="btn btn-forest w-full cursor-not-allowed opacity-60">
          Launching Soon
        </button>
        <p className="text-center text-xs text-charcoal/70">This design is not available to order yet.</p>
      </div>
    );

  const href = waLink(buildProductMessage(product, { quantity: qty, customization: custom }));
  const unit = product.retail?.unit ?? "piece";

  if (!isBuyable(product))
    return (
      <div className="space-y-3 border border-gold/40 bg-white/50 p-5 sm:p-6">
        <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-outline-forest w-full">
          <MessageCircle size={16} aria-hidden /> Ask on WhatsApp
        </a>
        <p className="text-center text-xs text-charcoal/70">Price on request. Message us on WhatsApp for the price and details.</p>
      </div>
    );

  return (
    <div className="space-y-6 border border-gold/40 bg-white/50 p-5 sm:p-6">
      <div>
        <p className="eyebrow mb-3" id="qty-l">Quantity ({unitLabel(unit, 2)})</p>
        <div className="inline-flex h-12 items-stretch border border-forest/25" role="group" aria-labelledby="qty-l">
          <button
            onClick={() => setQty(Math.max(1, qty - 1))}
            className="grid w-12 place-items-center hover:bg-forest/10"
            aria-label="Decrease quantity"
          >
            <Minus size={16} />
          </button>
          <input
            inputMode="numeric"
            value={qty}
            onChange={(e) => setQty(Math.max(1, parseInt(e.target.value.replace(/\D/g, "") || "1", 10)))}
            aria-label="Quantity"
            className="w-16 border-x border-forest/25 bg-transparent text-center text-base focus:outline-none"
          />
          <button onClick={() => setQty(qty + 1)} className="grid w-12 place-items-center hover:bg-forest/10" aria-label="Increase quantity">
            <Plus size={16} />
          </button>
        </div>
      </div>

      {product.customizable ? (
        <label className="flex cursor-pointer items-start gap-3 text-sm">
          <input type="checkbox" checked={custom} onChange={(e) => setCustom(e.target.checked)} className="peer sr-only" />
          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center border border-forest/40 peer-checked:border-forest peer-checked:bg-forest peer-focus-visible:outline-2 peer-focus-visible:outline-gold">
            {custom && <Check size={14} className="text-gold-light" />}
          </span>
          <span>I&apos;d like to customize this design (colours / design)</span>
        </label>
      ) : (
        <p className="text-sm text-charcoal/65">Customization is not available for this product.</p>
      )}

      <button
        type="button"
        onClick={() => {
          add(product.code, qty, custom);
          onAdded?.();
          openCart();
        }}
        className="btn btn-forest w-full"
      >
        <ShoppingBag size={16} aria-hidden /> Add to cart
      </button>
      <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-outline-forest w-full">
        <MessageCircle size={16} aria-hidden /> Ask on WhatsApp
      </a>
      <p className="text-center text-xs text-charcoal/70">
        Price {site.deliveryChargeNote}. Delivery: {site.delivery.toLowerCase()}.
        {custom && " We'll confirm your customization (and any price change) there too."}
      </p>
      <p className="text-center text-xs text-charcoal/70">
        Ordering in quantity? <Link href="/bulk-gifting#enquiry" className="font-semibold text-forest underline underline-offset-2">Send a bulk enquiry</Link>.
      </p>
    </div>
  );
}
