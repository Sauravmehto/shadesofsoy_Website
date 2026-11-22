import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

/** Story copy comes straight from the catalogue — no added history. */
export function AboutSplit() {
  return (
    <section className="section bg-ivory" aria-labelledby="ab3-h">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-[460px]">
          <div className="pointer-events-none absolute inset-0 translate-x-4 translate-y-4 hairline" aria-hidden />
          <div className="relative aspect-[4/5] overflow-hidden shadow-soft">
            <Image
              src="/images/products/sos-001.jpg"
              alt="The Wooden Bowl Candle (SOS-001) by Shades of Soy"
              fill
              sizes="(min-width:1024px) 460px, 90vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="eyebrow">About Shades of Soy</p>
          <h2 id="ab3-h" className="h2 mt-4 text-forest">A little dream, poured with love.</h2>
          <div className="mt-6 max-w-lg space-y-4 leading-relaxed text-charcoal/80">
            <p>
              Shades of Soy began in 2020 with a dream to create something of our own. After discovering bubble candles,
              learning candle-making on YouTube and ordering our first candle-making kit, one little experiment became a
              passion.
            </p>
            <p>Our logo honours our beloved family member, Mojjo — a part of our story, always.</p>
          </div>
          <Link href="/our-story" className="btn btn-outline-forest mt-8">Read Our Story</Link>
        </Reveal>
      </div>
    </section>
  );
}
