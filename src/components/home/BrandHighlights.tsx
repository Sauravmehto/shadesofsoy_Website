import { Gift, Heart, Palette, Sparkles } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";

const items = [
  { icon: Heart, title: "Handcrafted with Love", text: "Every candle is poured by hand." },
  { icon: Sparkles, title: "Thoughtfully Designed", text: "Details that make each piece special." },
  { icon: Palette, title: "Custom Creations", text: "Colours and designs made for your occasion." },
  { icon: Gift, title: "Perfect for Gifting", text: "For festivals, celebrations and thank-yous." },
];

export function BrandHighlights() {
  return (
    <section className="section bg-ivory" aria-labelledby="highlights-h">
      <div className="container-x">
        <Reveal>
          <h2 id="highlights-h" className="sr-only">Why Shades of Soy</h2>
        </Reveal>
        <Stagger className="grid gap-px bg-gold/40 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, text }) => (
            <StaggerItem key={title} className="bg-ivory px-6 py-10 text-center">
              <Icon className="mx-auto text-gold" size={30} strokeWidth={1.2} aria-hidden />
              <h3 className="mt-5 text-[1.5rem] text-forest">{title}</h3>
              <p className="mx-auto mt-2 max-w-[15rem] text-sm leading-relaxed text-charcoal/70">{text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
