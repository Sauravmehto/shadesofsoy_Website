import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { BotanicalLine } from "@/components/svg/BotanicalLine";
import { CandleStage } from "@/components/three/CandleStage";

export function StoryTeaser() {
  return (
    <section className="section relative overflow-hidden bg-forest-deep text-ivory grain" aria-labelledby="story-h">
      <BotanicalLine className="pointer-events-none absolute -right-8 top-8 hidden h-[80%] opacity-25 md:block" />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="relative mx-auto h-[300px] w-full max-w-[340px] lg:h-[420px]">
          <div className="absolute inset-0 hairline" aria-hidden />
          <CandleStage variant="flame" className="h-full w-full" />
        </Reveal>
        <div>
          <Reveal>
            <p className="eyebrow">Our Story</p>
            <h2 id="story-h" className="h2 mt-4 text-ivory">A little dream, poured with love.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-7 max-w-xl space-y-4 leading-relaxed text-ivory/75">
              <p>
                Shades of Soy began in 2020 with a dream to create something of our own. After discovering bubble
                candles, learning candle-making on YouTube and ordering our very first candle-making kit, one little
                experiment became a passion — and that passion became Shades of Soy.
              </p>
              <p>
                Our logo honours our beloved family member, Mojjo, who will always remain a part of our story.
              </p>
            </div>
            <Link href="/our-story" className="btn btn-outline-gold mt-9">Read Our Story</Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
