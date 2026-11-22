import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

const tiles = [
  {
    href: "/custom-orders",
    eyebrow: "Custom orders",
    title: "Designed around your occasion",
    img: "/images/products/sos-012.jpg",
    alt: "Heart Garden Wooden Candle (SOS-012) by Shades of Soy",
  },
  {
    href: "/bulk-gifting",
    eyebrow: "Bulk & corporate gifting",
    title: "Thoughtful gifting, beautifully handcrafted",
    img: "/images/products/sos-003.jpg",
    alt: "The Glass Garden Bowl Candle (SOS-003) by Shades of Soy",
  },
];

export function PromoTiles() {
  return (
    <section className="section bg-[#ece5d3]" aria-label="Custom orders and bulk gifting">
      <div className="container-x">
        <Stagger className="grid gap-5 md:grid-cols-2">
          {tiles.map((t) => (
            <StaggerItem key={t.href}>
              <Link href={t.href} className="group relative block aspect-[4/3] overflow-hidden hairline">
                <Image
                  src={t.img}
                  alt={t.alt}
                  fill
                  sizes="(min-width:768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/20 to-transparent" aria-hidden />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-ivory sm:p-8">
                  <div>
                    <p className="eyebrow !text-gold-light">{t.eyebrow}</p>
                    <p className="mt-2 max-w-sm font-heading text-[1.7rem] leading-tight sm:text-[2rem]">{t.title}</p>
                  </div>
                  <span className="grid h-12 w-12 shrink-0 place-items-center border border-gold text-gold-light transition-colors group-hover:bg-gold group-hover:text-forest-deep">
                    <ArrowUpRight size={20} aria-hidden />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
