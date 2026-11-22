"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { FlameSvg } from "@/components/svg/FlameSvg";

const CandleCanvas = dynamic(() => import("./CandleCanvas"), { ssr: false });

/**
 * Mounts the WebGL scene only when it is worth it:
 *  - respects prefers-reduced-motion
 *  - skips phones (< 768px), data-saver / very low core counts / no WebGL2
 *  - waits for the page `load` event plus a short delay, so it never competes with first paint
 *  - pauses rendering when scrolled out of view
 * Otherwise the static, CSS-animated SVG candle is shown.
 */
export function CandleStage({
  variant = "hero",
  className = "",
}: {
  variant?: "hero" | "flame";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [capable, setCapable] = useState(false);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Phones get the lightweight animated SVG candle instead of a WebGL scene (battery + speed).
    const phone = window.matchMedia("(max-width: 767px)").matches;
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    const weak = (nav.hardwareConcurrency ?? 4) < 4 || (nav.deviceMemory ?? 4) < 2 || nav.connection?.saveData;
    let webgl = false;
    try {
      webgl = !!document.createElement("canvas").getContext("webgl2");
    } catch {
      webgl = false;
    }
    setCapable(!reduce && !phone && !weak && webgl);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !capable) return;
    const nearIO = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), {
      rootMargin: "300px",
    });
    const visIO = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    nearIO.observe(el);
    visIO.observe(el);
    return () => {
      nearIO.disconnect();
      visIO.disconnect();
    };
  }, [capable]);

  // Defer heavy WebGL start-up until after load so it cannot hurt LCP / blocking time.
  useEffect(() => {
    if (!(capable && near)) return;
    let t: ReturnType<typeof setTimeout>;
    const start = () => {
      t = setTimeout(() => setReady(true), 1200);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("load", start);
    };
  }, [capable, near]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      {/* Always rendered underneath: instant LCP-safe fallback, fades behind the canvas */}
      <div
        className={`absolute inset-0 grid place-items-center transition-opacity duration-1000 ${
          ready ? "opacity-0" : "opacity-100"
        }`}
        aria-hidden={ready}
      >
        <FlameSvg className="h-full max-h-[480px]" />
      </div>
      {ready && (
        <div className="absolute inset-0" aria-hidden="true">
          <CandleCanvas variant={variant} active={visible} />
        </div>
      )}
    </div>
  );
}
