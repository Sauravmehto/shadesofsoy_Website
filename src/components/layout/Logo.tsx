import Image from "next/image";
import Link from "next/link";

/**
 * Set to the logo path (e.g. "/images/brand/logo.png") once the real logo file
 * is copied into /public. Until then a typographic wordmark is shown — the
 * brand logo itself is never redrawn.
 */
export const LOGO_SRC: string | null = "/images/brand/logo.jpg";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-3 ${className}`}>
      {LOGO_SRC ? (
        <Image src={LOGO_SRC} alt="" width={64} height={64} className="h-12 w-12 shrink-0 object-contain sm:h-16 sm:w-16" priority />
      ) : (
        <span className="grid h-11 w-11 place-items-center border border-gold/70 text-gold" aria-hidden>
          <svg width="16" height="22" viewBox="0 0 14 18" fill="none">
            <path d="M7 1c3 4 5 7 5 10a5 5 0 0 1-10 0c0-3 2-6 5-10Z" stroke="currentColor" strokeWidth="1" />
          </svg>
        </span>
      )}
      <span className="leading-none">
        <span className="block font-heading text-[1.05rem] tracking-[0.1em] whitespace-nowrap text-gold-light uppercase sm:text-[1.25rem]">
          Shades of Soy
        </span>
        <span className="mt-1 block text-[0.5rem] tracking-[0.3em] whitespace-nowrap text-gold-light uppercase sm:text-[0.54rem]">
          Organic Candles
        </span>
      </span>
    </Link>
  );
}
