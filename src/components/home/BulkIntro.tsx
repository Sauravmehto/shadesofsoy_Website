import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

const points = [
  "Tell us what you need and how many",
  "Colours and designs can be customized on selected candles",
  "Send your enquiry — we reply on WhatsApp with details and pricing",
];

export function BulkIntro() {
  return (
    <section className="section bg-champagne" aria-labelledby="bi-h">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-[440px]">
          <div className="pointer-events-none absolute inset-0 translate-x-4 translate-y-4 border border-gold" aria-hidden />
          <div className="relative aspect-[4/5] overflow-hidden shadow-soft">
            <Image
              src="/images/products/sos-003.jpg"
              alt="The Glass Garden Bowl Candle by Shades of Soy"
              fill
              sizes="(min-width:1024px) 440px, 90vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow eyebrow-lg">Bulk Orders</p>
          <h2 id="bi-h" className="h2 mt-4 text-forest">Gifting for many, made by hand.</h2>
          <p className="mt-5 max-w-lg leading-relaxed text-charcoal/80">
            From festive hampers to celebrations and team gifts, choose candles in quantity for the people you want to thank.
          </p>
          <ul className="mt-6 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex gap-3 text-sm leading-relaxed">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center bg-forest text-gold-light">
                  <Check size={12} aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <Link href="/bulk-gifting" className="btn btn-forest mt-8">Plan a bulk order</Link>
        </Reveal>
      </div>
    </section>
  );
}
