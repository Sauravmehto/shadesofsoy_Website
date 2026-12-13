import Image from "next/image";

/**
 * Decorative gift box built from the brand palette, sealed with the original Shades of Soy logo
 * (used as-is) and flanked by real catalogue candle photos.
 */
export function GiftBoxVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[460px]" role="img" aria-label="A Shades of Soy gift box with candles">
      {/* soft glow */}
      <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(closest-side,rgba(221,191,119,0.35),transparent)]" aria-hidden />
      {/* floor shadow */}
      <div className="absolute right-[12%] bottom-[5%] left-[12%] h-[5%] rounded-[50%] bg-forest-deep/25 blur-md" aria-hidden />

      {/* box body */}
      <div className="absolute top-[40%] right-[14%] bottom-[8%] left-[14%] border border-gold bg-champagne shadow-soft" aria-hidden>
        <div className="absolute inset-y-0 left-1/2 w-[11%] -translate-x-1/2 bg-gradient-to-b from-gold-light to-gold" />
      </div>
      {/* lid */}
      <div className="absolute top-[31%] right-[10%] left-[10%] h-[13%] border border-gold bg-ivory shadow-[0_10px_18px_-12px_rgba(1,38,18,0.6)]" aria-hidden>
        <div className="absolute inset-y-0 left-1/2 w-[10%] -translate-x-1/2 bg-gradient-to-b from-gold-light to-gold" />
      </div>
      {/* bow */}
      <svg viewBox="0 0 120 60" className="absolute top-[17%] left-1/2 w-[30%] -translate-x-1/2" aria-hidden>
        <path d="M60 46C44 20 14 8 8 26s30 22 52 20Z" fill="#C6A04A" stroke="#73561A" strokeWidth="1.2" />
        <path d="M60 46C76 20 106 8 112 26s-30 22-52 20Z" fill="#DDBF77" stroke="#73561A" strokeWidth="1.2" />
        <circle cx="60" cy="45" r="8" fill="#C6A04A" stroke="#73561A" strokeWidth="1.2" />
      </svg>
      {/* logo seal (original logo, unmodified) */}
      <div className="absolute top-[54%] left-1/2 w-[30%] -translate-x-1/2 border-[3px] border-ivory shadow-soft">
        <Image src="/images/brand/logo.jpg" alt="" width={160} height={160} className="block h-auto w-full" />
      </div>

      {/* real candles beside the box */}
      <div className="absolute bottom-[6%] left-0 w-[24%] overflow-hidden border-[4px] border-ivory shadow-soft">
        <div className="relative aspect-[4/5]">
          <Image src="/images/products/sos-008-design.jpg" alt="" fill sizes="120px" className="object-cover" />
        </div>
      </div>
      <div className="absolute right-0 bottom-[10%] w-[22%] overflow-hidden border-[4px] border-ivory shadow-soft">
        <div className="relative aspect-[4/5]">
          <Image src="/images/products/sos-007.jpg" alt="" fill sizes="110px" className="object-cover" />
        </div>
      </div>
    </div>
  );
}
