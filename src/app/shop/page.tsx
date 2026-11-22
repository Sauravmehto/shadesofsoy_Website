import type { Metadata } from "next";
import { Suspense } from "react";
import { site } from "@/config/site";
import { PageHero } from "@/components/layout/PageHero";
import { ShopBrowser } from "@/components/product/ShopBrowser";

export const metadata: Metadata = {
  title: "The Candle Collection",
  description:
    "Browse Shades of Soy handcrafted candles — jar candles, bowl candles, decorative florals, wax melts and diyas — with retail and bulk pricing.",
};

export default function ShopPage() {
  return (
    <>
      <PageHero
        eyebrow="Shop"
        title="The Candle Collection"
        text="Handcrafted candles for every mood and occasion. Compare retail and bulk prices, check minimum quantities, and enquire on WhatsApp."
      />
      <section className="section bg-ivory pt-12">
        <div className="container-x">
          <Suspense fallback={<p className="py-20 text-center text-charcoal/70">Loading collection…</p>}>
            <ShopBrowser />
          </Suspense>
          <p className="mt-14 text-center text-xs text-charcoal/70">
            All prices are in {site.currency.code} ({site.currency.symbol}). Bulk prices apply from the minimum quantity shown and may change based on design.
          </p>
        </div>
      </section>
    </>
  );
}
