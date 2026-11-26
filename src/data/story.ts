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
