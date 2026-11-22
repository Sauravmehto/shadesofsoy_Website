"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, type ReactNode } from "react";

/** Native scroll-snap carousel (no carousel library) with prev/next buttons. */
export function SnapRow({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const go = (dir: 1 | -1) =>
    ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: "smooth" });

  const btn =
    "grid h-12 w-12 place-items-center border border-forest/30 text-forest transition-colors hover:border-forest hover:bg-forest hover:text-ivory";

  return (
    <div>
      <div className="mb-6 flex justify-end gap-2">
        <button className={btn} onClick={() => go(-1)} aria-label="Previous designs">
          <ChevronLeft size={20} />
        </button>
        <button className={btn} onClick={() => go(1)} aria-label="Next designs">
          <ChevronRight size={20} />
        </button>
      </div>
      <div
        ref={ref}
        tabIndex={0}
        aria-label="Scrollable list of designs"
        // No CSS `scroll-smooth` here: it triggers a snap-scroll during page load, which stops Chrome
        // from reporting LCP for the whole page. The arrow buttons already scroll smoothly via scrollBy().
        className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:-mx-10 sm:px-10 [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
    </div>
  );
}
