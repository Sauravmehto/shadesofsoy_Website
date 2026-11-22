import Image from "next/image";
import Link from "next/link";
import { Magnetic } from "@/components/motion/MagneticButton";
import { SplitText } from "@/components/motion/SplitText";
import { formatAmount } from "@/lib/format";
import { getProduct } from "@/data/products";

/** Light, editorial hero: type on ivory + a layered photo collage of real catalogue products. */
export function Hero2() {
  const main = getProduct("golden-urli-bowl-candle")!;
  return (
    <section className="relative overflow-hidden bg-ivory">
      <div
        className="pointer-events-none absolute -top-40 -right-40 h-[560px] w-[560px] rounded-full bg-[radial-gradient(closest-side,rgba(201,166,74,0.22),transparent)]"
        aria-hidden
      />
      <div className="container-x relative grid items-center gap-14 py-16 lg:grid-cols-[1fr_1.05fr] lg:py-24">
        <div className="max-w-xl">
          <p className="eyebrow fade-up">Handcrafted organic candles</p>
          <h1 className="display mt-6 text-forest">
            <SplitText text="Light up your" delay={0.1} />
            <br />
            <span className="text-gold-deep">
              <SplitText text="moments." delay={0.4} />
            </span>
          </h1>
          <div className="fade-up" style={{ animationDelay: "0.6s" }}>
            <p className="mt-7 max-w-md leading-relaxed text-charcoal/80">
              Discover thoughtfully handcrafted candles that bring warmth, beauty and a little magic into your
              everyday spaces.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Magnetic>
                <Link href="/shop" className="btn btn-forest">Explore Collection</Link>
              </Magnetic>
              <Link href="/our-story" className="btn btn-outline-forest">Discover Our Story</Link>
            </div>
            <ul className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.68rem] tracking-[0.22em] text-forest uppercase">
              <li>Handcrafted</li>
              <li aria-hidden className="h-3 w-px bg-gold" />
              <li>Custom creations</li>
              <li aria-hidden className="h-3 w-px bg-gold" />
              <li>Bulk &amp; corporate gifting</li>
            </ul>
          </div>
        </div>

        {/* Collage */}
        <div className="relative mx-auto aspect-[5/5.4] w-full max-w-[560px]">
          <div className="absolute inset-y-[6%] right-0 left-[14%] hairline" aria-hidden />
          <div className="absolute inset-y-0 right-[6%] left-[22%] overflow-hidden shadow-soft">
            <Image
              src={main.images[0]}
              alt={`${main.name} (${main.code}) by Shades of Soy`}
              fill
              priority
              sizes="(min-width:1024px) 34vw, 80vw"
              className="object-cover"
            />
          </div>
          <div className="absolute bottom-[-4%] left-0 w-[40%] animate-float overflow-hidden border-[6px] border-ivory shadow-soft">
            <div className="relative aspect-[4/5]">
              <Image src="/images/products/sos-009.jpg" alt="Daisy Blossom Jar candles (SOS-009)" fill sizes="22vw" className="object-cover" />
            </div>
          </div>
          <div className="absolute top-[4%] right-[-3%] hidden w-[30%] overflow-hidden border-[6px] border-ivory shadow-soft sm:block">
            <div className="relative aspect-[4/5]">
              <Image src="/images/products/sos-007.jpg" alt="Lavender Wellness Amber Jar (SOS-007)" fill sizes="16vw" className="object-cover" />
            </div>
          </div>
          <div className="absolute right-[2%] bottom-[8%] bg-forest-deep px-5 py-4 text-ivory shadow-soft">
            <p className="eyebrow !text-[0.58rem]">{main.code}</p>
            <p className="mt-1 font-heading text-lg leading-tight">{main.name}</p>
            <p className="mt-1 text-xs text-ivory/75">
              From {formatAmount(main.bulk && "amount" in main.bulk ? main.bulk.amount : main.retail.amount)} in bulk
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
