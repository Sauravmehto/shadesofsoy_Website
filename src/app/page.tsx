import { Hero } from "@/components/home/Hero";
import { BrandHighlights } from "@/components/home/BrandHighlights";
import { FeaturedCollection } from "@/components/home/FeaturedCollection";
import { CategoryTiles } from "@/components/home/CategoryTiles";
import { StoryTeaser } from "@/components/home/StoryTeaser";
import { SignatureCreations } from "@/components/home/SignatureCreations";
import { GiftingBanner } from "@/components/home/GiftingBanner";
import { InstagramGallery } from "@/components/home/InstagramGallery";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandHighlights />
      <FeaturedCollection />
      <CategoryTiles />
      <StoryTeaser />
      <SignatureCreations />
      <GiftingBanner />
      <InstagramGallery />
    </>
  );
}
