"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export function StorySidebarSlider({ slides }: { slides: readonly string[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    const timer = window.setInterval(() => {
      setActive((cur) => (cur + 1) % slides.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <aside className="relative lg:sticky lg:top-28 lg:self-start">
      <div className="relative mx-auto w-full max-w-[656px]">
        <div className="absolute top-0 right-0 z-20 w-[120px] translate-x-6 -translate-y-5 border border-gold/45 bg-ivory/95 p-2 shadow-soft backdrop-blur-sm">
          <Image
            src="/images/brand/logo.jpg"
            alt="Shades of Soy logo, honouring Mojjo"
            width={120}
            height={120}
            className="h-auto w-full"
          />
        </div>

        <div className="relative mt-16 h-[948px] overflow-hidden border border-gold/40 bg-champagne shadow-soft">
          {slides.map((src, i) => (
            <Image
              key={src}
              src={src}
              alt={`Our story slider image ${i + 1}`}
              fill
              unoptimized
              sizes="(min-width:1024px) 656px, 94vw"
              className={`object-contain object-center p-2 transition-opacity duration-700 ${i === active ? "opacity-100" : "opacity-0"}`}
              priority={i === 0}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/25 to-transparent" aria-hidden />
        </div>

        <div className="mt-3 flex items-center justify-center gap-1.5" aria-label="Story slider indicators">
          {slides.map((src, i) => (
            <span key={src} className={`h-1.5 w-6 ${i === active ? "bg-forest" : "bg-gold/45"}`} aria-hidden />
          ))}
        </div>
      </div>
    </aside>
  );
}
