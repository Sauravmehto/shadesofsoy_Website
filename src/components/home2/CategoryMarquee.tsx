import { categories } from "@/data/categories";

/** Slow CSS marquee of category names — pure CSS, pauses on hover, static for reduced motion. */
export function CategoryMarquee() {
  const row = categories.map((c) => c.label);
  return (
    <div className="overflow-hidden border-y border-gold/30 bg-forest-deep py-5 text-gold-light" aria-label="Candle categories">
      <div className="flex w-max animate-marquee whitespace-nowrap hover:[animation-play-state:paused]">
        {[0, 1].map((dup) => (
          <ul key={dup} className="flex items-center" aria-hidden={dup === 1}>
            {row.map((label) => (
              <li key={label} className="flex items-center">
                <span className="px-8 font-heading text-[1.6rem] tracking-wide">{label}</span>
                <span className="text-gold" aria-hidden>✦</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
