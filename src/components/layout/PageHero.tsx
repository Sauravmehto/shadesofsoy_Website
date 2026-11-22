import type { ReactNode } from "react";
import { GoldDivider } from "@/components/svg/GoldDivider";

/** Shared deep-green page header used by every inner page. CSS-only entrance so it paints without waiting for JS. */
export function PageHero({
  eyebrow,
  title,
  text,
  children,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-forest-gradient py-20 text-center text-ivory grain md:py-28">
      <div className="container-x relative fade-up">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display mt-4 !text-[clamp(2.4rem,5vw,4.2rem)]">{title}</h1>
        <GoldDivider className="mt-7" />
        {text && <p className="mx-auto mt-6 max-w-xl leading-relaxed text-ivory/75">{text}</p>}
        {children}
      </div>
    </section>
  );
}
