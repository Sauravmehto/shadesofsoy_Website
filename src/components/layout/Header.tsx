"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, ShoppingBag, X } from "lucide-react";
import { site, type NavItem } from "@/config/site";
import { useCart } from "@/lib/cart";
import { Logo } from "./Logo";

const linkCls = (active: boolean) =>
  `link-sweep pb-1 text-[0.72rem] font-medium tracking-[0.14em] whitespace-nowrap uppercase transition-colors ${
    active ? "text-gold-light" : "text-ivory/85 hover:text-gold-light"
  }`;

/** Desktop nav item with a hover / focus / click dropdown. */
function NavDropdown({ item, active, pathname }: { item: NavItem; active: boolean; pathname: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pointer = useRef<string>("");

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative flex items-center gap-1"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link href={item.href} aria-current={active ? "page" : undefined} className={linkCls(active)}>
        {item.label}
      </Link>
      <button
        type="button"
        aria-label={`${item.label} menu`}
        aria-expanded={open}
        aria-haspopup="true"
        onPointerDown={(e) => (pointer.current = e.pointerType)}
        onClick={() => {
          // Mouse users already opened it by hovering; keep it open. Touch / keyboard toggle.
          if (pointer.current === "mouse") setOpen(true);
          else setOpen((o) => !o);
          pointer.current = "";
        }}
        className={`grid h-6 w-6 place-items-center transition-colors ${active ? "text-gold-light" : "text-ivory/85 hover:text-gold-light"}`}
      >
        <ChevronDown size={14} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-1/2 z-50 min-w-[210px] -translate-x-1/2 pt-4"
          >
            <ul className="border border-gold/40 bg-forest-deep py-2 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.6)]">
              {item.children!.map((c) => {
                const here = pathname === c.href;
                return (
                  <li key={c.href}>
                    <Link
                      href={c.href}
                      onClick={() => setOpen(false)}
                      aria-current={here ? "page" : undefined}
                      className={`block px-5 py-3 text-[0.7rem] font-medium tracking-[0.14em] whitespace-nowrap uppercase transition-colors hover:bg-forest hover:text-gold-light ${
                        here ? "text-gold-light" : "text-ivory/85"
                      }`}
                    >
                      {c.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CartButton({ className = "" }: { className?: string }) {
  const { count, openCart } = useCart();
  return (
    <button
      type="button"
      onClick={openCart}
      aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}
      className={`relative grid h-11 w-11 shrink-0 place-items-center rounded-full text-gold-light transition-colors hover:bg-forest-deep hover:text-gold ${className}`}
    >
      <ShoppingBag size={19} strokeWidth={1.6} aria-hidden />
      {count > 0 && (
        <span
          data-testid="cart-count"
          className="absolute -top-2 -right-2 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[0.65rem] font-semibold text-forest-deep"
          aria-hidden
        >
          {count > 99 ? "99+" : count}
        </span>
      )}
    </button>
  );
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (item: NavItem) => (item.href === "/" ? pathname === "/" : pathname.startsWith(item.href));

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-500 ${
        scrolled
          ? "border-gold/25 bg-forest-deep/95 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.6)] backdrop-blur-md"
          : "border-gold/15 bg-forest"
      }`}
    >
      <div className="container-x flex h-[var(--header-h)] items-center gap-4 lg:gap-8">
        <Logo className="shrink-0" />

        {/* Nav sits in the middle with the same gap to the logo (left) and the cart icon (right). */}
        <div className="flex flex-1 items-center gap-3 lg:gap-8">
          <nav aria-label="Primary" className="hidden flex-1 items-center justify-center gap-6 lg:flex xl:gap-10">
            {site.nav.map((n) =>
              n.children ? (
                <NavDropdown key={n.label} item={n} active={isActive(n)} pathname={pathname} />
              ) : (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={isActive(n) ? "page" : undefined}
                  className={linkCls(isActive(n))}
                >
                  {n.label}
                </Link>
              ),
            )}
          </nav>

          <CartButton className="ml-auto lg:ml-0" />

          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger
              className="grid h-11 w-11 place-items-center border border-gold/40 text-gold-light lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={20} />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm" />
              <Dialog.Content
                className="fixed top-0 right-0 bottom-0 z-[70] flex w-[min(86vw,360px)] flex-col overflow-y-auto bg-forest-deep px-8 pt-6 pb-10 text-ivory shadow-2xl"
                aria-describedby={undefined}
              >
                <div className="flex items-center justify-between">
                  <Dialog.Title className="eyebrow">Menu</Dialog.Title>
                  <Dialog.Close className="grid h-11 w-11 place-items-center text-gold-light" aria-label="Close menu">
                    <X size={22} />
                  </Dialog.Close>
                </div>
                <nav aria-label="Mobile" className="mt-6 flex flex-1 flex-col">
                  {site.nav.map((n, i) => (
                    <motion.div
                      key={n.label}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + i * 0.06, duration: 0.5 }}
                      className="border-b border-gold/15"
                    >
                      {n.children ? (
                        <>
                          <p className={`pt-4 pb-1 font-heading text-[1.7rem] ${isActive(n) ? "text-gold-light" : "text-ivory"}`}>
                            {n.label}
                          </p>
                          <ul className="mb-3 flex flex-col">
                            {n.children.map((c) => (
                              <li key={c.href}>
                                <Link
                                  href={c.href}
                                  onClick={() => setOpen(false)}
                                  aria-current={pathname === c.href ? "page" : undefined}
                                  className={`block py-2.5 pl-4 text-[0.76rem] font-medium tracking-[0.14em] uppercase ${
                                    pathname === c.href ? "text-gold-light" : "text-ivory/80"
                                  }`}
                                >
                                  — {c.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </>
                      ) : (
                        <Link
                          href={n.href}
                          onClick={() => setOpen(false)}
                          className={`block py-4 font-heading text-[1.7rem] ${isActive(n) ? "text-gold-light" : "text-ivory"}`}
                        >
                          {n.label}
                        </Link>
                      )}
                    </motion.div>
                  ))}
                </nav>
                <Link href="/cart" onClick={() => setOpen(false)} className="btn btn-gold mt-8">
                  <ShoppingBag size={16} aria-hidden /> View cart
                </Link>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
