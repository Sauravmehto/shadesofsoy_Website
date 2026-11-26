import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { StoryPhotoGrid } from "./StoryPhotoGrid";

/** Our Story — original logo, catalogue-based introduction and behind-the-scenes photos. No flame graphic. */
export function StorySection() {
  return (
    <section className="section bg-ivory" aria-labelledby="story-h">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <Reveal>
          <Image src="/images/brand/logo.jpg" alt="Shades of Soy logo" width={132} height={132} className="h-[132px] w-[132px]" />
          <p className="eyebrow mt-8">Our Story</p>
          <h2 id="story-h" className="h2 mt-3 text-forest">A little dream, poured with love.</h2>
          <div className="mt-6 max-w-lg space-y-4 leading-relaxed text-charcoal/80">
            <p>
              In 2020, we had a little dream — to create something of our own. It started with discovering bubble
              candles, learning candle-making on YouTube and ordering our very first candle-making kit.
            </p>
            <p>
              One little experiment became a passion, and that passion became Shades of Soy. Our logo honours our beloved
              family member, Mojjo, who will always remain a part of our story.
            </p>
          </div>
          <Link href="/our-story" className="btn btn-outline-forest mt-8">Read Our Story</Link>
        </Reveal>
        <Reveal delay={0.1} className="sm:pb-8">
          <StoryPhotoGrid />
        </Reveal>
      </div>
    </section>
  );
}
