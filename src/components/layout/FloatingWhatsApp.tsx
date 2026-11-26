"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { generalEnquiry } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  // Hidden at checkout so it never covers the cart controls on small screens.
  if (pathname === "/cart") return null;
  return (
    <a
      href={generalEnquiry()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex h-14 items-center gap-3 border border-gold/60 bg-forest-deep px-4 text-gold-light shadow-[0_14px_30px_-12px_rgba(0,0,0,0.55)] transition-all hover:bg-gold hover:text-forest-deep sm:right-6 sm:bottom-6"
    >
      <MessageCircle size={22} aria-hidden />
      <span className="hidden text-[0.72rem] tracking-[0.2em] uppercase md:inline">Chat with us</span>
    </a>
  );
}
