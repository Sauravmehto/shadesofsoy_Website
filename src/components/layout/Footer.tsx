import Link from "next/link";
import { AtSign, MessageCircle, Phone } from "lucide-react";
import { site } from "@/config/site";
import { generalEnquiry } from "@/lib/whatsapp";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative bg-forest-deep text-ivory/80 grain">
      <div className="container-x relative grid gap-12 py-20 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-6 max-w-xs text-sm leading-relaxed">
            Handmade candles, poured with love. Every candle tells a story.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="eyebrow !font-sans">Explore</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {site.nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="link-sweep pb-0.5 hover:text-gold-light">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow !font-sans">Collection</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {[
              ["Jar Candles", "jar"],
              ["Decorative Candles", "decorative"],
              ["Custom Orders", "custom"],
              ["Wax Melts", "wax-melt"],
              ["Diyas", "diya"],
            ].map(([l, id]) => (
              <li key={id}>
                <Link href={`/shop?category=${id}`} className="link-sweep pb-0.5 hover:text-gold-light">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="eyebrow !font-sans">Get in touch</h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <a href={generalEnquiry()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-gold-light">
                <MessageCircle size={16} className="text-gold" aria-hidden /> WhatsApp us
              </a>
            </li>
            <li>
              <a href={`tel:${site.phoneDisplay}`} className="flex items-center gap-3 hover:text-gold-light">
                <Phone size={16} className="text-gold" aria-hidden /> {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-gold-light">
                <AtSign size={16} className="text-gold" aria-hidden /> @{site.instagram.handle}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-gold/20">
        <p className="container-x py-6 text-xs tracking-wider text-ivory/70">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
