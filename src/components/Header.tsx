"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { hasDarkHero, nav } from "@/data/site";
import { whatsappLink } from "@/lib/shop";

/**
 * Transparent over the hero, then a floating navy pill once the page scrolls.
 * Phones get a navy menu panel.
 */
export function Header({ phone, whatsapp }: { phone: { display: string; tel: string }; whatsapp: string }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    // keep the page still behind the open menu
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const darkTop = hasDarkHero(pathname);
  const pill = scrolled;
  const light = pill || darkTop; // light text on a dark background

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));

  const linkCls = (active: boolean) =>
    `text-[0.8rem] font-semibold tracking-wide transition ${
      light ? (active ? "text-mustard" : "text-white/75 hover:text-white") : active ? "text-terra" : "text-ink/65 hover:text-navy"
    }`;

  return (
    <>
      {/* tap anywhere outside the menu to close it */}
      {open && <div className="fixed inset-0 z-[89] bg-navy-deep/40 backdrop-blur-[2px] lg:hidden" onClick={() => setOpen(false)} aria-hidden="true" />}
      <header className={`fixed inset-x-0 top-0 z-90 transition-all duration-300 ${pill ? "px-4" : "px-0"}`}>
        <div
          className={`mx-auto flex items-center justify-between gap-4 transition-all duration-300 ${
            pill
              ? "mt-4 max-w-6xl rounded-full border border-white/10 bg-navy-deep/85 py-2.5 pr-2.5 pl-6 shadow-[0_18px_50px_-18px_rgba(4,18,58,0.75)] backdrop-blur-xl"
              : "mt-0 max-w-7xl rounded-none border border-transparent bg-transparent px-5 py-5 lg:px-8"
          }`}
        >
          <Logo light={light} />

          <nav aria-label="Main" className="hidden items-center gap-6 lg:flex xl:gap-7">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className={linkCls(isActive(item.href))}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${phone.tel}`}
              aria-label={`Call ${phone.display}`}
              className={`grid h-10 w-10 place-items-center rounded-full border transition hover:-translate-y-0.5 ${
                light ? "border-white/25 text-white hover:border-white/60" : "border-ink/20 text-navy hover:border-navy"
              }`}
            >
              <Phone className="h-[1.05rem] w-[1.05rem]" strokeWidth={2} aria-hidden="true" />
            </a>
            <a
              href={whatsappLink(whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className={`glow-ring hidden items-center gap-2 rounded-full py-2 pr-2 pl-5 text-[0.72rem] font-extrabold tracking-widest uppercase transition hover:-translate-y-0.5 md:flex ${
                light ? "bg-white text-navy hover:shadow-[0_10px_24px_-8px_rgba(255,255,255,0.35)]" : "bg-navy text-cream hover:shadow-[0_10px_24px_-8px_rgba(6,28,78,0.5)]"
              }`}
            >
              Get a quote
              <span aria-hidden="true" className={`grid h-7 w-7 place-items-center rounded-full text-[0.7rem] ${light ? "bg-navy text-cream" : "bg-cream text-navy"}`}>
                ↗
              </span>
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={`grid h-10 w-10 place-items-center rounded-full border transition lg:hidden ${light || open ? "border-white/20 text-white" : "border-ink/20 text-navy"} ${
                open && !light ? "bg-navy" : ""
              }`}
            >
              {open ? <X className="h-[1.1rem] w-[1.1rem]" strokeWidth={2.2} aria-hidden="true" /> : <Menu className="h-[1.1rem] w-[1.1rem]" strokeWidth={2.2} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {open && (
          <div
            id="mobile-menu"
            className="lp-pop mx-4 mt-2 max-h-[75vh] overflow-y-auto rounded-3xl border border-white/10 bg-navy-deep/95 p-4 shadow-[0_34px_70px_-30px_rgba(4,18,58,0.7)] backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile" className="grid">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-[0.95rem] font-bold transition hover:bg-white/10 ${isActive(item.href) ? "bg-white/[0.06] text-mustard" : "text-white/85"}`}
                >
                  {item.label}
                  <span aria-hidden="true" className={isActive(item.href) ? "text-mustard" : "text-white/30"}>
                    →
                  </span>
                </Link>
              ))}
            </nav>
            <a
              href={whatsappLink(whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 block w-full rounded-xl bg-white px-5 py-3.5 text-center text-sm font-extrabold tracking-widest text-navy uppercase"
            >
              Get a quote
            </a>
          </div>
        )}
      </header>
      {!darkTop && <div className="h-24" aria-hidden="true" />}
    </>
  );
}
