"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Phones: a centred, swipeable row with arrows and dots.
 * Tablets and up: a plain three-column grid.
 */
export function SnapRow({ children, labels }: { children: ReactNode; labels: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const items = Children.toArray(children);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const kids = Array.from(el.children) as HTMLElement[];
      const mid = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let dist = Infinity;
      kids.forEach((k, i) => {
        const d = Math.abs(k.offsetLeft + k.offsetWidth / 2 - mid);
        if (d < dist) {
          dist = d;
          best = i;
        }
      });
      setActive(best);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const show = (i: number) => {
    const el = ref.current;
    const kid = el?.children[i] as HTMLElement | undefined;
    if (!el || !kid) return;
    el.scrollTo({ left: kid.offsetLeft - (el.clientWidth - kid.offsetWidth) / 2, behavior: "smooth" });
  };

  return (
    <>
      <div
        ref={ref}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[12vw] pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 md:gap-8"
      >
        {items.map((child, i) => (
          <div key={i} className="w-[76vw] shrink-0 snap-center sm:w-auto sm:shrink">
            {child}
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-center gap-4 sm:hidden">
        <button
          type="button"
          onClick={() => show(Math.max(0, active - 1))}
          disabled={active === 0}
          aria-label="Previous"
          className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 text-ink/60 transition active:scale-95 disabled:opacity-30"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4 rotate-180" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
        <div className="flex gap-2.5">
          {labels.map((l, i) => (
            <button
              key={l}
              type="button"
              onClick={() => show(i)}
              aria-label={`Show “${l}”`}
              className={`hit h-1.5 rounded-full transition-all duration-300 ${i === active ? "w-6 bg-navy" : "w-1.5 bg-ink/20"}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => show(Math.min(items.length - 1, active + 1))}
          disabled={active === items.length - 1}
          aria-label="Next"
          className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 text-ink/60 transition active:scale-95 disabled:opacity-30"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </>
  );
}
