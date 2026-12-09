import type { Metadata } from "next";
import { Suspense } from "react";
import { site } from "@/config/site";
import { PageHero } from "@/components/layout/PageHero";
import { ShopBrowser } from "@/components/product/ShopBrowser";

export const metadata: Metadata = {
  title: "The Candle Collection",
  description:
    "Browse Shades of Soy handcrafted candles — jar candles, bowl candles, decorative florals, wax melts and diyas.",
};

export default function ShopPage() {
  return (
    <>
      <PageHero
        eyebrow="Shop"
        title="The Candle Collection"
        text="Handcrafted candles for every mood and occasion. Add pieces to your cart, or send a bulk enquiry for larger orders."
      />
      <section className="section bg-ivory pt-12">
        <div className="container-x">
          <Suspense fallback={<p className="py-20 text-center text-charcoal/70">Loading collection…</p>}>
            <ShopBrowser />
          </Suspense>
          <p className="mt-14 text-center text-xs text-charcoal/70">
            All prices are in {site.currency.code} ({site.currency.symbol}). For bulk orders, use the Bulk Orders page and we will quote on WhatsApp.
          </p>
        </div>
      </section>
    </>
  );
}
