"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { shopCategories } from "@/data/categories";
import { products } from "@/data/products";
import { ProductCard } from "./ProductCard";

type Sort = "code" | "price-asc" | "price-desc";
const HIDDEN_PRODUCT_CODES = new Set(["SOS-001"]);

export function ShopBrowser() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const categoryParam = params.get("category");
  const category = shopCategories.find((c) => c.match && c.id === categoryParam) ?? null;
  const soon = shopCategories.find((c) => c.soon && c.id === categoryParam) ?? null;
  const sortParam = params.get("sort");
  const sort: Sort = sortParam === "price-asc" || sortParam === "price-desc" ? sortParam : "code";
  const [q, setQ] = useState(params.get("q") ?? "");

  const setParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    router.replace(`${pathname}${next.size ? `?${next}` : ""}`, { scroll: false });
  };

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return products
      .filter((p) => !HIDDEN_PRODUCT_CODES.has(p.code))
      .filter((p) => !soon && (!category?.match || category.match(p)))
      .filter((p) => !term || p.name.toLowerCase().includes(term) || p.code.toLowerCase().includes(term))
      .sort((a, b) =>
        sort === "price-asc"
          ? (a.retail?.amount ?? Infinity) - (b.retail?.amount ?? Infinity)
          : sort === "price-desc"
            ? (b.retail?.amount ?? -Infinity) - (a.retail?.amount ?? -Infinity)
            : a.code.localeCompare(b.code),
      );
  }, [q, category, soon, sort]);

  return (
    <div>
      <div className="flex flex-col gap-5 border-y border-gold/40 py-5 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
        <label className="relative block w-full lg:max-w-sm">
          <span className="sr-only">Search by product name or code</span>
          <Search size={16} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-gold" aria-hidden />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onBlur={() => setParam("q", q.trim() || null)}
            placeholder="Search name or code (e.g. SOS-002)"
            className="h-12 w-full border border-forest/25 bg-white/60 pr-4 pl-11 text-base sm:text-sm placeholder:text-charcoal/45 focus:border-gold focus:outline-none"
          />
        </label>

        <div className="flex flex-wrap items-center gap-2 lg:order-last lg:basis-full" role="group" aria-label="Filter by category">
          <button className="chip" aria-pressed={!category} onClick={() => setParam("category", null)}>
            All
          </button>
          {shopCategories.map((c) =>
            c.soon ? (
              <button
                key={c.id}
                className="chip"
                aria-pressed={soon?.id === c.id}
                onClick={() => setParam("category", soon?.id === c.id ? null : c.id)}
              >
                {c.label} · Launching Soon
              </button>
            ) : c.match ? (
              <button
                key={c.id}
                className="chip"
                aria-pressed={category?.id === c.id}
                onClick={() => setParam("category", category?.id === c.id ? null : c.id)}
              >
                {c.label}
              </button>
            ) : (
              <Link key={c.id} href={c.href} className="chip">
                {c.label} →
              </Link>
            ),
          )}
        </div>

        <label className="flex items-center gap-3 text-sm">
          <span className="eyebrow !text-charcoal/70">Sort</span>
          <select
            value={sort}
            onChange={(e) => setParam("sort", e.target.value === "code" ? null : e.target.value)}
            className="h-12 border border-forest/25 bg-white/60 px-3 text-base sm:text-sm focus:border-gold focus:outline-none"
          >
            <option value="code">Product code</option>
            <option value="price-asc">Retail price: low to high</option>
            <option value="price-desc">Retail price: high to low</option>
          </select>
        </label>
      </div>

      <h2 className="sr-only">Products</h2>
      <p className="mt-6 text-sm text-charcoal/70" aria-live="polite">
        Showing {list.length} of {products.filter((p) => !HIDDEN_PRODUCT_CODES.has(p.code)).length} designs
      </p>

      <motion.div layout className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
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
              <ProductCard product={p} priority={i < 4} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {soon && (
        <div className="mt-16 text-center" data-testid="launching-soon">
          <p className="eyebrow">Launching soon</p>
          <p className="mt-3 font-heading text-3xl text-forest">{soon.label} are on the way.</p>
          <p className="mt-2 text-sm text-charcoal/75">New designs are coming soon. Meanwhile, explore the rest of the collection.</p>
          <button className="btn btn-outline-forest mt-6" onClick={() => setParam("category", null)}>
            Shop all candles
          </button>
        </div>
      )}

      {!soon && list.length === 0 && (
        <div className="mt-16 text-center">
          <p className="font-heading text-2xl text-forest">No candles match your search.</p>
          <button
            className="btn btn-outline-forest mt-6"
            onClick={() => {
              setQ("");
              router.replace(pathname, { scroll: false });
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
