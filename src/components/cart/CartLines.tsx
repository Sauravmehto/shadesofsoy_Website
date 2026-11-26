"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { CategoryIcon } from "@/components/svg/CategoryIcon";
import { MAX_QTY, useCart, type CartLine } from "@/lib/cart";
import { formatAmount, formatQty } from "@/lib/format";
import { buildProductMessage, waLink } from "@/lib/whatsapp";

function Thumb({ line }: { line: CartLine }) {
  const src = line.product.images[0];
  return (
    <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-champagne">
      {src ? (
        <Image src={src} alt="" fill sizes="80px" className="object-cover" />
      ) : (
        <div className="grid h-full place-items-center">
          <CategoryIcon id={line.product.category} className="h-9 w-9 text-gold-deep" />
        </div>
      )}
    </div>
  );
}

export function CartLines({ onNavigate }: { onNavigate?: () => void }) {
  const { lines, setQty, remove } = useCart();
  const step = "grid h-9 w-9 place-items-center hover:bg-forest/10 disabled:opacity-35";

  return (
    <ul className="divide-y divide-gold/40">
      {lines.map((l) => {
        const bulkEligible = l.qty >= l.product.moq.qty;
        return (
          <li key={l.key} data-testid="cart-line" className="flex gap-4 py-4">
            <Thumb line={l} />
            <div className="min-w-0 flex-1">
              <Link
                href={`/shop/${l.product.slug}`}
                onClick={onNavigate}
                className="font-heading text-lg leading-tight text-forest hover:underline"
              >
                {l.product.name}
              </Link>
              <p className="mt-0.5 text-xs text-charcoal/70">
                {l.product.code} · {formatAmount(l.product.retail.amount)} per {l.product.retail.unit}
                {l.customize && " · Customization requested"}
              </p>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center border border-forest/25" role="group" aria-label={`Quantity of ${l.product.name}`}>
                  <button className={step} onClick={() => setQty(l.key, l.qty - 1)} disabled={l.qty <= 1} aria-label={`Decrease quantity of ${l.product.name}`}>
                    <Minus size={14} />
                  </button>
                  <span className="w-10 text-center text-sm tabular-nums" aria-live="polite">{l.qty}</span>
                  <button className={step} onClick={() => setQty(l.key, l.qty + 1)} disabled={l.qty >= MAX_QTY} aria-label={`Increase quantity of ${l.product.name}`}>
                    <Plus size={14} />
                  </button>
                </div>
                <p className="text-sm font-semibold">{formatAmount(l.lineTotal)}</p>
                <button
                  onClick={() => remove(l.key)}
                  aria-label={`Remove ${l.product.name} from cart`}
                  className="grid h-9 w-9 place-items-center text-charcoal/70 hover:text-[#9b2c2c]"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              {bulkEligible && (
                <p className="mt-2 border border-gold/60 bg-champagne/60 px-3 py-2 text-xs leading-relaxed">
                  {formatQty(l.qty, l.product.retail.unit)} may qualify for bulk pricing.{" "}
                  <a
                    href={waLink(buildProductMessage(l.product, { quantity: l.qty, orderType: "Bulk", customization: l.customize }))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-forest underline underline-offset-2"
                  >
                    Send a bulk enquiry
                  </a>
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
