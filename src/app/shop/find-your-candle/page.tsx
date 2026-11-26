import type { Metadata } from "next";
import { GiftFinder } from "@/components/finder/GiftFinder";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Find Your Candle",
  description: "Answer two quick questions and discover the Shades of Soy candles that suit your home, gift or bulk order.",
};

export default function FindYourCandlePage() {
  return (
    <>
      <PageHero eyebrow="Know your candle" title="Find Your Candle" text="Two quick questions and we'll suggest a few designs." />
      <GiftFinder />
    </>
  );
}
