import type { Metadata } from "next";
import { AtSign, Mail, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/config/site";
import { generalEnquiry } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Shades of Soy on WhatsApp, phone or Instagram for orders, custom candles and bulk gifting.",
};

export default function ContactPage() {
  const rows = [
    { icon: MessageCircle, label: "WhatsApp", value: "Start a chat", href: generalEnquiry(), external: true },
    { icon: Phone, label: "Phone", value: site.phoneDisplay, href: `tel:${site.phoneDisplay}` },
    { icon: AtSign, label: "Instagram", value: `@${site.instagram.handle}`, href: site.instagram.url, external: true },
    ...(site.email ? [{ icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` }] : []),
  ];

  return (
    <>
      <PageHero eyebrow="Contact" title="Let's talk candles" text="Orders, custom designs or bulk gifting — message us and we'll be happy to help." />
      <section className="section bg-ivory">
        <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <h2 className="h2 text-forest">Get in touch</h2>
            <ul className="mt-8 divide-y divide-gold/40 border-y border-gold/40">
              {rows.map(({ icon: Icon, label, value, href, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex items-center gap-5 py-5 transition-colors hover:text-forest"
                  >
                    <Icon className="text-gold" size={22} strokeWidth={1.4} aria-hidden />
                    <span>
                      <span className="eyebrow block !text-[0.62rem]">{label}</span>
                      <span className="font-heading text-2xl text-forest">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="h2 text-forest">Send a message</h2>
            <div className="mt-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
