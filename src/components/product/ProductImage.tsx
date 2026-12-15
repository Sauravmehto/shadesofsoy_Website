import Image from "next/image";
import type { Product } from "@/types/product";
import { FlameSvg } from "@/components/svg/FlameSvg";

/**
 * Real photo when one exists in product data; otherwise an honest placeholder.
 * Never substitutes an unrelated image.
 */
export function ProductImage({
  product,
  index = 0,
  sizes = "(min-width:1024px) 25vw, (min-width:640px) 33vw, 50vw",
  priority = false,
  className = "",
}: {
  product: Product;
  index?: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const src = product.images[index];

  if (!src) {
    return (
      <div
        className={`relative flex aspect-[4/5] flex-col items-center justify-center overflow-hidden bg-champagne ${className}`}
        role="img"
        aria-label={`${product.name} — photo coming soon`}
      >
        <div className="pointer-events-none absolute inset-3 border border-gold/50" />
        <FlameSvg className="h-[46%] opacity-80" glow={false} />
        <p className="mt-3 px-6 text-center font-heading text-lg leading-tight text-forest">{product.name}</p>
        <p className="mt-1 text-[0.62rem] tracking-[0.28em] text-gold-deep uppercase">Photo coming soon</p>
      </div>
    );
  }

  // Full catalogue posters are shown uncropped so their text stays readable.
  const poster = src.includes("infographic");

  return (
    <div className={`relative aspect-[4/5] overflow-hidden bg-champagne ${className}`}>
      <Image
        src={src}
        alt={
          poster
            ? `${product.name} (${product.code}) — catalogue poster`
            : `${product.name} (${product.code}) by Shades of Soy`
        }
        fill
        sizes={sizes}
        quality={90}
        priority={priority}
        className={
          poster
            ? "object-contain"
            : "object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
        }
      />
    </div>
  );
}
