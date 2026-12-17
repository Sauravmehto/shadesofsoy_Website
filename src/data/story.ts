/**
 * Behind-the-scenes photos for "Our Story". Use the founder's real photographs — no stock imagery.
 * Add a file to /public/images/story and set `image`; `null` shows a labelled empty frame.
 */
export interface StoryPhoto {
  id: "founder" | "learning" | "notes" | "development";
  caption: string;
  image: string | null;
}

export const storyPhotos: StoryPhoto[] = [
  { id: "founder", caption: "Our founder making candles", image: null },
  { id: "learning", caption: "Learning candle-making on YouTube", image: null },
  { id: "notes", caption: "Handwritten notes and experiments", image: null },
  { id: "development", caption: "Developing our products", image: null },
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
