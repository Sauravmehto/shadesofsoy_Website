import Image from "next/image";
import { AtSign, MessageCircle } from "lucide-react";
import { InstagramReels } from "@/components/home/InstagramReels";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { GoldDivider } from "@/components/svg/GoldDivider";
import { highlights, reviewReels } from "@/data/instagram";
import { testimonials } from "@/data/testimonials";
import { waLink } from "@/lib/whatsapp";

const shareLink = waLink(
  "Hello Shades of Soy!\n\nI'd like to share my review of your candles. Here are a few words and a photo:",
);

/**
 * Real reviews only: the client's own review reels from Instagram, written reviews from
 * src/data/testimonials.ts (when there are any), and an invitation to share one.
 */
export function Testimonials() {
  const has = testimonials.length > 0;
  return (
    <section className="section bg-champagne" aria-labelledby="tm-h">
      <div className="container-x">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="eyebrow">From our customers</p>
          <h2 id="tm-h" className="h2 mt-4 text-forest">In their own words</h2>
          <GoldDivider className="mt-6" />
          <p className="mt-6 leading-relaxed text-charcoal/80">
            Kind words from our customers and the visitors to our exhibition stalls.
          </p>
        </Reveal>

        <Reveal className="mt-12">
          <InstagramReels reels={reviewReels} />
        </Reveal>

        {has ? (
          <Stagger className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <StaggerItem key={t.name + t.quote.slice(0, 20)}>
                <figure className="hairline flex h-full flex-col bg-ivory p-7">
                  <blockquote className="flex-1 font-heading text-[1.35rem] leading-snug text-forest">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-4">
                    {t.photo && (
                      <Image src={t.photo} alt={`Photo shared by ${t.name}`} width={56} height={56} className="h-14 w-14 rounded-full object-cover" />
                    )}
                    <span className="text-sm">
                      <strong className="block font-semibold">{t.name}</strong>
                      {t.location && <span className="text-charcoal/70">{t.location}</span>}
                    </span>
                  </figcaption>
                </figure>
              </StaggerItem>
            ))}
          </Stagger>
        ) : (
          <Reveal className="mx-auto mt-8 max-w-xl text-center">
            <div className="flex flex-wrap justify-center gap-3">
              <a href={highlights.reviews.url} target="_blank" rel="noopener noreferrer" className="btn btn-forest">
                <AtSign size={16} aria-hidden /> More reviews on Instagram
              </a>
            </div>
            <p className="mt-8 leading-relaxed text-charcoal/80">
              Lit one of our candles or gifted one to someone special? Send us a few words and a photo. With your
              permission, we&apos;ll feature it here.
            </p>
            <a href={shareLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline-forest mt-5">
              <MessageCircle size={16} aria-hidden /> Share on WhatsApp
            </a>
          </Reveal>
        )}
      </div>
    </section>
  );
}
