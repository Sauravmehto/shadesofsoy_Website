"use client";

import { useState } from "react";
import { Check, Minus, Plus, MessageCircle, ShoppingBag } from "lucide-react";
import { site } from "@/config/site";
import { useCart } from "@/lib/cart";
import { formatQty } from "@/lib/format";
import { buildProductMessage, waLink, type OrderType } from "@/lib/whatsapp";
import { isQuote, type Product } from "@/types/product";

/** Retail goes to the cart; bulk stays a WhatsApp enquiry with the minimum quantity enforced. */
export function ProductEnquiry({ product, onAdded }: { product: Product; onAdded?: () => void }) {
  const { add, openCart } = useCart();
  const quote = isQuote(product.bulk);
  const [orderType, setOrderType] = useState<OrderType>("Retail");
  const [qty, setQty] = useState(1);
  const [custom, setCustom] = useState(false);

  const bulk = orderType === "Bulk";
  const min = bulk ? product.moq.qty : 1;
  const effective = Math.max(qty, min);
  const belowMoq = bulk && qty < product.moq.qty;

  const choose = (t: OrderType) => {
    setOrderType(t);
    setQty(t === "Bulk" ? product.moq.qty : 1);
  };

  const href = waLink(
    buildProductMessage(product, { quantity: effective, orderType, customization: custom }),
  );

  return (
    <div className="space-y-6 border border-gold/40 bg-white/50 p-5 sm:p-6">
      <fieldset>
        <legend className="eyebrow mb-3">Order type</legend>
        <div className="grid grid-cols-2 gap-2" role="radiogroup">
          {(["Retail", "Bulk"] as const).map((t) => (
            <button
              key={t}
              role="radio"
              aria-checked={orderType === t}
              onClick={() => choose(t)}
              className={`h-12 border text-[0.74rem] tracking-[0.2em] uppercase transition ${
                orderType === t
                  ? "border-forest bg-forest text-ivory"
                  : "border-forest/25 hover:border-gold"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        {bulk && quote && (
          <p className="mt-3 text-sm text-charcoal/70">
            Bulk pricing for this design depends on customization — we&apos;ll share a quote on WhatsApp.
          </p>
        )}
      </fieldset>

      <div>
        <p className="eyebrow mb-3" id="qty-l">Quantity ({product.retail.unit}s)</p>
        <div className="inline-flex h-12 items-stretch border border-forest/25" role="group" aria-labelledby="qty-l">
          <button
            onClick={() => setQty(Math.max(min, qty - 1))}
            className="grid w-12 place-items-center hover:bg-forest/10"
            aria-label="Decrease quantity"
          >
            <Minus size={16} />
          </button>
          <input
            inputMode="numeric"
            value={qty}
            onChange={(e) => setQty(Math.max(1, parseInt(e.target.value.replace(/\D/g, "") || "1", 10)))}
            onBlur={() => setQty(effective)}
            aria-label="Quantity"
            className="w-16 border-x border-forest/25 bg-transparent text-center focus:outline-none"
          />
          <button onClick={() => setQty(qty + 1)} className="grid w-12 place-items-center hover:bg-forest/10" aria-label="Increase quantity">
            <Plus size={16} />
          </button>
        </div>
        {belowMoq && (
          <p className="mt-2 text-sm text-[#8a4b0f]" role="status">
            Bulk pricing starts at {formatQty(product.moq.qty, product.moq.unit)}.
          </p>
        )}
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

      {bulk ? (
        <>
          <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-gold w-full">
            <MessageCircle size={16} aria-hidden /> Send bulk enquiry on WhatsApp
          </a>
          <p className="text-center text-xs text-charcoal/70">
            Opens WhatsApp with your bulk enquiry for {formatQty(effective, product.retail.unit)} pre-filled.
          </p>
        </>
      ) : (
        <>
          <button
            type="button"
            onClick={() => {
              add(product.code, effective, custom);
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
        </>
      )}
    </div>
  );
}
