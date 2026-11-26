import Image from "next/image";
import { Camera } from "lucide-react";
import { storyPhotos } from "@/data/story";

/** Behind-the-scenes photos; empty entries show a labelled frame (never stock imagery). */
export function StoryPhotoGrid() {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4">
      {storyPhotos.map((p, i) => (
        <li key={p.id} className={i % 2 === 1 ? "sm:translate-y-8" : ""}>
          <figure>
            <div className="relative aspect-[4/5] overflow-hidden bg-champagne">
              {p.image ? (
                <Image src={p.image} alt={p.caption} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
              ) : (
                <div className="absolute inset-3 grid place-items-center border border-dashed border-gold-deep/60 text-center">
                  <div className="px-3">
                    <Camera size={24} strokeWidth={1.2} className="mx-auto text-gold-deep" aria-hidden />
                    <p className="mt-2 text-[0.6rem] tracking-[0.18em] text-gold-deep uppercase">Photo coming soon</p>
                  </div>
                </div>
              )}
            </div>
            <figcaption className="mt-2 font-heading text-lg leading-tight text-forest">{p.caption}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
