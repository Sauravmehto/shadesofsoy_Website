import Link from "next/link";
import { CheckCircle2, MessageCircle, Search } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";

const steps = [
  { icon: Search, title: "Choose your candle", text: "Browse the collection and pick a design — retail for one, bulk for gifting." },
  { icon: MessageCircle, title: "Enquire on WhatsApp", text: "Your message is pre-filled with the product, code, quantity and order type." },
  { icon: CheckCircle2, title: "We confirm the details", text: "We reply to share details and confirm availability with you." },
];

export function HowToOrder() {
  return (
    <section className="section bg-ivory" aria-labelledby="how-h">
      <div className="container-x">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="eyebrow">Simple &amp; personal</p>
          <h2 id="how-h" className="h2 mt-4 text-forest">How to order</h2>
        </Reveal>

        <Stagger className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
          <div className="pointer-events-none absolute top-[34px] right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-transparent via-gold to-transparent md:block" aria-hidden />
          {steps.map(({ icon: Icon, title, text }, i) => (
            <StaggerItem key={title} className="relative text-center">
              <div className="relative mx-auto grid h-[68px] w-[68px] place-items-center border border-gold bg-ivory text-forest">
                <Icon size={26} strokeWidth={1.3} aria-hidden />
                <span className="absolute -top-3 -right-3 grid h-7 w-7 place-items-center bg-forest text-[0.7rem] text-gold-light" aria-hidden>
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-6 text-[1.6rem] text-forest">{title}</h3>
              <p className="mx-auto mt-2 max-w-[17rem] text-sm leading-relaxed text-charcoal/75">{text}</p>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-12 text-center">
          <Link href="/shop" className="btn btn-forest">Browse the collection</Link>
          <p className="mt-4 text-xs text-charcoal/70">There is no online checkout — every order is confirmed with you on WhatsApp.</p>
        </Reveal>
      </div>
    </section>
  );
}
