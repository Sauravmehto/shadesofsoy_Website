"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { GiftBoxVisual } from "@/components/custom/GiftBoxVisual";
import { heroSlides, type HeroMedia } from "@/data/hero";

const INTERVAL = 6000;

function Media({ media, active, priority, light }: { media: HeroMedia; active: boolean; priority: boolean; light?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (active && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) void v.play().catch(() => {});
    else v.pause();
  }, [active]);

  if (media.type === "giftbox")
    return (
      <div className="absolute inset-0 grid place-items-center bg-champagne p-6 sm:p-10">
        <div className="h-full max-h-full aspect-square max-w-full">
          <GiftBoxVisual />
        </div>
      </div>
    );

  if (media.type === "collage")
    return (
      <div className="absolute inset-0 grid grid-cols-3 gap-1 bg-forest-deep sm:gap-1.5" data-testid="hero-collage">
        {media.items.map((m, k) => (
          <Link key={m.src} href={m.href} className="group relative overflow-hidden" draggable={false}>
            <Image
              src={m.src}
              alt={m.alt}
              fill
              priority={priority && k === 0}
              sizes="(min-width:1024px) 22vw, 34vw"
              draggable={false}
              className="object-cover transition-transform duration-[900ms] group-hover:scale-[1.05]"
              style={m.position ? { objectPosition: m.position } : undefined}
            />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-deep/90 to-transparent px-2 pt-10 pb-3 text-center font-heading text-[0.95rem] leading-tight text-ivory sm:text-xl">
              {m.label}
            </span>
          </Link>
        ))}
      </div>
    );

  if (media.type === "video")
    return (
      <video
        ref={video}
        src={media.src}
        poster={media.poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={media.alt}
        className="absolute inset-0 h-full w-full object-cover"
      />
    );

  if (media.fit === "contain")
    // Whole picture on the brand-green panel; its edges fade out so no box or frame shows.
    return (
      <div className="absolute inset-0 grid place-items-center">
        <div className="relative aspect-square h-full max-w-full [mask-image:radial-gradient(closest-side,#000_68%,transparent)]">
          <Image src={media.src} alt={media.alt} fill priority={priority} sizes="(min-width:1024px) 660px, 100vw" draggable={false} className="object-cover" />
        </div>
      </div>
    );

  return (
    <Image
      src={media.src}
      alt={media.alt}
      fill
      priority={priority}
      sizes="(min-width:1024px) 68vw, 100vw"
      quality={90}
      draggable={false}
      // On light slides the picture's left edge fades into the cream text panel, as in the client's mockups.
      className={`object-cover ${light ? "lg:[mask-image:linear-gradient(to_right,transparent,#000_22%)]" : ""}`}
      style={media.position ? { objectPosition: media.position } : undefined}
    />
  );
}

/** Full-width banner: brand-green text panel beside large brand photography (video-ready). */
export function HeroSlider() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hold, setHold] = useState(false);
  const [reduce, setReduce] = useState(false);
  const startX = useRef<number | null>(null);
  const swiped = useRef(false);
  const n = heroSlides.length;

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // Restarts after any manual change; pauses on hover / focus, the pause button and reduced motion.
  useEffect(() => {
    if (!playing || hold || reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), INTERVAL);
    return () => clearInterval(t);
  }, [playing, hold, reduce, i, n]);

  const go = (d: number) => setI((v) => (v + d + n) % n);
  const arrow =
    "absolute z-10 hidden h-11 w-11 place-items-center border border-gold/60 bg-forest-deep/70 text-gold-light transition-colors hover:bg-gold hover:text-forest-deep lg:grid lg:top-1/2 lg:-translate-y-1/2";

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Shades of Soy highlights"
      className="relative bg-forest text-ivory"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
    >
      <div className="relative">
        <div
          className="grid touch-pan-y select-none"
          aria-live={playing && !reduce ? "off" : "polite"}
          onPointerDown={(e) => {
            startX.current = e.clientX;
            swiped.current = false;
          }}
          onPointerUp={(e) => {
            if (startX.current === null) return;
            const dx = e.clientX - startX.current;
            startX.current = null;
            if (Math.abs(dx) > 50) {
              swiped.current = true;
              go(dx < 0 ? 1 : -1);
            }
          }}
          onClickCapture={(e) => {
            if (swiped.current) {
              e.preventDefault();
              swiped.current = false;
            }
          }}
        >
          {heroSlides.map((s, idx) => {
            const active = idx === i;
            const Title = idx === 0 ? "h1" : "h2";
            return (
              <div
                key={s.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${n}`}
                aria-hidden={!active}
                inert={!active}
                className={`flex flex-col transition-opacity duration-700 [grid-area:1/1] lg:grid lg:h-[clamp(500px,calc(100svh-200px),660px)] lg:grid-cols-[40%_60%] ${
                  active ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
                style={s.light ? { backgroundColor: s.light } : undefined}
              >
                <div className="relative order-2 flex flex-1 flex-col justify-center px-6 py-10 sm:px-10 lg:order-1 lg:pr-8 lg:pl-12 xl:pl-20">
                  <div className={active ? "fade-up" : ""}>
                    <p className={`eyebrow eyebrow-lg ${s.light ? "!text-forest" : ""}`}>{s.eyebrow}</p>
                    <Title className={`mt-4 font-heading text-[clamp(2.2rem,3.6vw,3.6rem)] leading-[1.05] font-normal ${s.light ? "text-forest" : "text-ivory"}`}>
                      {s.title}
                    </Title>
                    <p className={`mt-5 max-w-sm text-sm leading-relaxed ${s.light ? "text-charcoal/85" : "text-ivory/85"}`}>{s.text}</p>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <Link href={s.primary.href} className={`btn ${s.light ? "btn-forest" : "btn-gold"}`}>{s.primary.label}</Link>
                      {s.secondary && (
                        <Link href={s.secondary.href} className={`btn ${s.light ? "btn-outline-forest" : "btn-outline-gold"}`}>{s.secondary.label}</Link>
                      )}
                    </div>
                  </div>
                </div>
                <div
                  className={`relative order-1 aspect-[4/3] sm:aspect-[16/9] lg:order-2 lg:aspect-auto ${
                    s.light ? "" : s.media.type === "image" && s.media.fit === "contain" ? "bg-forest" : "bg-forest-deep"
                  }`}
                >
                  <Media media={s.media} active={active} priority={idx === 0} light={s.light} />
                </div>
              </div>
            );
          })}
        </div>

        <button onClick={() => go(-1)} aria-label="Previous slide" className={`${arrow} left-4`}>
          <ChevronLeft size={20} />
        </button>
        <button onClick={() => go(1)} aria-label="Next slide" className={`${arrow} right-4`}>
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="flex items-center justify-center gap-4 border-t border-gold/25 py-3">
        <button
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause slideshow" : "Play slideshow"}
          className="grid h-9 w-9 place-items-center border border-gold/50 text-gold-light hover:bg-gold hover:text-forest-deep"
        >
          {playing && !reduce ? <Pause size={14} /> : <Play size={14} />}
        </button>
        <div className="flex items-center gap-1" role="group" aria-label="Choose slide">
          {heroSlides.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setI(idx)}
              aria-label={`Go to slide ${idx + 1}: ${s.title}`}
              aria-current={idx === i}
              className="grid h-6 w-8 place-items-center"
            >
              <span className={`block h-[3px] transition-all duration-500 ${idx === i ? "w-7 bg-gold" : "w-3.5 bg-ivory/45"}`} />
            </button>
          ))}
        </div>
        <p className="hidden text-[0.66rem] tracking-[0.2em] text-ivory/80 tabular-nums sm:block" data-testid="slide-count" aria-hidden>
          {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </p>
      </div>

      <p className="border-t border-gold/25 bg-champagne px-6 py-5 text-center font-heading text-[clamp(1.25rem,2.2vw,1.7rem)] text-forest">
        Handcrafted organic candles and thoughtful gifting, poured with love.
      </p>
    </section>
  );
}
