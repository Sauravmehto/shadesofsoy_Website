import type { Metadata } from "next";
import { BrandHighlights } from "@/components/home/BrandHighlights";
import { CategoryTiles } from "@/components/home/CategoryTiles";
import { GiftingBanner } from "@/components/home/GiftingBanner";
import { InstagramGallery } from "@/components/home/InstagramGallery";
import { CategoryMarquee } from "@/components/home2/CategoryMarquee";
import { DesignShowcase } from "@/components/home2/DesignShowcase";
import { Hero2 } from "@/components/home2/Hero2";
import { Spotlight3D } from "@/components/home2/Spotlight3D";
import { StoryBand } from "@/components/home2/StoryBand";

export const metadata: Metadata = {
  title: "Home 2",
  description:
    "Handcrafted organic candles by Shades of Soy — an alternate homepage design. Explore bowl candles, jar candles, decorative florals and wax melts.",
  // Alternate design of the home page: keep it out of search results to avoid duplicate content.
  robots: { index: false, follow: true },
  alternates: { canonical: "/" },
};

export default function HomeTwoPage() {
  return (
    <>
      <Hero2 />
      <CategoryMarquee />
      <DesignShowcase />
      <Spotlight3D />
      <BrandHighlights />
      <CategoryTiles />
      <StoryBand />
      <GiftingBanner />
      <InstagramGallery />
    </>
  );
}
