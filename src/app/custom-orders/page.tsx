import type { Metadata } from "next";
import Link from "next/link";
import { MakeItYours } from "@/components/custom/MakeItYours";
import { CustomOrderForm } from "@/components/forms/CustomOrderForm";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { ProductImage } from "@/components/product/ProductImage";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Custom Gifting",
  description:
    "Custom candle gifting by Shades of Soy — choose colours and designs to suit your occasion, preference or theme, then enquire on WhatsApp.",
};

const ideas = ["Festive décor", "Gifting", "Special occasions", "Your own theme"];

export default async function CustomGiftingPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string; colour?: string }>;
}) {
  const { product, colour } = await searchParams;
  // Sanitise the free-text colour pre-fill coming from the "Make It Yours" link.
  const defaultColours = colour?.replace(/[^\p{L}\p{N} &,+-]/gu, "").slice(0, 80) || undefined;
  const customizable = products.filter((p) => p.customizable);
  const defaultType = customizable.find((p) => p.code === product);

  return (
    <>
      <PageHero
        eyebrow="Custom gifting"
        title="Candles made around your occasion"
        text="Colours and designs can be customized to suit your preference, occasion or theme on selected designs."
      >
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <a href="#make-it-yours" className="btn btn-gold">Make it yours</a>
          <a href="#request" className="btn btn-outline-gold">Send an enquiry</a>
        </div>
      </PageHero>

      <section className="section bg-ivory" aria-labelledby="insp-h">
        <div className="container-x">
          <Reveal className="max-w-xl">
            <p className="eyebrow">Inspiration</p>
            <h2 id="insp-h" className="h2 mt-4 text-forest">Designs that can be customized</h2>
            <p className="mt-3 text-sm text-charcoal/75">
              These designs offer customization; others are made as shown. Pricing for custom designs can vary, so we
              confirm details with you on WhatsApp.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Ideas and occasions">
              {ideas.map((i) => (
                <li key={i} className="border border-gold/60 bg-champagne px-4 py-2 text-xs text-forest">{i}</li>
              ))}
            </ul>
          </Reveal>
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4 xl:grid-cols-5">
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
            <h2 id="req-h" className="h2 mt-4 text-forest">Describe your candle</h2>
          </Reveal>
          <div className="mt-10">
            {/* key: remounts so a new "Make It Yours" choice fills the field (defaults apply on mount only). */}
            <CustomOrderForm
              key={defaultColours ?? "blank"}
              defaultType={defaultType ? `${defaultType.name} (${defaultType.code})` : undefined}
              defaultColours={defaultColours}
            />
          </div>
        </div>
      </section>
    </>
  );
}
