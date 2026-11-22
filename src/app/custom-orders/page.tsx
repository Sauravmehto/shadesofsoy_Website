import type { Metadata } from "next";
import Link from "next/link";
import { CustomOrderForm } from "@/components/forms/CustomOrderForm";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { ProductImage } from "@/components/product/ProductImage";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Custom Orders",
  description:
    "Request customized Shades of Soy candles — choose colours and designs to suit your occasion, preference or theme, then enquire on WhatsApp.",
};

const ideas = ["Festive décor", "Gifting", "Special occasions", "Your own theme"];

export default async function CustomOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string; colour?: string }>;
}) {
  const { product, colour } = await searchParams;
  // Sanitise the free-text colour pre-fill coming from the Home 3 studio link.
  const defaultColours = colour?.replace(/[^\p{L}\p{N} &,+-]/gu, "").slice(0, 80) || undefined;
  const customizable = products.filter((p) => p.customizable);
  const defaultType = customizable.find((p) => p.code === product);

  return (
    <>
      <PageHero
        eyebrow="Custom orders"
        title="Candles made around your occasion"
        text="Colours and designs can be customized to suit your preference, occasion or theme on selected designs."
      >
        <a href="#request" className="btn btn-gold mt-9">Request a custom candle</a>
      </PageHero>

      <section className="section bg-ivory" aria-labelledby="insp-h">
        <div className="container-x">
          <Reveal className="max-w-xl">
            <p className="eyebrow">Inspiration</p>
            <h2 id="insp-h" className="h2 mt-4 text-forest">Designs that can be customized</h2>
            <p className="mt-3 text-sm text-charcoal/70">
              These designs offer customization. Other designs are made as shown and can&apos;t be customized.
            </p>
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

      <section className="section bg-forest-deep text-ivory grain" aria-labelledby="occ-h">
        <div className="container-x relative grid gap-10 md:grid-cols-2">
          <Reveal>
            <p className="eyebrow">What can be customized</p>
            <h2 id="occ-h" className="h2 mt-4">Colours and designs, your way.</h2>
            <p className="mt-5 max-w-md leading-relaxed text-ivory/75">
              Tell us your colour palette and the theme you have in mind. Pricing for custom designs can vary by design, so we&apos;ll confirm details with you on WhatsApp.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow">Ideas &amp; occasions</p>
            <ul className="mt-5 grid grid-cols-2 gap-px bg-gold/30">
              {ideas.map((i) => (
                <li key={i} className="bg-forest-deep px-5 py-6 font-heading text-xl text-gold-light">
                  {i}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section id="request" className="section scroll-mt-24 bg-[#ece5d3]" aria-labelledby="req-h">
        <div className="container-x max-w-3xl">
          <Reveal className="text-center">
            <p className="eyebrow">Custom enquiry</p>
            <h2 id="req-h" className="h2 mt-4 text-forest">Describe your candle</h2>
          </Reveal>
          <div className="mt-10">
            <CustomOrderForm
              defaultType={defaultType ? `${defaultType.name} (${defaultType.code})` : undefined}
              defaultColours={defaultColours}
            />
          </div>
        </div>
      </section>
    </>
  );
}
