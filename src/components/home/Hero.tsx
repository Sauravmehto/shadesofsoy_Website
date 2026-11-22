import Link from "next/link";
import { SplitText } from "@/components/motion/SplitText";
import { Magnetic } from "@/components/motion/MagneticButton";
import { BotanicalLine } from "@/components/svg/BotanicalLine";
import { CandleStage } from "@/components/three/CandleStage";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-forest-gradient text-ivory grain">
      <BotanicalLine flip className="pointer-events-none absolute right-0 bottom-0 hidden h-[60%] opacity-25 xl:block" />

      <div className="container-x relative grid min-h-[calc(100svh-var(--header-h)-40px)] items-center gap-4 py-14 lg:grid-cols-[1.05fr_1fr] lg:py-8">
        <div className="relative z-10 max-w-[38rem]">
          <p className="eyebrow fade-up">Handcrafted organic candles</p>
          <h1 className="display mt-6 text-ivory">
            <SplitText text="Light up your" delay={0.1} />
            <br />
            <em className="font-light text-gold-light not-italic">
              <SplitText text="moments." delay={0.4} />
            </em>
          </h1>
          <div className="fade-up" style={{ animationDelay: "0.6s" }}>
            <p className="mt-7 max-w-md text-[1.02rem] leading-relaxed text-ivory/75">
              Discover thoughtfully handcrafted candles that bring warmth, beauty and a little magic into your
              everyday spaces.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Magnetic>
                <Link href="/shop" className="btn btn-gold">
                  Explore Collection
                </Link>
              </Magnetic>
              <Link href="/our-story" className="btn btn-outline-gold">
                Discover Our Story
              </Link>
            </div>
          </div>
        </div>

        <div className="relative h-[420px] sm:h-[520px] lg:h-[680px]">
          <div className="pointer-events-none absolute inset-x-[8%] inset-y-[6%] hairline opacity-60" aria-hidden />
          <div
            className="pointer-events-none absolute left-1/2 top-[46%] h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 animate-glow rounded-full bg-[radial-gradient(closest-side,rgba(228,198,106,0.28),transparent)]"
            aria-hidden
          />
          <CandleStage variant="hero" className="h-full w-full" />
        </div>
      </div>
    </section>
  );
}
