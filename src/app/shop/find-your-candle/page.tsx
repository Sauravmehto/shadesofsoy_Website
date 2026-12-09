import type { Metadata } from "next";
import { GiftFinder } from "@/components/finder/GiftFinder";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Find Your Candle",
  description: "Choose who it is for and a style, and discover the Shades of Soy candles that suit you.",
};

export default function FindYourCandlePage() {
  return (
    <>
      <PageHero eyebrow="Know your candle" title="Find Your Candle" text="Two quick questions and we'll show you the candles that suit you." />
      <GiftFinder />
    </>
  );
}
