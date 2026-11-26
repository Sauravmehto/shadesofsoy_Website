import { BrandHighlights } from "@/components/home/BrandHighlights";
import { BulkIntro } from "@/components/home/BulkIntro";
import { CategoryTiles } from "@/components/home/CategoryTiles";
import { GiftingBanner } from "@/components/home/GiftingBanner";
import { HeroSlider } from "@/components/home/HeroSlider";
import { HowToOrder } from "@/components/home/HowToOrder";
import { InstagramGallery } from "@/components/home/InstagramGallery";
import { StorySection } from "@/components/home/StorySection";
import { Testimonials } from "@/components/home/Testimonials";

/** Section order follows the Final Website Design Brief. */
export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <BrandHighlights />
      <Testimonials />
      <CategoryTiles />
      <BulkIntro />
      <StorySection />
      <HowToOrder />
      <GiftingBanner />
      <InstagramGallery />
    </>
  );
}
