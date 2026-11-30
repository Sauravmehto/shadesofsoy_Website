import type { Metadata } from "next";
import Link from "next/link";
import { BulkEnquiryForm } from "@/components/forms/BulkEnquiryForm";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ProductCard } from "@/components/product/ProductCard";
import { getProduct } from "@/data/products";

export const metadata: Metadata = {
  title: "Bulk & Corporate Orders",
  description:
    "Bulk and corporate candle orders from Shades of Soy — festive, corporate and event gifting. See bulk prices and minimum quantities, and send a bulk enquiry on WhatsApp.",
};

const why = [
  { t: "Handcrafted, hand-poured", d: "Every candle is made by hand with care." },
  { t: "Bulk pricing on every design", d: "Clear minimum quantities and bulk prices on each product page." },
  { t: "Customizable designs", d: "Colours and designs can be tailored on selected products." },
];

const occasions = [
  { t: "Festive gifting", d: "Bowl candles, diyas and floral designs for festive décor and gifting." },
  { t: "Corporate gifting", d: "Thoughtful candles for clients, teams and celebrations." },
  { t: "Wedding & event gifting", d: "Memorable keepsakes for guests and special occasions." },
];

const featured = ["golden-urli-bowl-candle", "the-wooden-bowl-candle", "daisy-blossom-jar", "diya-set-of-6"]
  .map(getProduct)
  .filter((p) => !!p);

export default function BulkOrdersPage() {
  return (
    <>
      <PageHero
        eyebrow="Bulk & corporate orders"
        title="Thoughtful gifting. Beautifully handcrafted."
        text="Make your celebrations more memorable with thoughtfully designed candles and personalized gifting options."
      >
        <a href="#enquiry" className="btn btn-gold mt-9">Send a bulk enquiry</a>
      </PageHero>

      <section className="section bg-ivory" aria-labelledby="why-h">
        <div className="container-x">
          <Reveal className="mx-auto max-w-xl text-center">
            <p className="eyebrow">Why Shades of Soy</p>
            <h2 id="why-h" className="h2 mt-4 text-forest">Gifts with a story</h2>
          </Reveal>
          <Stagger className="mt-12 grid gap-px bg-gold/40 md:grid-cols-3">
            {why.map((w) => (
              <StaggerItem key={w.t} className="bg-ivory p-8 text-center">
                <h3 className="text-2xl text-forest">{w.t}</h3>
                <p className="mx-auto mt-2 max-w-[17rem] text-sm text-charcoal/70">{w.d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section bg-forest-deep text-ivory grain" aria-labelledby="occ-h">
        <div className="container-x relative">
          <h2 id="occ-h" className="sr-only">Gifting occasions</h2>
          <Stagger className="grid gap-6 md:grid-cols-3">
            {occasions.map((o) => (
              <StaggerItem key={o.t} className="hairline p-8">
                <h3 className="text-[1.8rem] text-gold-light">{o.t}</h3>
                <p className="mt-3 text-ivory/75">{o.d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section bg-ivory" aria-labelledby="fg-h">
        <div className="container-x">
          <Reveal className="mx-auto max-w-xl text-center">
            <p className="eyebrow">Popular for gifting</p>
            <h2 id="fg-h" className="h2 mt-4 text-forest">Featured gifting products</h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {featured.map((p) => p && <ProductCard key={p.code} product={p} />)}
          </div>
          <p className="mt-10 text-center text-sm text-charcoal/65">
            Looking for something else? <Link href="/shop" className="underline decoration-gold underline-offset-4">Browse the full collection</Link>.
          </p>
        </div>
      </section>

      <section id="enquiry" className="section scroll-mt-24 bg-champagne" aria-labelledby="enq-h">
        <div className="container-x max-w-3xl">
          <Reveal className="text-center">
            <p className="eyebrow">Bulk enquiry</p>
            <h2 id="enq-h" className="h2 mt-4 text-forest">Tell us about your bulk order</h2>
            <p className="mt-3 text-sm text-charcoal/70">We&apos;ll continue the conversation with you on WhatsApp.</p>
          </Reveal>
          <div className="mt-10">
            <BulkEnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
