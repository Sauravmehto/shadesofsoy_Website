import type { Metadata } from "next";
import { InstagramGallery } from "@/components/home/InstagramGallery";
import { AboutSplit } from "@/components/home3/AboutSplit";
import { CategoryCarousel } from "@/components/home3/CategoryCarousel";
import { CustomizeStudio } from "@/components/home3/CustomizeStudio";
import { FeaturedTabs } from "@/components/home3/FeaturedTabs";
import { GiftFinder } from "@/components/home3/GiftFinder";
import { GiftingCarousel } from "@/components/home3/GiftingCarousel";
import { HeroSlider, TrustStrip } from "@/components/home3/HeroSlider";
import { Home3Faq } from "@/components/home3/Home3Faq";
import { HowToOrder } from "@/components/home3/HowToOrder";
import { PromoTiles } from "@/components/home3/PromoTiles";
import { WhyChoose } from "@/components/home3/WhyChoose";

export const metadata: Metadata = {
  title: "Home 3",
  description:
    "Handcrafted organic candles by Shades of Soy — an alternate homepage design with a quick-view shop, gift finder and custom candle studio.",
  // Alternate design of the home page: keep it out of search results to avoid duplicate content.
  robots: { index: false, follow: true },
  alternates: { canonical: "/" },
};

export default function HomeThreePage() {
  return (
    <>
      <h1 className="sr-only">Shades of Soy — handcrafted organic candles</h1>
      <HeroSlider />
      <TrustStrip />
      <CategoryCarousel />
      <FeaturedTabs />
      <HowToOrder />
      <GiftFinder />
      <AboutSplit />
      <PromoTiles />
      <GiftingCarousel />
      <CustomizeStudio />
      <WhyChoose />
      <Home3Faq />
      <InstagramGallery />
    </>
  );
}
