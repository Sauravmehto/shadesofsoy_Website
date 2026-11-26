import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { GoldDivider } from "@/components/svg/GoldDivider";
import { testimonials } from "@/data/testimonials";
import { waLink } from "@/lib/whatsapp";

const shareLink = waLink(
  "Hello Shades of Soy!\n\nI'd like to share my review of your candles. Here are a few words and a photo:",
);

/** Shows only real reviews from src/data/testimonials.ts; otherwise invites customers to share one. */
export function Testimonials() {
  const has = testimonials.length > 0;
  return (
    <section className="section bg-champagne" aria-labelledby="tm-h">
      <div className="container-x">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="eyebrow">From our customers</p>
          <h2 id="tm-h" className="h2 mt-4 text-forest">{has ? "In their own words" : "Share your Shades of Soy story"}</h2>
          <GoldDivider className="mt-6" />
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
            <p className="leading-relaxed text-charcoal/80">
              Lit one of our candles or gifted one to someone special? Send us a few words and a photo. With your
              permission, we&apos;ll feature it here.
            </p>
            <a href={shareLink} target="_blank" rel="noopener noreferrer" className="btn btn-forest mt-7">
              <MessageCircle size={16} aria-hidden /> Share on WhatsApp
            </a>
          </Reveal>
        )}
      </div>
    </section>
  );
}
