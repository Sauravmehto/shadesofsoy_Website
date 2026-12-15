import { ArrowUpRight } from "lucide-react";
import type { InstagramReel } from "@/data/instagram";

/**
 * The brand's own reels, played by Instagram's embed (no script). The plain embed is used, not the
 * captioned one, because old captions carry an outdated phone number and "DM to order".
 */
export function InstagramReels({ reels }: { reels: InstagramReel[] }) {
  return (
    <ul className="grid justify-center gap-6 sm:grid-cols-2 lg:grid-cols-3" data-testid="instagram-reels">
      {reels.map((r) => (
        <li key={r.id} className="mx-auto w-full max-w-[340px]">
          <div className="hairline overflow-hidden bg-white">
            <iframe
              src={`https://www.instagram.com/reel/${r.id}/embed/`}
              title={`Instagram reel: ${r.title}`}
              loading="lazy"
              scrolling="no"
              allow="encrypted-media; picture-in-picture; fullscreen"
              className="block h-[600px] w-full border-0"
            />
          </div>
          <a
            href={`https://www.instagram.com/reel/${r.id}/`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-start justify-between gap-3 font-heading text-lg leading-snug text-forest hover:text-gold-deep"
          >
            {r.title}
            <ArrowUpRight size={18} className="mt-1 shrink-0" aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}
