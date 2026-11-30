import { Flame, Gift, Package, ShoppingBag } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { giftBoxSteps } from "@/data/giftBox";

const icons = [Flame, Gift, Package, ShoppingBag];

/** "How it works" for the gift box — the same four steps as the builder below. */
export function GiftBoxSteps() {
  return (
    <section className="section relative bg-forest-gradient text-ivory grain" aria-labelledby="gb-how-h">
      <div className="container-x relative">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="eyebrow">How it works</p>
          <h2 id="gb-how-h" className="h2 mt-4">Your gift box in four steps</h2>
        </Reveal>
        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {giftBoxSteps.map((s, i) => {
            const Icon = icons[i];
            return (
              <StaggerItem key={s.title} className="relative border border-gold/60 bg-champagne p-7 text-center text-forest">
                <span className="absolute top-3 left-4 font-heading text-3xl text-gold-deep/70" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-gold bg-ivory text-gold-deep">
                  <Icon size={26} strokeWidth={1.3} aria-hidden />
                </span>
                <h3 className="mt-5 text-[1.5rem] leading-tight">
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.title}
                </h3>
                <p className="mt-1 text-sm text-charcoal/80">{s.text}</p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
