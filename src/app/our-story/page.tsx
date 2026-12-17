import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AtSign } from "lucide-react";
import { InstagramReels } from "@/components/home/InstagramReels";
import { StoryPhotoGrid } from "@/components/home/StoryPhotoGrid";
import { exhibitionReels, highlights } from "@/data/instagram";
import { storyJourneyLinks } from "@/data/story";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { BotanicalLine } from "@/components/svg/BotanicalLine";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Shades of Soy began in 2020 with a little dream — discovering bubble candles, learning candle-making on YouTube and pouring a first experiment into a passion.",
};

// Taken directly from the brand catalogue. Do not add dates or facts that are not in it.
const chapters = [
  { when: "2020", title: "A little dream", text: "We had a little dream — to create something of our own." },
  { when: "The spark", title: "Bubble candles", text: "It started with discovering bubble candles." },
  { when: "Learning", title: "YouTube lessons", text: "We learned candle-making on YouTube." },
  { when: "The first step", title: "Our first kit", text: "We ordered our very first candle-making kit." },
  { when: "A passion", title: "Shades of Soy", text: "One little experiment became a passion. That passion became Shades of Soy." },
  {
    when: "In memory",
    title: "Mojjo",
    text: "Our logo was designed to honour our beloved family member, Mojjo — a reminder that he will always be remembered and remain a part of our story.",
  },
  {
    when: "Together",
    title: "Family & you",
    text: "With the love and support of our family, countless experiments and lots of creativity, we turned a simple idea into a brand that creates handmade candles with love.",
  },
];

export default function OurStoryPage() {
  return (
    <>
      <PageHero eyebrow="Our story" title="A little dream, poured with love." />

      <section className="section relative overflow-hidden bg-ivory">
        <BotanicalLine className="pointer-events-none absolute -left-10 top-10 hidden h-[420px] opacity-40 lg:block" />
        <div className="container-x grid gap-14 lg:grid-cols-[1.2fr_0.8fr]">
          <ol className="relative border-l border-gold/50 pl-8 sm:pl-12">
            {chapters.map((c) => (
              <li key={c.title} className="relative pb-14 last:pb-0">
                <span className="absolute top-2 -left-[calc(2rem+5px)] h-2.5 w-2.5 rotate-45 bg-gold sm:-left-[calc(3rem+5px)]" aria-hidden />
                <Reveal>
                  <p className="eyebrow">{c.when}</p>
                  <h2 className="mt-2 text-[clamp(1.8rem,3vw,2.5rem)] text-forest">{c.title}</h2>
                  <p className="mt-3 max-w-xl leading-relaxed text-charcoal/80">{c.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <Image
              src="/images/brand/logo.jpg"
              alt="Shades of Soy logo, honouring Mojjo"
              width={420}
              height={420}
              className="mx-auto w-full max-w-[420px] shadow-soft"
            />
          </aside>
        </div>
      </section>

      <section className="section bg-champagne" aria-labelledby="bts-h">
        <div className="container-x max-w-4xl">
          <Reveal className="mb-10 text-center">
            <p className="eyebrow">Behind the scenes</p>
            <h2 id="bts-h" className="h2 mt-4 text-forest">How it all began</h2>
          </Reveal>
          <div className="pb-8">
            <StoryPhotoGrid />
          </div>
          <Reveal className="mx-auto mt-6 max-w-3xl border border-gold/40 bg-ivory px-6 py-7 sm:px-8">
            <p className="eyebrow text-center">From our journey</p>
            <ul className="mt-4 space-y-3 text-center text-sm leading-relaxed">
              {storyJourneyLinks.map((item) => (
                <li key={item.url}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-sweep pb-0.5 text-forest hover:text-forest-deep"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section bg-ivory" aria-labelledby="stall-h">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Exhibitions</p>
            <h2 id="stall-h" className="h2 mt-4 text-forest">From our little candle studio to a stall full of love</h2>
            <p className="mt-5 leading-relaxed text-charcoal/80">
              A little glimpse of the Shades of Soy exhibition stall — filled with handcrafted soy wax candles, unique
              designs, beautiful fragrances, festive vibes and lots of love. From pouring our first candle to
              showcasing our creations at an exhibition, this journey means the world to us.
            </p>
          </Reveal>
          <Reveal className="mt-12">
            <InstagramReels reels={exhibitionReels} />
          </Reveal>
          <Reveal className="mt-10 text-center">
            <a href={highlights.nightMarket.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline-forest">
              <AtSign size={16} aria-hidden /> Night Market 2024 on Instagram
            </a>
          </Reveal>
        </div>
      </section>

      <section className="section bg-forest-deep text-center text-ivory grain">
        <div className="container-x relative max-w-2xl">
          <Reveal>
            <p className="font-heading text-[clamp(1.6rem,3vw,2.3rem)] leading-snug text-gold-light">
              &ldquo;Today, every candle we pour carries a little piece of that original dream.&rdquo;
            </p>
            <p className="mt-8 leading-relaxed text-ivory/75">
              To everyone who has ordered, supported, shared, or simply visited our page — thank you for being a part
              of our journey. This dream continues because of you.
            </p>
            <Link href="/shop" className="btn btn-gold mt-9">Explore the collection</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
