"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";

const colours = [
  { name: "Ivory", hex: "#F3EBD6" },
  { name: "Blush", hex: "#E8B4B8" },
  { name: "Marigold", hex: "#E9A93A" },
  { name: "Lavender", hex: "#B79BD1" },
  { name: "Forest", hex: "#2F6B4A" },
  { name: "Rose", hex: "#C2185B" },
] as const;

type Colour = (typeof colours)[number];
const fade = { transition: "fill 0.55s ease, stroke 0.55s ease" } as const;

/** Wax-rose ring positions (back-to-front so front petals overlap), computed once. */
function useRoses(count = 13) {
  return useMemo(
    () =>
      Array.from({ length: count }, (_, k) => {
        const a = (Math.PI * 2 * k) / count + 0.25;
        return { x: 200 + 112 * Math.cos(a), y: 128 + 33 * Math.sin(a) };
      }).sort((p, q) => p.y - q.y),
    [count],
  );
}

function Swatches({
  label,
  value,
  onChange,
}: {
  label: string;
  value: Colour;
  onChange: (c: Colour) => void;
}) {
  const id = `sw-${label.toLowerCase().replace(/\s+/g, "-")}`;
  return (
    <div>
      <p className="eyebrow" id={id}>{label}</p>
      <div className="mt-3 flex flex-wrap gap-3" role="radiogroup" aria-labelledby={id}>
        {colours.map((c) => {
          const on = c.name === value.name;
          return (
            <button
              key={c.name}
              role="radio"
              aria-checked={on}
              aria-label={c.name}
              title={c.name}
              onClick={() => onChange(c)}
              className={`h-11 w-11 rounded-full border transition-all ${
                on ? "scale-110 border-gold-light ring-2 ring-gold ring-offset-2 ring-offset-forest-deep" : "border-ivory/30 hover:scale-105"
              }`}
              style={{ background: c.hex }}
            />
          );
        })}
      </div>
      <p className="mt-2 text-sm text-ivory/75" aria-live="polite">{value.name}</p>
    </div>
  );
}

export function CustomizeStudio() {
  const [wax, setWax] = useState<Colour>(colours[0]);
  const [flower, setFlower] = useState<Colour>(colours[1]);
  const roses = useRoses();
  const query = encodeURIComponent(`${wax.name} wax with ${flower.name} flowers`);

  return (
    <section className="section relative overflow-hidden bg-forest-deep text-ivory grain" aria-labelledby="cs-h">
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="mx-auto w-full max-w-[520px]">
          <svg viewBox="0 0 400 300" role="img" aria-label={`Preview: ${wax.name} wax candle with ${flower.name} flowers in a wooden bowl`} className="w-full">
            <defs>
              <linearGradient id="cs-wood" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#9a6a36" />
                <stop offset="1" stopColor="#5a3818" />
              </linearGradient>
            </defs>
            <ellipse cx="200" cy="274" rx="150" ry="12" fill="#000" opacity="0.35" />
            <path d="M42 132Q44 252 200 264Q356 252 358 132Z" fill="url(#cs-wood)" />
            <ellipse cx="200" cy="132" rx="160" ry="52" fill="#7a4c22" />
            <ellipse cx="200" cy="130" rx="146" ry="45" fill={wax.hex} style={fade} />
            <ellipse cx="170" cy="122" rx="70" ry="14" fill="#fff" opacity="0.18" />
            <path d="M200 128v-20" stroke="#2a1d12" strokeWidth="3" strokeLinecap="round" />
            {roses.map((r, idx) => (
              <g key={idx} transform={`translate(${r.x.toFixed(1)} ${r.y.toFixed(1)}) rotate(${(idx * 47) % 360})`}>
                {/* outer petals */}
                {[0, 72, 144, 216, 288].map((deg) => (
                  <circle
                    key={deg}
                    cx={(11 * Math.cos((deg * Math.PI) / 180)).toFixed(2)}
                    cy={(11 * Math.sin((deg * Math.PI) / 180)).toFixed(2)}
                    r="8.5"
                    fill={flower.hex}
                    stroke="rgba(0,0,0,0.2)"
                    strokeWidth="0.8"
                    style={fade}
                  />
                ))}
                {/* heart of the rose */}
                <circle r="11" fill={flower.hex} stroke="rgba(0,0,0,0.18)" strokeWidth="0.8" style={fade} />
                <path d="M0 -8A8 8 0 1 1 -8 0" fill="none" stroke="rgba(0,0,0,0.28)" strokeWidth="1.1" strokeLinecap="round" />
                <path d="M0 -4.6A4.6 4.6 0 1 1 -4.6 0" fill="none" stroke="rgba(0,0,0,0.3)" strokeWidth="1.1" strokeLinecap="round" />
                <circle r="1.8" fill="rgba(0,0,0,0.25)" />
                <circle cx="-4" cy="-5" r="3.2" fill="#fff" opacity="0.16" />
              </g>
            ))}
          </svg>
          <p className="mt-3 text-center text-xs text-ivory/70">Preview only — final colours are confirmed with you on WhatsApp.</p>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="eyebrow">Customize your way</p>
          <h2 id="cs-h" className="h2 mt-4">Make it yours.</h2>
          <p className="mt-4 max-w-md leading-relaxed text-ivory/75">
            Colours and designs can be customized on selected candles to suit your preference, occasion or theme. Try a combination:
          </p>
          <div className="mt-8 space-y-7">
            <Swatches label="Wax colour" value={wax} onChange={setWax} />
            <Swatches label="Flower colour" value={flower} onChange={setFlower} />
          </div>
          <Link href={`/custom-orders?colour=${query}#request`} className="btn btn-gold mt-9">
            Request this custom candle
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
