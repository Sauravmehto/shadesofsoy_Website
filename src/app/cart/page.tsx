import type { Metadata } from "next";
import { CheckoutView } from "@/components/cart/CheckoutView";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Your Cart",
  description: "Review your Shades of Soy order and send it to us on WhatsApp.",
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return (
    <>
      <PageHero eyebrow="Checkout" title="Your cart" text="Review your candles, add your delivery details and send the order to us on WhatsApp." />
      <div className="bg-ivory py-14 md:py-20">
        <div className="container-x">
          <CheckoutView />
        </div>
      </div>
    </>
  );
}
