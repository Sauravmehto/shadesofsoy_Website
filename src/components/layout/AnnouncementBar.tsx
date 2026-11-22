import { site } from "@/config/site";

export function AnnouncementBar() {
  const text = site.announcement;
  return (
    <div className="overflow-hidden bg-forest-deep text-[0.68rem] tracking-[0.26em] text-gold-light/90 uppercase">
      {/* Static on larger screens, marquee on small screens (modern CSS animation) */}
      <p className="hidden py-2.5 text-center sm:block">{text}</p>
      <div className="flex w-max animate-marquee py-2.5 whitespace-pre sm:hidden" aria-label={text}>
        {[0, 1].map((i) => (
          <span key={i} className="px-8" aria-hidden={i === 1}>
            {text}
            {"      ✦      "}
            {text}
            {"      ✦      "}
          </span>
        ))}
      </div>
    </div>
  );
}
