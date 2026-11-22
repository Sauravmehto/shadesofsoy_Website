"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";
import { getProduct } from "@/data/products";
import { QuickViewCard } from "./QuickViewCard";

type Who = "home" | "gift" | "bulk";
type Style = "floral" | "jar" | "bowl" | "surprise";

const whoOptions: { id: Who; label: string; hint: string }[] = [
  { id: "home", label: "For my home", hint: "A little warmth for your own space" },
  { id: "gift", label: "A thoughtful gift", hint: "For someone special" },
  { id: "bulk", label: "Bulk or corporate gifting", hint: "Festive, events and teams" },
];

const styleOptions: { id: Style; label: string; hint: string }[] = [
  { id: "floral", label: "Floral & decorative", hint: "Blooms and botanical details" },
  { id: "jar", label: "Classic jar", hint: "Hand-poured soy wax in amber jars" },
  { id: "bowl", label: "Statement bowl", hint: "Wooden, golden and glass bowls" },
  { id: "surprise", label: "Surprise me", hint: "A mix of our favourites" },
];

/**
 * Matching rules use only catalogue facts (category + descriptions).
 * Floral: urli / glass garden are described as floral; daisy blossom is a floral jar.
 */
const picks: Record<Style, string[]> = {
  floral: ["daisy-blossom-jar", "golden-urli-bowl-candle", "the-glass-garden-bowl-candle"],
  jar: ["lavender-wellness-amber-jar", "coffee-at-its-best-amber-jar", "ocean-mist-amber-jar"],
  bowl: ["the-wooden-bowl-candle", "golden-urli-bowl-candle", "heart-garden-wooden-candle"],
  surprise: ["surprise-jar", "daisy-blossom-jar", "lavender-wellness-amber-jar"],
};

const slide = {
  initial: { opacity: 0, x: 24 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -24 },
  transition: { duration: 0.35 },
};

export function GiftFinder() {
  const [who, setWho] = useState<Who | null>(null);
  const [style, setStyle] = useState<Style | null>(null);

  const step = !who ? 0 : !style ? 1 : 2;
  const results = useMemo(
    () => (style ? picks[style].map((s) => getProduct(s)).filter((p) => !!p) : []),
    [style],
  );
  const reset = () => {
    setWho(null);
    setStyle(null);
  };

  const optionCls =
    "group flex w-full flex-col items-start border border-gold/40 bg-forest-deep/40 p-5 text-left transition-colors hover:border-gold hover:bg-forest";

  return (
    <section className="section relative overflow-hidden bg-forest-gradient text-ivory grain" aria-labelledby="gf-h">
      <div className="container-x relative">
        <div className="mx-auto max-w-xl text-center">
          <p className="eyebrow">Gift finder</p>
          <h2 id="gf-h" className="h2 mt-4">Find your candle</h2>
          <p className="mt-3 text-sm text-ivory/75">Two quick questions and we&apos;ll suggest a few designs.</p>
        </div>

        <div className="mx-auto mt-10 max-w-5xl border border-gold/40 bg-forest-deep/50 p-5 sm:p-8">
          <div className="flex items-center justify-between">
            <ol className="flex gap-2" aria-label="Progress">
              {[0, 1, 2].map((s) => (
                <li
                  key={s}
                  aria-current={step === s ? "step" : undefined}
                  className={`h-[3px] w-10 transition-colors ${s <= step ? "bg-gold" : "bg-ivory/25"}`}
                />
              ))}
            </ol>
            <div className="flex gap-4 text-[0.7rem] tracking-[0.2em] text-gold-light uppercase">
              {step > 0 && (
                <button
                  onClick={() => (step === 2 ? setStyle(null) : setWho(null))}
                  className="flex items-center gap-1.5 hover:text-ivory"
                >
                  <ArrowLeft size={14} aria-hidden /> Back
                </button>
              )}
              {step > 0 && (
                <button onClick={reset} className="flex items-center gap-1.5 hover:text-ivory">
                  <RotateCcw size={13} aria-hidden /> Start over
                </button>
              )}
            </div>
          </div>

          <div className="mt-6 min-h-[190px]" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              {step === 0 && (
                <motion.div key="who" {...slide}>
                  <h3 className="font-heading text-[1.8rem]">Who is it for?</h3>
                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    {whoOptions.map((o) => (
                      <button key={o.id} className={optionCls} onClick={() => setWho(o.id)}>
                        <span className="font-heading text-xl text-gold-light">{o.label}</span>
                        <span className="mt-1 text-sm text-ivory/70">{o.hint}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 1 && (
                <motion.div key="style" {...slide}>
                  <h3 className="font-heading text-[1.8rem]">Which style do you love?</h3>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {styleOptions.map((o) => (
                      <button key={o.id} className={optionCls} onClick={() => setStyle(o.id)}>
                        <span className="font-heading text-xl text-gold-light">{o.label}</span>
                        <span className="mt-1 text-sm text-ivory/70">{o.hint}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div key="results" {...slide}>
                  <h3 className="font-heading text-[1.8rem]">
                    {who === "bulk" ? "Great picks for bulk gifting" : who === "gift" ? "Lovely gift ideas" : "Candles for your home"}
                  </h3>
                  <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
                    {results.map((p) => p && (
                      <div key={p.code} className="text-charcoal">
                        <QuickViewCard product={p} />
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-ivory/80">
                    {who === "bulk" && (
                      <>
                        <span>Bulk prices apply from the minimum quantity shown on each candle.</span>
                        <Link href="/bulk-gifting#enquiry" className="btn btn-gold">Send a bulk enquiry</Link>
                      </>
                    )}
                    {who === "gift" && (
                      <>
                        <span>Many designs can be customized with your colours.</span>
                        <Link href="/custom-orders" className="btn btn-outline-gold">Customize a gift</Link>
                      </>
                    )}
                    {who === "home" && <Link href="/shop" className="btn btn-outline-gold">Browse everything</Link>}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
