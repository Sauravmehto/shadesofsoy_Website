import Link from "next/link";
import { CheckCircle2, MessageCircle, Search, ShoppingBag } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { site } from "@/config/site";

const steps = [
  { icon: Search, title: "Choose your candle", text: "Browse the collection, or find your candle with our two-question guide." },
  { icon: ShoppingBag, title: "Add to cart or enquire", text: "Add pieces to your cart. For bulk or custom gifting, send an enquiry." },
  { icon: MessageCircle, title: "Send it on WhatsApp", text: "Your order or enquiry arrives pre-filled with products, quantities and details." },
  { icon: CheckCircle2, title: "We confirm", text: `You get the payment details on WhatsApp (UPI only, no cash on delivery). Delivery charges are shared once your order is ready. Delivery takes ${site.delivery.toLowerCase()}.` },
];

export function HowToOrder() {
  return (
    <section className="section bg-champagne" aria-labelledby="how-h">
      <div className="container-x">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="eyebrow">Simple &amp; personal</p>
          <h2 id="how-h" className="h2 mt-4 text-forest">How to Order</h2>
        </Reveal>

        <Stagger className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <div className="pointer-events-none absolute top-[34px] right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-transparent via-gold to-transparent lg:block" aria-hidden />
          {steps.map(({ icon: Icon, title, text }, i) => (
            <StaggerItem key={title} className="relative text-center">
              <div className="relative mx-auto grid h-[68px] w-[68px] place-items-center border border-gold bg-ivory text-forest">
                <Icon size={26} strokeWidth={1.3} aria-hidden />
                <span className="absolute -top-3 -right-3 grid h-7 w-7 place-items-center bg-forest text-[0.7rem] text-gold-light" aria-hidden>
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-6 text-[1.5rem] text-forest">{title}</h3>
              <p className="mx-auto mt-2 max-w-[16rem] text-sm leading-relaxed text-charcoal/80">{text}</p>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-12 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className="btn btn-forest">Shop the collection</Link>
          <Link href="/shop/find-your-candle" className="btn btn-outline-forest">Find your candle</Link>
        </Reveal>
      </div>
    </section>
  );
}
