"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";

export type CarouselCard = {
  slug: string;
  title: string;
  line: string;
  image: string;
  imageAlt: string;
  pos?: string;
  group: string;
  highlight: [string, string];
};

const COPIES = 3;

/**
 * Endless row of tall photo cards (display only: they don't link anywhere). Three copies are rendered and the scroll position
 * quietly re-centres on the middle copy whenever it drifts, so it never runs out.
 */
export function ServiceCarousel({ cards }: { cards: CarouselCard[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const idle = useRef<ReturnType<typeof setTimeout> | null>(null);

  const metrics = useCallback(() => {
    const el = ref.current;
    if (!el) return null;
    const items = el.querySelectorAll<HTMLElement>("[data-card]");
    if (items.length < cards.length * 2) return null;
    const copy = items[cards.length].offsetLeft - items[0].offsetLeft;
    const step = items[1].offsetLeft - items[0].offsetLeft;
    return { el, items, copy, step };
  }, [cards.length]);

  const recentre = useCallback(() => {
    const m = metrics();
    if (!m) return;
    const { el, copy } = m;
    if (el.scrollLeft < copy * 0.5) el.scrollLeft += copy;
    else if (el.scrollLeft > copy * 1.5) el.scrollLeft -= copy;
  }, [metrics]);

  // Start with the middle copy's first card lined up with the page container.
  useEffect(() => {
    const m = metrics();
    if (!m) return;
    const { el, copy } = m;
    // Cards and the heading share the same gutter, so only the centred container offset matters.
    const container = Math.max(0, (el.clientWidth - 1280) / 2);
    el.scrollLeft = copy - container;
    const onScroll = () => {
      if (idle.current) clearTimeout(idle.current);
      idle.current = setTimeout(recentre, 140);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      if (idle.current) clearTimeout(idle.current);
    };
  }, [cards.length, metrics, recentre]);

  const go = (dir: 1 | -1) => {
    const m = metrics();
    if (!m) return;
    m.el.scrollBy({ left: dir * m.step, behavior: "smooth" });
  };

  return (
    <div>
      <div className="relative mt-10">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-cream to-transparent lg:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-cream to-transparent lg:w-24" />
        <div ref={ref} role="region" aria-label="Our services" className="no-scrollbar flex gap-5 overflow-x-auto px-5 pb-2 lg:px-8">
          {Array.from({ length: COPIES }).flatMap((_, copy) =>
            cards.map((c) => {
              const clone = copy !== 1;
              return (
                <article
                  key={`${copy}-${c.slug}`}
                  data-card=""
                  aria-hidden={clone || undefined}
                  className="shine group relative aspect-[3/4] w-64 shrink-0 overflow-hidden rounded-3xl bg-navy sm:w-72"
                >
                  <Image
                    src={c.image}
                    alt={clone ? "" : c.imageAlt}
                    fill
                    sizes="288px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    style={c.pos ? { objectPosition: c.pos } : undefined}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/10 to-transparent" />
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-navy-deep/55 px-3 py-1 text-[0.65rem] font-extrabold tracking-widest text-cream uppercase backdrop-blur-sm">
                    {c.group}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="text-xl font-extrabold text-white">{c.title}</h3>
                    <p className="mt-0.5 line-clamp-1 text-[0.72rem] text-white/60">{c.line}</p>
                    <p className="mt-1.5 text-[0.78rem] font-semibold text-white/75">
                      {c.highlight[0]} <span className="text-mustard">{c.highlight[1]}</span>
                    </p>
                  </div>
                </article>
              );
            }),
          )}
        </div>
      </div>
      <div className="mt-7 flex justify-center gap-3">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Scroll services left"
          className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 text-ink transition hover:border-navy hover:bg-navy hover:text-cream"
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Scroll services right"
          className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 text-ink transition hover:border-navy hover:bg-navy hover:text-cream"
        >
          →
        </button>
      </div>
    </div>
  );
}
