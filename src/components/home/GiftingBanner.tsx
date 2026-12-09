import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { GoldDivider } from "@/components/svg/GoldDivider";

export function GiftingBanner() {
  return (
    <section className="section relative bg-forest-gradient text-center text-ivory grain" aria-labelledby="gift-h">
      <div className="container-x relative">
        <Reveal className="mx-auto max-w-2xl hairline px-6 py-16 sm:px-12 sm:py-20">
          <p className="eyebrow eyebrow-lg">Bulk &amp; Corporate Orders</p>
          <h2 id="gift-h" className="h2 mt-4">Thoughtful gifting. Beautifully handcrafted.</h2>
          <GoldDivider className="my-7" />
          <p className="mx-auto max-w-md leading-relaxed text-ivory/75">
            Make your celebrations more memorable with thoughtfully designed candles and personalized gifting options.
          </p>
          <Link href="/bulk-gifting" className="btn btn-gold mt-9">Explore Bulk Orders</Link>
        </Reveal>
      </div>
    </section>
  );
}
