"use client";

import Image from "next/image";
import { useState } from "react";
import { Check, Gift, ShoppingBag } from "lucide-react";
import { CategoryIcon } from "@/components/svg/CategoryIcon";
import { site } from "@/config/site";
import { boxAddOns, boxCandles, MAX_ADD_ONS, MAX_CANDLES } from "@/data/giftBox";
import { MAX_NOTE, useCart } from "@/lib/cart";
import { formatAmount } from "@/lib/format";
import type { Product } from "@/types/product";

function Thumb({ p, className = "" }: { p: Product; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-champagne ${className}`}>
      {p.images[0] ? (
        <Image src={p.images[0]} alt="" fill sizes="(min-width:1024px) 180px, 45vw" className="object-cover" />
      ) : (
        <div className="grid h-full place-items-center">
          <CategoryIcon id={p.category} className="h-10 w-10 text-gold-deep" />
        </div>
      )}
    </div>
  );
}

function StepHeading({ n, title, hint }: { n: number; title: string; hint: string }) {
  return (
    <div className="flex items-baseline gap-3">
      <span className="grid h-8 w-8 shrink-0 place-items-center bg-forest text-sm text-gold-light">{n}</span>
      <div>
        <h3 className="text-[1.7rem] leading-tight text-forest">{title}</h3>
        <p className="text-sm text-charcoal/75">{hint}</p>
      </div>
    </div>
  );
}

/** Choose one or more candles → pick add-ons → add a gift message → add the whole box to the cart (packed together). */
export function GiftBoxBuilder() {
  const { addBox, openCart } = useCart();
  const [candles, setCandles] = useState<string[]>([]);
  const [addOns, setAddOns] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [added, setAdded] = useState(false);

  const chosen = boxCandles.filter((p) => candles.includes(p.code));
  const extras = boxAddOns.filter((p) => addOns.includes(p.code));
  const total = [...chosen, ...extras].reduce((n, p) => n + p.retail.amount, 0);

  const toggleIn = (set: typeof setAddOns, max: number) => (code: string) => {
    setAdded(false);
    set((cur) => (cur.includes(code) ? cur.filter((c) => c !== code) : cur.length < max ? [...cur, code] : cur));
  };
  const toggle = toggleIn(setAddOns, MAX_ADD_ONS);
  const toggleCandle = toggleIn(setCandles, MAX_CANDLES);

  const submit = () => {
    if (!chosen.length) return;
    addBox([...chosen, ...extras].map((p) => ({ code: p.code, qty: 1 })), note);
    setCandles([]);
    setAddOns([]);
    setNote("");
    setAdded(true);
    openCart();
  };

  const card = (on: boolean) =>
    `group relative flex h-full flex-col border bg-ivory text-left transition-all ${
      on ? "border-forest ring-2 ring-forest" : "border-gold/50 hover:border-gold"
    }`;

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
      <div className="space-y-12">
        {/* Step 1 */}
        <section aria-labelledby="gb-s1">
          <div id="gb-s1">
            <StepHeading n={1} title="Choose Your Candle" hint={`Find your favourite candles — pick one or more (up to ${MAX_CANDLES}).`} />
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3" role="group" aria-labelledby="gb-s1">
            {boxCandles.map((p) => {
              const on = candles.includes(p.code);
              const full = !on && candles.length >= MAX_CANDLES;
              return (
                <button
                  key={p.code}
                  type="button"
                  aria-pressed={on}
                  disabled={full}
                  onClick={() => toggleCandle(p.code)}
                  className={`${card(on)} disabled:opacity-45`}
                >
                  <Thumb p={p} className="aspect-[4/5]" />
                  {on && (
                    <span className="absolute top-2 right-2 grid h-7 w-7 place-items-center bg-forest text-gold-light" aria-hidden>
                      <Check size={15} />
                    </span>
                  )}
                  <span className="block p-3">
                    <span className="block font-heading text-lg leading-tight text-forest">{p.name}</span>
                    <span className="mt-1 block text-xs text-charcoal/75">{formatAmount(p.retail.amount)}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Step 2 */}
        <section aria-labelledby="gb-s2">
          <div id="gb-s2">
            <StepHeading n={2} title="Pick Your Add-ons" hint={`Add thoughtful extras — optional, up to ${MAX_ADD_ONS}.`} />
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3" role="group" aria-labelledby="gb-s2">
            {boxAddOns.map((p) => {
              const on = addOns.includes(p.code);
              const full = !on && addOns.length >= MAX_ADD_ONS;
              return (
                <button
                  key={p.code}
                  type="button"
                  aria-pressed={on}
                  disabled={full}
                  onClick={() => toggle(p.code)}
                  className={`${card(on)} flex-row items-center gap-3 p-2 disabled:opacity-45`}
                >
                  <Thumb p={p} className="h-16 w-14 shrink-0" />
                  <span className="min-w-0">
                    <span className="block font-heading text-base leading-tight text-forest">{p.name}</span>
                    <span className="block text-xs text-charcoal/75">
                      {formatAmount(p.retail.amount)} / {p.retail.unit}
                    </span>
                  </span>
                  {on && (
                    <span className="absolute top-1.5 right-1.5 grid h-5 w-5 place-items-center bg-forest text-gold-light" aria-hidden>
                      <Check size={12} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Step 3 */}
        <section aria-labelledby="gb-s3">
          <div id="gb-s3">
            <StepHeading n={3} title="Create Your Box" hint="Make it truly yours with a gift message (optional)." />
          </div>
          <label className="mt-5 block">
            <span className="eyebrow !text-forest/80">Gift message</span>
            <textarea
              value={note}
              maxLength={MAX_NOTE}
              rows={3}
              onChange={(e) => {
                setNote(e.target.value);
                setAdded(false);
              }}
              placeholder="e.g. Happy Diwali! With love, Asha"
              className="mt-2 w-full border border-forest/25 bg-white/70 px-4 py-3 text-[0.95rem] placeholder:text-charcoal/45 focus:border-gold focus:outline-none"
            />
            <span className="mt-1 block text-right text-xs text-charcoal/70">
              {note.length}/{MAX_NOTE}
            </span>
          </label>
        </section>
      </div>

      {/* Step 4 — summary */}
      <aside aria-labelledby="gb-s4" className="lg:sticky lg:top-28 lg:self-start">
        <div className="border border-gold bg-ivory p-6 shadow-soft">
          <div id="gb-s4">
            <StepHeading n={4} title="Add to Cart" hint="Ready to gift." />
          </div>
          <div className="mt-5 border-t border-gold/50 pt-4" aria-live="polite">
            {chosen.length ? (
              <ul className="space-y-2 text-sm" data-testid="box-summary">
                {chosen.map((p) => (
                  <li key={p.code} className="flex justify-between gap-3">
                    <span>{p.name}</span>
                    <span className="font-semibold">{formatAmount(p.retail.amount)}</span>
                  </li>
                ))}
                {extras.map((p) => (
                  <li key={p.code} className="flex justify-between gap-3 text-charcoal/85">
                    <span>+ {p.name}</span>
                    <span>{formatAmount(p.retail.amount)}</span>
                  </li>
                ))}
                {note.trim() && <li className="text-xs text-charcoal/75">Gift message: &ldquo;{note.trim()}&rdquo;</li>}
              </ul>
            ) : (
              <p className="text-sm text-charcoal/75">Choose one or more candles to start your box.</p>
            )}
            <p className="mt-4 flex items-baseline justify-between border-t border-gold/50 pt-4">
              <span className="eyebrow">Box total (retail)</span>
              <span className="font-heading text-3xl text-forest" data-testid="box-total">{formatAmount(total)}</span>
            </p>
            <p className="mt-1 text-xs text-charcoal/75" data-testid="box-delivery-note">
              {site.deliveryChargeNote}. Gift box packaging and any charges are confirmed on WhatsApp. Delivery: {site.delivery.toLowerCase()}.
            </p>
          </div>
          <button type="button" onClick={submit} disabled={!chosen.length} className="btn btn-forest mt-5 w-full disabled:cursor-not-allowed disabled:opacity-50">
            <ShoppingBag size={16} aria-hidden /> Add gift box to cart
          </button>
          {added && (
            <p role="status" className="mt-3 flex items-center gap-2 text-sm text-forest">
              <Gift size={16} aria-hidden /> Your gift box is in the cart.
            </p>
          )}
        </div>
      </aside>
    </div>
  );
}
