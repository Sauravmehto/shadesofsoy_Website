"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

/** Copy below is limited to what the catalogue states about each product. */
const slides = [
  {
    eyebrow: "Custom order candles",
    title: "Bowl candles that bloom",
    text: "Vibrant floral designs, delicate details and elegant golden trays — customized to your occasion.",
    cta: { label: "Shop custom candles", href: "/shop?category=custom" },
    img: "/images/products/sos-002.jpg",
    alt: "Golden Urli Bowl Candle (SOS-002) by Shades of Soy",
  },
  {
    eyebrow: "Jar candles",
    title: "Hand-poured with natural soy wax",
    text: "Light that's better for you, better for the planet. Organic. Hand-poured. Made with love in India.",
    cta: { label: "Shop jar candles", href: "/shop?category=jar" },
    img: "/images/products/sos-007.jpg",
    alt: "Lavender Wellness Amber Jar (SOS-007) by Shades of Soy",
  },
  {
    eyebrow: "Decorative candles",
    title: "Florals, handcrafted",
    text: "Daisy-inspired blooms — a unique blend of art, fragrance and warmth for gifting and home décor.",
    cta: { label: "Shop decorative candles", href: "/shop?category=decorative" },
    img: "/images/products/sos-009.jpg",
    alt: "Daisy Blossom Jar candles (SOS-009) by Shades of Soy",
  },
  {
    eyebrow: "Decorative candles",
    title: "The Surprise Jar",
    text: "No two designs are ever the same. Each jar is hand-poured and decorated, making every candle a delightful surprise.",
    cta: { label: "View the Surprise Jar", href: "/shop/surprise-jar" },
    img: "/images/products/sos-008.jpg",
    alt: "Surprise Jar candle (SOS-008) by Shades of Soy",
  },
  {
    eyebrow: "Custom order candles",
    title: "The Glass Garden Bowl",
    text: "Vibrant colour and delicate floral and botanical details, set in a beautiful glass bowl.",
    cta: { label: "View this candle", href: "/shop/the-glass-garden-bowl-candle" },
    img: "/images/products/sos-003.jpg",
    alt: "The Glass Garden Bowl Candle (SOS-003) by Shades of Soy",
  },
] as const;

const INTERVAL = 6000;

export function HeroSlider() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hold, setHold] = useState(false);
  const [reduce, setReduce] = useState(false);
  const startX = useRef<number | null>(null);
  const moved = useRef(false);
  const n = slides.length;

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // Autoplay: restarts after any manual change, pauses on hover/focus, pause button, reduced motion.
  useEffect(() => {
    if (!playing || hold || reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), INTERVAL);
    return () => clearInterval(t);
  }, [playing, hold, reduce, i, n]);

  const go = (d: number) => setI((v) => (v + d + n) % n);
  const autoplaying = playing && !reduce;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured candles"
      className="relative overflow-hidden bg-forest-gradient text-ivory grain"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
    >
      <div className="container-x relative">
        <div
          className="grid touch-pan-y select-none"
          aria-live={autoplaying ? "off" : "polite"}
          onPointerDown={(e) => {
            startX.current = e.clientX;
            moved.current = false;
          }}
          onPointerUp={(e) => {
            if (startX.current === null) return;
            const dx = e.clientX - startX.current;
            startX.current = null;
            if (Math.abs(dx) > 50) {
              moved.current = true;
              go(dx < 0 ? 1 : -1);
            }
          }}
          onClickCapture={(e) => {
            if (moved.current) {
              e.preventDefault();
              moved.current = false;
            }
          }}
        >
          {slides.map((s, idx) => {
            const active = idx === i;
            return (
              <div
                key={s.title}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${n}`}
                aria-hidden={!active}
                inert={!active}
                className={`grid items-center gap-8 py-12 transition-opacity duration-700 [grid-area:1/1] lg:grid-cols-[1fr_0.85fr] lg:gap-16 lg:py-16 ${
                  active ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              >
                <div className={`max-w-xl ${active ? "fade-up" : ""}`}>
                  <p className="eyebrow">{s.eyebrow}</p>
                  <h2 className="display mt-5 !text-[clamp(2.3rem,5vw,4.4rem)] text-ivory">{s.title}</h2>
                  <p className="mt-6 max-w-md leading-relaxed text-ivory/75">{s.text}</p>
                  <div className="mt-9 flex flex-wrap gap-4">
                    <Link href={s.cta.href} className="btn btn-gold">{s.cta.label}</Link>
                    <Link href="/shop" className="btn btn-outline-gold">View all</Link>
                  </div>
                </div>

                <div className="relative mx-auto aspect-[4/5] w-full max-w-[340px] sm:max-w-[400px] lg:max-h-[560px] lg:max-w-[440px]">
                  <div className="pointer-events-none absolute -inset-3 translate-x-3 translate-y-3 hairline opacity-70" aria-hidden />
                  <Image
                    src={s.img}
                    alt={s.alt}
                    fill
                    priority={idx === 0}
                    sizes="(min-width:1024px) 440px, 80vw"
                    className="object-cover"
                    draggable={false}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Controls */}
        <div className="relative flex items-center justify-between gap-4 pb-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause slideshow" : "Play slideshow"}
              className="grid h-10 w-10 place-items-center border border-gold/50 text-gold-light transition-colors hover:bg-gold hover:text-forest-deep"
            >
              {playing && !reduce ? <Pause size={15} /> : <Play size={15} />}
            </button>
            <button
              onClick={() => go(-1)}
              aria-label="Previous slide"
              className="grid h-10 w-10 place-items-center border border-gold/50 text-gold-light transition-colors hover:bg-gold hover:text-forest-deep"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next slide"
              className="grid h-10 w-10 place-items-center border border-gold/50 text-gold-light transition-colors hover:bg-gold hover:text-forest-deep"
            >
              <ChevronRight size={18} />
            </button>
            <p className="ml-2 hidden text-[0.7rem] tracking-[0.28em] text-ivory/70 tabular-nums sm:block" aria-hidden>
              {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
            </p>
          </div>

          <div className="flex items-center gap-2" role="group" aria-label="Choose slide">
            {slides.map((s, idx) => (
              <button
                key={s.title}
                onClick={() => setI(idx)}
                aria-label={`Go to slide ${idx + 1}: ${s.title}`}
                aria-current={idx === i}
                className="grid h-6 w-6 place-items-center"
              >
                <span
                  className={`block h-[3px] transition-all duration-500 ${
                    idx === i ? "w-8 bg-gold" : "w-4 bg-ivory/35 hover:bg-ivory/60"
                  }`}
                />
              </button>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

export function TrustStrip() {
  const items = ["Handcrafted", "Custom creations", "Bulk & corporate gifting", "Order on WhatsApp"];
  return (
    <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 border-y border-gold/30 bg-forest-deep px-5 py-4 text-[0.68rem] tracking-[0.24em] text-gold-light uppercase">
      {items.map((t, idx) => (
        <li key={t} className="flex items-center gap-8">
          {t}
          {idx < items.length - 1 && <span aria-hidden className="hidden h-3 w-px bg-gold/60 sm:block" />}
        </li>
      ))}
    </ul>
  );
}
