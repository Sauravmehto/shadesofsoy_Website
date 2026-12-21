"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, Check, Gift, ShoppingBag, X } from "lucide-react";
import { CategoryIcon } from "@/components/svg/CategoryIcon";
import { site } from "@/config/site";
import { boxGroups, productsInGroup, type CandleGroup } from "@/data/categories";
import { boxAddOns, MAX_ADD_ONS, MAX_CANDLES } from "@/data/giftBox";
import { getProductByCode } from "@/data/products";
import { MAX_NOTE, useCart } from "@/lib/cart";
import { formatAmount } from "@/lib/format";
import { isBuyable, type Product } from "@/types/product";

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

/** Pick a category → choose candle(s) → pick add-ons → add a gift message → add the whole box to the cart (packed together). */
export function GiftBoxBuilder() {
  const { addBox, openCart } = useCart();
  const [group, setGroup] = useState<CandleGroup | null>(null);
  const [candles, setCandles] = useState<string[]>([]);
  const [addOns, setAddOns] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [added, setAdded] = useState(false);
  const [justAdded, setJustAdded] = useState<string | null>(null);
  const step1 = useRef<HTMLDivElement>(null);
  const step2 = useRef<HTMLDivElement>(null);

  const chosen = candles.map(getProductByCode).filter((p): p is Product => !!p && isBuyable(p));
  const extras = boxAddOns.filter((p) => addOns.includes(p.code));
  const total = [...chosen, ...extras].reduce((n, p) => n + (p.retail?.amount ?? 0), 0);

  const scrollTo = (el: HTMLElement | null) => {
    if (!el) return;
    // After the screen has updated, glide there and move keyboard / screen-reader focus to the heading.
    requestAnimationFrame(() => {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      el.focus({ preventScroll: true });
    });
  };

  const addCandle = (code: string) => {
    setAdded(false);
    if (candles.includes(code) || candles.length >= MAX_CANDLES) return; // never added twice
    setCandles((cur) => [...cur, code]);
    setJustAdded(code);
    scrollTo(step2.current); // straight on to the Add-ons section
  };
  const removeCandle = (code: string) => {
    setAdded(false);
    setCandles((cur) => cur.filter((c) => c !== code));
  };
  const toggleAddOn = (code: string) => {
    setAdded(false);
    setAddOns((cur) => (cur.includes(code) ? cur.filter((c) => c !== code) : cur.length < MAX_ADD_ONS ? [...cur, code] : cur));
  };
  const backToCategories = () => {
    setGroup(null);
    scrollTo(step1.current);
  };

  const submit = () => {
    if (!chosen.length) return;
    addBox([...chosen, ...extras].map((p) => ({ code: p.code, qty: 1 })), note);
    setCandles([]);
    setAddOns([]);
    setNote("");
    setGroup(null);
    setJustAdded(null);
    setAdded(true);
    openCart();
  };

  const card = (on: boolean) =>
    `group relative flex h-full flex-col border bg-ivory text-left transition-all ${
      on ? "border-forest ring-2 ring-forest" : "border-gold/50 hover:border-gold"
    }`;
  const heading = "scroll-mt-24 outline-none";

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
      <div className="space-y-12">
        {/* Step 1 — category, then candle */}
        <section aria-labelledby="gb-s1">
          <div id="gb-s1" ref={step1} tabIndex={-1} className={heading}>
            <StepHeading n={1} title="Choose Your Candle" hint={`Pick a category, then your favourite candles — up to ${MAX_CANDLES}.`} />
          </div>

          {chosen.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Candles in your box" data-testid="chosen-candles">
              {chosen.map((p) => (
                <li key={p.code} className="flex items-center gap-2 border border-forest/30 bg-champagne px-3 py-1.5 text-sm text-forest">
                  {p.name}
                  <button type="button" onClick={() => removeCandle(p.code)} aria-label={`Remove ${p.name} from your box`} className="grid h-6 w-6 place-items-center hover:text-[#9b2c2c]">
                    <X size={14} />
                  </button>
                </li>
              ))}
            </ul>
          )}

          {!group ? (
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4" role="group" aria-label="Candle categories">
              {boxGroups.map((g) => {
                const list = productsInGroup(g);
                const img = list.find((p) => p.images[0])?.images[0];
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGroup(g)}
                    className={`${card(false)} text-left`}
                    data-testid="box-category"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-champagne">
                      {img ? (
                        <Image
                          src={img}
                          alt=""
                          fill
                          sizes="(min-width:1024px) 200px, 45vw"
                          className="object-contain p-1.5"
                        />
                      ) : (
                        <div className="grid h-full place-items-center">
                          <CategoryIcon id={list[0]?.category ?? "decorative"} className="h-10 w-10 text-gold-deep" />
                        </div>
                      )}
                    </div>
                    <span className="block p-3">
                      <span className="block font-heading text-lg leading-tight text-forest">{g.label}</span>
                      <span className="mt-1 block text-xs text-charcoal/75">{g.hint}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="mt-5">
              <button type="button" onClick={backToCategories} className="flex items-center gap-2 text-[0.72rem] font-medium tracking-[0.14em] text-forest uppercase hover:text-gold-deep">
                <ArrowLeft size={14} aria-hidden /> All categories
              </button>
              <h4 className="mt-3 font-heading text-2xl text-forest">{group.label}</h4>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3" role="group" aria-label={`${group.label} candles`}>
                {productsInGroup(group).map((p) => {
                  const on = candles.includes(p.code);
                  const asAddOn = addOns.includes(p.code);
                  const full = !on && candles.length >= MAX_CANDLES;
                  const blocked = !isBuyable(p) || asAddOn || full;
                  const label = p.launchingSoon
                    ? "Launching Soon"
                    : !isBuyable(p)
                      ? "Price on request"
                      : on
                        ? "Added to box"
                        : asAddOn
                          ? "Chosen as add-on"
                          : full
                            ? `Box is full (${MAX_CANDLES})`
                            : "Add to box";
                  return (
                    <div key={p.code} className={card(on)} data-testid="box-candle">
                      <Thumb p={p} className="aspect-[4/5]" />
                      {on && (
                        <span className="absolute top-2 right-2 grid h-7 w-7 place-items-center bg-forest text-gold-light" aria-hidden>
                          <Check size={15} />
                        </span>
                      )}
                      <span className="block flex-1 p-3">
                        <span className="block font-heading text-lg leading-tight text-forest">{p.name}</span>
                        <span className="mt-1 block text-xs text-charcoal/75">
                          {p.retail && !p.launchingSoon ? formatAmount(p.retail.amount) : p.launchingSoon ? "Launching Soon" : "Price on request"}
                        </span>
                      </span>
                      <div className="px-3 pb-3">
                        {on ? (
                          <button type="button" onClick={() => removeCandle(p.code)} className="btn btn-outline-forest w-full !min-h-[40px] !px-2 !text-[0.64rem]">
                            Remove
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={blocked}
                            onClick={() => addCandle(p.code)}
                            className="btn btn-forest w-full !min-h-[40px] !px-2 !text-[0.64rem] disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {label}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              {justAdded && candles.includes(justAdded) && (
                <p role="status" className="mt-4 text-sm text-forest">
                  Added — now pick your add-ons below, or{" "}
                  <button type="button" onClick={backToCategories} className="font-semibold underline underline-offset-2">add another candle</button>.
                </p>
              )}
            </div>
          )}
        </section>

        {/* Step 2 */}
        <section aria-labelledby="gb-s2">
          <div id="gb-s2" ref={step2} tabIndex={-1} className={heading}>
            <StepHeading n={2} title="Pick Your Add-ons" hint={`Add thoughtful extras — optional, up to ${MAX_ADD_ONS}.`} />
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3" role="group" aria-labelledby="gb-s2">
            {boxAddOns.map((p) => {
              const on = addOns.includes(p.code);
              const asCandle = candles.includes(p.code);
              const full = !on && addOns.length >= MAX_ADD_ONS;
              return (
                <button
                  key={p.code}
                  type="button"
                  aria-pressed={on}
                  disabled={full || asCandle}
                  onClick={() => toggleAddOn(p.code)}
                  className={`${card(on)} flex-row items-center gap-3 p-2 disabled:opacity-45`}
                >
                  <Thumb p={p} className="h-16 w-14 shrink-0" />
                  <span className="min-w-0">
                    <span className="block font-heading text-base leading-tight text-forest">{p.name}</span>
                    <span className="block text-xs text-charcoal/75">
                      {asCandle ? "Already chosen as a candle" : `${formatAmount(p.retail?.amount ?? 0)} / ${p.retail?.unit}`}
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
          <div id="gb-s3" className="scroll-mt-24">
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
                    <span className="font-semibold">{formatAmount(p.retail?.amount ?? 0)}</span>
                  </li>
                ))}
                {extras.map((p) => (
                  <li key={p.code} className="flex justify-between gap-3 text-charcoal/85">
                    <span>+ {p.name}</span>
                    <span>{formatAmount(p.retail?.amount ?? 0)}</span>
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
