import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { BotanicalLine } from "@/components/svg/BotanicalLine";

export function StoryBand() {
  return (
    <section className="section relative overflow-hidden bg-[#ece5d3] text-center" aria-labelledby="band-h">
      <BotanicalLine className="pointer-events-none absolute top-6 left-4 hidden h-[78%] opacity-40 md:block" />
      <BotanicalLine flip className="pointer-events-none absolute top-6 right-4 hidden h-[78%] opacity-40 md:block" />
      <div className="container-x relative max-w-3xl">
        <Reveal>
          <p className="eyebrow">Our story</p>
          <h2 id="band-h" className="display mt-5 !text-[clamp(2.2rem,4.6vw,4rem)] text-forest">
            A little dream, <span className="text-gold-deep">poured with love.</span>
          </h2>
          <p className="mx-auto mt-7 max-w-xl leading-relaxed text-charcoal/80">
            It began in 2020 with bubble candles, YouTube lessons and a very first candle-making kit. One little
            experiment became a passion — and that passion became Shades of Soy.
          </p>
          <Link href="/our-story" className="btn btn-outline-forest mt-9">Read Our Story</Link>
        </Reveal>
      </div>
    </section>
  );
}
