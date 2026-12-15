import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import type { InstagramReel } from "@/data/instagram";

/**
 * The brand's own reels as tall cards: the reel's cover picture, its title and a play button.
 * A card opens the reel on Instagram in a new tab. (Instagram's embedded player does not play reels inside
 * other websites — it only shows the cover and sends people to Instagram — so the cards link there directly.)
 * Covers live in /public/images/instagram/reel-<id>.jpg (saved from the reels' own cover frames).
 */
export function InstagramReels({ reels }: { reels: InstagramReel[] }) {
  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" data-testid="instagram-reels">
      {reels.map((r) => (
        <li key={r.id} className="mx-auto w-full max-w-[320px]">
          <a
            href={`https://www.instagram.com/reel/${r.id}/`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Watch on Instagram: ${r.title}`}
            className="group relative block aspect-[9/16] w-full overflow-hidden bg-forest-deep shadow-[0_18px_40px_-24px_rgba(2,28,13,0.55)] ring-1 ring-gold/40 transition duration-300 hover:-translate-y-1 hover:ring-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <Image
              src={r.cover}
              alt=""
              fill
              sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 90vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/5 to-forest-deep/25" aria-hidden />
            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 bg-forest-deep/70 px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-gold-light backdrop-blur-sm">
              <Play size={10} className="fill-current" aria-hidden /> Reel
            </span>
            <span className="absolute inset-x-0 bottom-0 p-5">
              <span className="block font-heading text-[1.35rem] leading-snug text-ivory">{r.title}</span>
              <span className="mt-4 flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold-light/80 bg-forest-deep/40 text-ivory transition duration-300 group-hover:bg-gold group-hover:text-forest-deep">
                  <Play size={16} className="ml-0.5 fill-current" aria-hidden />
                </span>
                <span className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-gold-light">
                  Watch on Instagram
                </span>
                <ArrowUpRight size={16} className="ml-auto text-gold-light transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
