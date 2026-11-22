import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { products } from "@/data/products";
import { formatQty } from "@/lib/format";
import { generalEnquiry } from "@/lib/whatsapp";

/** Every answer is derived from catalogue data or says "ask us on WhatsApp". */
function bulkMinimums() {
  const groups = new Map<string, { qty: number; unit: (typeof products)[number]["moq"]["unit"]; n: number }>();
  for (const p of products) {
    const key = `${p.moq.qty}-${p.moq.unit}`;
    const g = groups.get(key) ?? { qty: p.moq.qty, unit: p.moq.unit, n: 0 };
    g.n += 1;
    groups.set(key, g);
  }
  return [...groups.values()].sort((a, b) => a.qty - b.qty);
}

export function Home3Faq() {
  const customizable = products.filter((p) => p.customizable).length;
  const mins = bulkMinimums();

  const items = [
    {
      id: "order",
      title: "How do I order?",
      content:
        "Pick a candle, choose Retail or Bulk and tap Enquire on WhatsApp. Your message is pre-filled with the product, code, quantity and order type, and we reply with details and availability. There is no online checkout on this site.",
    },
    {
      id: "price",
      title: "What is the difference between retail and bulk price?",
      content:
        "Retail is the price for a single piece (or pack or box). Bulk is the lower per-unit price that applies from the minimum quantity shown on each product.",
    },
    {
      id: "moq",
      title: "What is the minimum quantity for bulk pricing?",
      content: (
        <ul className="list-disc space-y-1 pl-5">
          {mins.map((m) => (
            <li key={`${m.qty}-${m.unit}`}>
              {m.n} {m.n === 1 ? "design" : "designs"}: from {formatQty(m.qty, m.unit)}
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: "custom",
      title: "Can I customize my candle?",
      content: (
        <>
          {customizable} of our {products.length} designs offer customization — you&apos;ll see a &ldquo;Customizable&rdquo; label on
          them. Other designs are made as shown.{" "}
          <Link href="/custom-orders" className="underline decoration-gold underline-offset-4">Request a custom candle</Link>.
        </>
      ),
    },
    {
      id: "match",
      title: "Will my candle look exactly like the photo?",
      content:
        "Surprise Jars are different every time — the photo is one of many possible designs. For custom designs, bulk prices can change based on the design. Ask us on WhatsApp if you'd like to confirm details first.",
    },
    {
      id: "delivery",
      title: "What about delivery and payment?",
      content: "Message us on WhatsApp and we'll share the details with you.",
    },
  ];

  return (
    <section className="section bg-ivory" aria-labelledby="faq3-h">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow">Questions</p>
          <h2 id="faq3-h" className="h2 mt-4 text-forest">Good to know</h2>
          <div className="mt-10 hidden items-center gap-4 lg:flex">
            <Image src="/images/brand/logo.jpg" alt="" width={72} height={72} className="h-[72px] w-[72px] object-contain" />
            <p className="max-w-[14rem] text-sm leading-relaxed text-charcoal/75">
              Handmade candles, poured with love. Every candle tells a story.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <Accordion items={items} defaultOpen="order" />
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <p className="font-heading text-2xl text-forest">Still have a question?</p>
            <a href={generalEnquiry()} target="_blank" rel="noopener noreferrer" className="btn btn-forest">
              <MessageCircle size={16} aria-hidden /> Chat on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
