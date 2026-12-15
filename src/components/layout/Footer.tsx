import Link from "next/link";
import { AtSign, Clock, MessageCircle, Phone, Truck, Wallet } from "lucide-react";
import { site } from "@/config/site";
import { shopCategories } from "@/data/categories";
import { generalEnquiry } from "@/lib/whatsapp";
import { Logo } from "./Logo";

const explore = [
  ["Home", "/"],
  ["Our Story", "/our-story"],
  ["Shop", "/shop"],
  ["Find Your Candle", "/shop/find-your-candle"],
  ["Bulk Orders", "/bulk-gifting"],
  ["Custom Gifting", "/custom-orders"],
  ["Cart", "/cart"],
  ["Contact", "/contact"],
] as const;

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
            {explore.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="link-sweep pb-0.5 hover:text-gold-light">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow !font-sans">Collection</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {shopCategories.map((c) => (
              <li key={c.id}>
                <Link href={c.href} className="link-sweep pb-0.5 hover:text-gold-light">
                  {c.label}
                  {c.soon && <span className="text-ivory/60"> (Launching Soon)</span>}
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
          <dl className="mt-7 space-y-4 border-t border-gold/20 pt-6 text-sm" data-testid="footer-hours">
            <div className="flex gap-3">
              <Clock size={16} className="mt-0.5 shrink-0 text-gold" aria-hidden />
              <div>
                <dt className="eyebrow !font-sans !text-[0.6rem]">Working hours</dt>
                <dd className="mt-1">{site.hours}</dd>
              </div>
            </div>
            <div className="flex gap-3">
              <Truck size={16} className="mt-0.5 shrink-0 text-gold" aria-hidden />
              <div>
                <dt className="eyebrow !font-sans !text-[0.6rem]">Delivery &amp; shipping</dt>
                <dd className="mt-1">{site.delivery}</dd>
              </div>
            </div>
            <div className="flex gap-3">
              <Wallet size={16} className="mt-0.5 shrink-0 text-gold" aria-hidden />
              <div>
                <dt className="eyebrow !font-sans !text-[0.6rem]">Payment</dt>
                <dd className="mt-1">{site.payment}</dd>
              </div>
            </div>
          </dl>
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
