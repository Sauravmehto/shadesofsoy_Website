import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { site } from "@/config/site";
import { instagramItems } from "@/data/instagram";

/** The brand's own posts and reels only (src/data/instagram.ts). No third-party embed scripts. */
export function InstagramGallery() {
  return (
    <section className="section bg-ivory" aria-labelledby="ig-h">
      <div className="container-x">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="eyebrow">Instagram</p>
          <h2 id="ig-h" className="h2 mt-4 text-forest">@{site.instagram.handle}</h2>
          <p className="mt-3 text-sm text-charcoal/75">See our latest creations, reels and more design ideas.</p>
        </Reveal>
        <Stagger className="mt-12 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {instagramItems.map((item) => (
            <StaggerItem key={item.url}>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${item.alt} ${item.type} on Instagram`}
                className="group hairline relative block aspect-square overflow-hidden bg-champagne"
              >
                <Image src={item.image} alt="" fill sizes="(min-width:1024px) 16vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                {item.type === "reel" && (
                  <span className="absolute top-2 right-2 grid h-8 w-8 place-items-center bg-forest-deep/80 text-gold-light" aria-hidden>
                    <Play size={14} />
                  </span>
                )}
                <span className="absolute inset-0 grid place-items-center bg-forest-deep/70 text-gold-light opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <ArrowUpRight size={26} aria-hidden />
                </span>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-10 text-center">
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline-forest">
            Follow @{site.instagram.handle}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
