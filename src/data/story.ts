/**
 * Behind-the-scenes photos for "Our Story". Use the founder's real photographs — no stock imagery.
 * Add a file to /public/images/story and set `image`; `null` shows a labelled empty frame.
 */
export interface StoryPhoto {
  id: "founder" | "learning" | "notes" | "development";
  caption: string;
  image: string | null;
  reelUrl?: string;
  postUrl?: string;
}

export const storyPhotos: StoryPhoto[] = [
  {
    id: "founder",
    caption: "Candle making in process",
    image: "/images/story/founder-making-candles-reel.png",
    reelUrl: "https://www.instagram.com/reel/CZBsTLmqcJ_/?cnvx=aTVhNTZsZnc5cGMz",
  },
  {
    id: "learning",
    caption: "The initial candle designs",
    image: "/images/story/learning-candle-making-reel.png",
    reelUrl: "https://www.instagram.com/reel/CZlmDxnDr5H/?bqrl=MWhtYjM4NHg1aGdicw%3D%3D",
  },
  {
    id: "notes",
    caption: "The journey we had in our packaging designs",
    image: "/images/story/handwritten-notes-reel.png",
    reelUrl: "https://www.instagram.com/reel/DYywtT8z1T6/?cnvx=MWQzcWFpaXN1amtxOQ%3D%3D",
  },
  {
    id: "development",
    caption: "From where we started and where we are now",
    image: "/images/story/developing-products-post.png",
    postUrl: "https://www.instagram.com/p/C2W0s8oyxg4/?hvrq=MTRqeWxlenVrZGNxNA%3D%3D&img_index=1",
  },
];

export interface StoryJourneyLink {
  title: string;
  url: string;
}

export const storyJourneyLinks: StoryJourneyLink[] = [
  {
    title: "Started from the small cupboard while learning how to make reels",
    url: "https://www.instagram.com/share/FTsXFhFsH",
  },
  { title: "Making candles", url: "https://www.instagram.com/share/_mRM4eQQ2" },
  { title: "Our first magazine cover featuring", url: "https://www.instagram.com/share/GDvs5Sge7" },
];

export const storySidebarSlides = [
  "/images/story/our-story-slider-01-ocean-mist.jpeg",
  "/images/story/our-story-slider-02-vanilla.jpeg",
  "/images/story/our-story-slider-03-amber-grid.jpeg",
  "/images/story/our-story-slider-04-coffee.jpeg",
  "/images/story/our-story-slider-05-emerald-grid.jpeg",
  "/images/story/our-story-slider-06-lavender.jpeg",
] as const;
