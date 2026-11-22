"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { categoryLabel } from "@/data/categories";
import { products } from "@/data/products";
import type { CategoryId } from "@/types/product";
import { QuickViewCard } from "./QuickViewCard";

type Tab = "all" | CategoryId;
const tabs: Tab[] = ["all", "jar", "decorative", "custom"];

export function FeaturedTabs() {
  const [tab, setTab] = useState<Tab>("all");
  // Only designs with real photography are featured.
  const pool = useMemo(() => products.filter((p) => p.images.length > 0), []);
  const list = useMemo(
    () => (tab === "all" ? pool.slice(0, 8) : pool.filter((p) => p.category === tab)),
    [pool, tab],
  );

  return (
    <section className="section bg-[#ece5d3]" aria-labelledby="f3-h">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <p className="eyebrow">Featured</p>
            <h2 id="f3-h" className="h2 mt-4 text-forest">Featured products</h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
              <strong className="font-medium text-charcoal">Retail</strong> is the price for one piece.{" "}
              <strong className="font-medium text-charcoal">Bulk</strong> is the lower price from the minimum quantity shown.
            </p>
          </div>
          <Link href="/shop" className="btn btn-outline-forest">View all</Link>
        </div>

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter featured products">
          {tabs.map((t) => (
            <button key={t} className="chip" aria-pressed={tab === t} onClick={() => setTab(t)}>
              {t === "all" ? "All" : categoryLabel(t)}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4" aria-live="polite">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div
                key={p.code}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35 }}
              >
                <QuickViewCard product={p} priority={i < 4} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
