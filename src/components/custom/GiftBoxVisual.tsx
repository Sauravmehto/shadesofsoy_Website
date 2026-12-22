import Image from "next/image";

export function GiftBoxVisual() {
  return (
    <div className="mx-auto w-full max-w-[560px] overflow-hidden border border-gold/40 bg-white shadow-soft" role="img" aria-label="Create Your Own Gift Box">
      <div className="relative aspect-[16/10]">
        <Image
          src="/images/hero/build-your-box.jpg"
          alt="Create Your Own Gift Box"
          fill
          sizes="(min-width:1024px) 520px, 92vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}
