import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { GoldDivider } from "@/components/svg/GoldDivider";
import { CandleStage } from "@/components/three/CandleStage";

/** Mid-page 3D moment: the candle sits left, a short brand statement right. Copy is from the catalogue. */
export function Spotlight3D() {
  return (
    <section className="section relative overflow-hidden bg-forest-gradient text-ivory grain" aria-labelledby="spot-h">
      <div className="container-x relative grid items-center gap-10 lg:grid-cols-2">
        <div className="relative mx-auto h-[420px] w-full max-w-[520px] lg:h-[560px]">
          <div className="pointer-events-none absolute inset-x-[10%] inset-y-[4%] hairline opacity-60" aria-hidden />
          <CandleStage variant="hero" className="h-full w-full" />
        </div>
        <Reveal>
          <p className="eyebrow">Hand-poured</p>
          <h2 id="spot-h" className="h2 mt-4">Light that&apos;s better for you, better for the planet.</h2>
          <GoldDivider className="!justify-start my-7" />
          <p className="max-w-md leading-relaxed text-ivory/75">
            Experience the warmth of consciously crafted candles, hand-poured with care using natural soy wax —
            designed to create a beautiful ambience. Organic. Hand-poured. Made with love in India.
          </p>
          <Link href="/shop" className="btn btn-gold mt-9">Shop the collection</Link>
        </Reveal>
      </div>
    </section>
  );
}
