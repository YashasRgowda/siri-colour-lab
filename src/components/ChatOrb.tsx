"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ColourWheel } from "./ColourWheel";
import { whatsappLink } from "@/lib/shop";

const KEY = "siri-orb-dismissed";

function wasDismissed() {
  try {
    return sessionStorage.getItem(KEY) === "1";
  } catch {
    return false; // no storage (server render or blocked): treat as not dismissed
  }
}

/**
 * Floating WhatsApp orb (tablet and desktop). The greeting bubble only shows once the
 * visitor has scrolled past the first screen, so it never sits on top of the hero.
 * On the homepage the orb itself waits too: the hero already has its own quote bar.
 */
export function ChatOrb({ whatsapp }: { whatsapp: string }) {
  const pathname = usePathname();
  const [dismissed, setDismissed] = useState(wasDismissed);
  const [past, setPast] = useState(false);

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.85);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const dismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* ignore */
    }
  };

  const link = whatsappLink(whatsapp);
  const bubble = past && !dismissed;
  const show = pathname !== "/" || past;

  return (
    <div
      aria-hidden={!show || undefined}
      inert={!show}
      className={`fixed right-6 bottom-6 z-[95] hidden transition-[opacity,transform] duration-300 md:block ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      {bubble && (
        <div className="lp-pop absolute right-0 bottom-[82px] w-[15.5rem] rounded-2xl bg-white py-3 pr-8 pl-3 shadow-[0_18px_40px_-14px_rgba(9,44,99,0.45)] ring-1 ring-navy/10">
          <a href={link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-cream">
              <ColourWheel size={20} />
            </span>
            <span className="text-[0.8rem] leading-snug text-ink/80">
              Hi 👋 Need prints or a shoot? <span className="font-bold text-navy">Chat with us</span>
            </span>
          </a>
          <button
            type="button"
            onClick={dismiss}
            aria-label="Hide message"
            className="absolute top-1.5 right-2 grid h-6 w-6 place-items-center rounded-full text-[0.8rem] text-ink/40 transition hover:bg-cream hover:text-ink"
          >
            ×
          </button>
        </div>
      )}
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Siri Colour Lab on WhatsApp"
        className="relative ml-auto flex h-[60px] w-[60px] items-center justify-center rounded-full bg-white shadow-[0_12px_30px_-8px_rgba(9,44,99,0.45)] ring-1 ring-navy/10 transition-transform duration-300 hover:scale-105"
      >
        <ColourWheel size={34} />
        <span className="absolute top-0.5 right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#22c55e]" aria-hidden="true" />
        <span className="orb-ping pointer-events-none absolute inset-0 rounded-full border-2 border-navy/25" aria-hidden="true" />
      </a>
    </div>
  );
}
