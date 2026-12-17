import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { GiftBoxBuilder } from "@/components/custom/GiftBoxBuilder";
import { GiftBoxSteps } from "@/components/custom/GiftBoxSteps";
import { GiftBoxVisual } from "@/components/custom/GiftBoxVisual";
import { MakeItYours } from "@/components/custom/MakeItYours";
import { CustomOrderForm } from "@/components/forms/CustomOrderForm";
import { CustomOrderFormFromLink } from "@/components/forms/CustomOrderFormFromLink";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { ProductImage } from "@/components/product/ProductImage";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Custom Gifting",
  description:
    "Create your own Shades of Soy gift box — choose your candles, add thoughtful extras and a gift message — or send a custom enquiry for a candle made around your occasion.",
};

const ideas = ["Festive décor", "Gifting", "Special occasions", "Your own theme"];

export default function CustomGiftingPage() {
  // The base wooden bowl design is hidden here because the four colour variants are shown separately.
  const customizable = products.filter((p) => p.customizable && p.code !== "SOS-001");

  return (
    <>
      <PageHero
        eyebrow="Custom gifting"
        title="Custom Gifting"
        text="Build a gift box from our candles, or tell us about the candle you have in mind."
      >
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <a href="#gift-box" className="btn btn-gold">Create Your Own Gift Box</a>
          <a href="#custom-enquiry" className="btn btn-outline-gold">Custom Enquiry</a>
        </div>
      </PageHero>

      {/* ---------------- A. Create Your Own Gift Box ---------------- */}
      <section id="gift-box" className="section scroll-mt-20 bg-ivory" aria-labelledby="gb-h">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Personalised gifting</p>
            <h2 id="gb-h" className="h2 mt-4 text-forest">Create Your Own Gift Box</h2>
            <p className="mt-5 max-w-lg leading-relaxed text-charcoal/80">
              A handcrafted gift, put together by you. Choose one or more candles, add a few thoughtful extras
              and a personal message — we pack everything together in one box.
            </p>
            <ul className="mt-6 space-y-2 text-sm leading-relaxed text-charcoal/85">
              <li><strong className="font-semibold text-forest">Candle selection</strong> — pick one or more candles from our whole collection.</li>
              <li><strong className="font-semibold text-forest">Add-on selection</strong> — wax melts, floating candles, diyas and more.</li>
              <li><strong className="font-semibold text-forest">Your message</strong> — we add your words to the box.</li>
            </ul>
            <a href="#build" className="btn btn-forest mt-8">Build Your Gift Box</a>
          </Reveal>
          <Reveal delay={0.1}>
            <GiftBoxVisual />
          </Reveal>
        </div>
      </section>

      <GiftBoxSteps />

      <section id="build" className="section scroll-mt-20 bg-champagne" aria-labelledby="build-h">
        <div className="container-x">
          <Reveal className="mb-10 max-w-xl">
            <p className="eyebrow">Gift box builder</p>
            <h2 id="build-h" className="h2 mt-4 text-forest">Build your gift box</h2>
          </Reveal>
          <GiftBoxBuilder />
        </div>
      </section>

      {/* ---------------- B. Custom Enquiry ---------------- */}
      <section id="custom-enquiry" className="section scroll-mt-20 bg-ivory" aria-labelledby="ce-h">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Your own request</p>
            <h2 id="ce-h" className="h2 mt-4 text-forest">Custom Enquiry</h2>
            <p className="mt-4 leading-relaxed text-charcoal/80">
              Have something specific in mind? Send us your own request — colours, theme, occasion and quantity — and
              we&apos;ll reply on WhatsApp. These designs can be customized; pricing for custom designs can vary, so we
              confirm details with you first.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Ideas and occasions">
              {ideas.map((i) => (
                <li key={i} className="border border-gold/60 bg-champagne px-4 py-2 text-xs text-forest">{i}</li>
              ))}
            </ul>
            <a href="#request" className="btn btn-forest mt-7">Describe your candle</a>
          </Reveal>
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4 xl:grid-cols-5" aria-label="Designs that can be customized">
            {customizable.map((p) => (
              <li key={p.code}>
                <Link href={`/shop/${p.slug}`} className="group block hairline bg-white/50">
                  <ProductImage product={p} sizes="(min-width:1024px) 20vw, 50vw" />
                  <div className="p-3">
                    <p className="eyebrow !text-[0.58rem]">{p.code}</p>
                    <p className="font-heading text-lg leading-tight text-forest">{p.name}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <MakeItYours />

      <section id="request" className="section scroll-mt-24 bg-champagne" aria-labelledby="req-h">
        <div className="container-x max-w-3xl">
          <Reveal className="text-center">
            <p className="eyebrow">Custom enquiry</p>
            <h2 id="req-h" className="h2 mt-4 text-forest">Describe Your Candle</h2>
            <p className="mt-3 text-sm text-charcoal/75">Your request opens in WhatsApp, ready to send.</p>
          </Reveal>
          <div className="mt-10">
            <Suspense fallback={<CustomOrderForm />}>
              <CustomOrderFormFromLink />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
