import { Gift, Heart, Palette, Sparkles } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";

// Same catalogue-safe claims as the other homepages: nothing about certifications or benefits.
const items = [
  { icon: Heart, title: "Handcrafted with Love", text: "Every candle is poured by hand." },
  { icon: Sparkles, title: "Thoughtfully Designed", text: "Details that make each piece special." },
  { icon: Palette, title: "Custom Creations", text: "Colours and designs made for your occasion." },
  { icon: Gift, title: "Perfect for Gifting", text: "For festivals, celebrations and thank-yous." },
];

export function WhyChoose() {
  return (
    <section className="section bg-[#ece5d3]" aria-labelledby="wc-h">
      <div className="container-x">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="eyebrow">Why choose us</p>
          <h2 id="wc-h" className="h2 mt-4 text-forest">Why choose Shades of Soy</h2>
        </Reveal>
        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, text }) => (
            <StaggerItem key={title} className="hairline bg-ivory px-6 py-10 text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center border border-gold text-gold-deep">
                <Icon size={24} strokeWidth={1.3} aria-hidden />
              </span>
              <h3 className="mt-5 text-[1.5rem] text-forest">{title}</h3>
              <p className="mx-auto mt-2 max-w-[15rem] text-sm leading-relaxed text-charcoal/75">{text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
