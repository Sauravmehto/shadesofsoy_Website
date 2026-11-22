import Link from "next/link";
import { FlameSvg } from "@/components/svg/FlameSvg";

export default function NotFound() {
  return (
    <section className="grid min-h-[60vh] place-items-center bg-forest-gradient px-6 py-20 text-center text-ivory">
      <div>
        <FlameSvg className="mx-auto h-48" />
        <p className="eyebrow mt-6">404</p>
        <h1 className="h2 mt-3">This page has gone out.</h1>
        <p className="mt-3 text-ivory/70">Let&apos;s light your way back to the collection.</p>
        <Link href="/shop" className="btn btn-gold mt-8">Explore Collection</Link>
      </div>
    </section>
  );
}
