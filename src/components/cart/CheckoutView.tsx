"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MessageCircle, ShoppingBag } from "lucide-react";
import { Field, inputCls, openWhatsAppWhenReady } from "@/components/forms/Field";
import { site } from "@/config/site";
import { useCart } from "@/lib/cart";
import { formatAmount } from "@/lib/format";
import { newOrderKey, requestOrderId } from "@/lib/orderId";
import { orderSchema, type OrderValues } from "@/lib/schemas";
import { buildOrderMessage, waLink } from "@/lib/whatsapp";
import { CartLines } from "./CartLines";

export function CheckoutView() {
  const { ready, lines, boxes, subtotal, clear } = useCart();
  const [sent, setSent] = useState<{ url: string; id: string | null } | null>(null);
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState(false);
  // One key per order: a retry after a failure reuses it, so it can never use up a second order number.
  const orderKey = useRef<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(orderSchema) });

  if (!ready) return <p className="py-20 text-center text-charcoal/70">Loading your cart…</p>;

  if (lines.length === 0)
    return (
      <div className="py-16 text-center">
        <ShoppingBag size={44} strokeWidth={1.1} className="mx-auto text-gold-deep" aria-hidden />
        <h2 className="h2 mt-5 text-forest">Your cart is empty</h2>
        <Link href="/shop" className="btn btn-forest mt-7">Browse the collection</Link>
      </div>
    );

  const place = async (v: OrderValues) => {
    if (placing) return;
    setPlacing(true);
    setError(false);
    const notes = Object.fromEntries(boxes.map((b) => [b.id, b.note]));
    // Re-sending the same order (e.g. "Open WhatsApp again") keeps its id.
    orderKey.current ??= newOrderKey();
    const key = orderKey.current;
    try {
      const id = sent?.id ?? (await requestOrderId(key));
      // If id service is unavailable, the order still goes to WhatsApp without an id.
      const url = waLink(buildOrderMessage(lines, subtotal, v, notes, id ?? undefined));
      const opened = await openWhatsAppWhenReady(Promise.resolve(url));
      setSent({ url: opened, id: id ?? null });
    } catch {
      setError(true);
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
      <section aria-labelledby="items-h">
        <h2 id="items-h" className="h2 text-forest">Your items</h2>
        <div className="mt-4">
          <CartLines />
        </div>
        <div className="mt-4 border-t border-gold/60 pt-4">
          <p className="flex items-baseline justify-between">
            <span className="eyebrow">Subtotal (retail)</span>
            <span className="font-heading text-4xl text-forest" data-testid="subtotal">{formatAmount(subtotal)}</span>
          </p>
          <p className="mt-2 text-sm text-charcoal/75">
            Prices {site.deliveryChargeNote}. Delivery &amp; shipping: {site.delivery.toLowerCase()}. Payment: {site.payment}{" "}
            After you send your order on WhatsApp, you will get a message with the payment details; your order is
            confirmed once it is paid. Nothing is charged on this website.
          </p>
          <p className="mt-2 text-sm text-charcoal/75">
            Order tracking and delivery updates are shared on WhatsApp. Once shipped, orders cannot be cancelled or refunded.
          </p>
          <p className="mt-2 text-sm text-charcoal/75">
            Buying in quantity or need custom gifting?{" "}
            <Link href="/bulk-gifting#enquiry" className="font-semibold text-forest underline underline-offset-2">Bulk enquiry</Link>
            {" · "}
            <Link href="/custom-orders#custom-enquiry" className="font-semibold text-forest underline underline-offset-2">Custom enquiry</Link>
          </p>
        </div>
      </section>

      <section aria-labelledby="details-h" className="border border-gold/60 bg-champagne/40 p-5 sm:p-7">
        <h2 id="details-h" className="h2 !text-[2rem] text-forest">Delivery details</h2>

        {error && !sent && (
          <div role="alert" className="mt-5 border border-[#9b2c2c]/50 bg-ivory p-4 text-sm leading-relaxed" data-testid="order-error">
            <p className="font-heading text-xl text-[#9b2c2c]">We could not place your order just now</p>
            <p className="mt-1">
              We could not open WhatsApp right now. Please check your connection and try again. Your cart is unchanged.
            </p>
          </div>
        )}

        {sent && (
          <div role="status" className="mt-5 border border-forest/30 bg-ivory p-4 text-sm leading-relaxed">
            <p className="font-heading text-xl text-forest">Almost done!</p>
            <p className="mt-1">
              Your order has been opened in WhatsApp. Please press <strong>Send</strong> there so we receive it.
            </p>
            {sent.id ? (
              <p className="mt-2">
                Your order ID: <strong className="font-semibold text-forest" data-testid="order-id">{sent.id}</strong>
              </p>
            ) : (
              <p className="mt-2 text-charcoal/80">
                We could not generate an order number right now. Please send the WhatsApp message; we&apos;ll confirm your order number there.
              </p>
            )}
            <div className="mt-3 flex flex-wrap gap-3">
              <a href={sent.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline-forest !min-h-[40px]">
                Open WhatsApp again
              </a>
              <button
                onClick={() => {
                  clear();
                  setSent(null);
                  orderKey.current = null;
                }}
                className="btn btn-forest !min-h-[40px]"
              >
                I&apos;ve sent it — clear cart
              </button>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit((v) => place(v as OrderValues))} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
          <Field label="Full name" required error={errors.fullName?.message} className="sm:col-span-2">
            <input {...register("fullName")} autoComplete="name" className={inputCls} aria-invalid={!!errors.fullName} />
          </Field>
          <Field label="WhatsApp number" required error={errors.whatsapp?.message} className="sm:col-span-2">
            <input type="tel" inputMode="tel" {...register("whatsapp")} autoComplete="tel" className={inputCls} aria-invalid={!!errors.whatsapp} />
          </Field>
          <Field label="Delivery address" required error={errors.address?.message} className="sm:col-span-2">
            <textarea {...register("address")} rows={3} autoComplete="street-address" className={`${inputCls} h-auto py-3`} aria-invalid={!!errors.address} />
          </Field>
          <Field label="City" required error={errors.city?.message}>
            <input {...register("city")} autoComplete="address-level2" className={inputCls} aria-invalid={!!errors.city} />
          </Field>
          <Field label="PIN code" required error={errors.pincode?.message}>
            <input inputMode="numeric" maxLength={6} {...register("pincode")} autoComplete="postal-code" className={inputCls} aria-invalid={!!errors.pincode} />
          </Field>
          <Field label="Notes (optional)" error={errors.notes?.message} className="sm:col-span-2">
            <textarea {...register("notes")} rows={3} className={`${inputCls} h-auto py-3`} />
          </Field>
          <div className="sm:col-span-2">
            <button type="submit" disabled={placing} className="btn btn-forest w-full disabled:opacity-60">
              <MessageCircle size={16} aria-hidden /> {placing ? "Preparing your order…" : error && !sent ? "Try again" : "Place order on WhatsApp"}
            </button>
            <p className="mt-3 text-center text-xs text-charcoal/75">
              Your details are only added to your WhatsApp message. This website does not store them.
            </p>
          </div>
        </form>
      </section>
    </div>
  );
}
