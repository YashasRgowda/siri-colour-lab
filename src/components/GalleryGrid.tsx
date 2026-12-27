"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import type { GalleryCategory } from "@/data/gallery";
import { Lightbox } from "./Lightbox";
import { loaderFor } from "@/lib/photoLoader";

/**
 * Sticky category pills + an even bento grid (fixed row height, so nothing looks ragged).
 * Album spreads and other wide photos span two columns, the odd tall portrait spans two rows,
 * and the first photo of every view is a big feature tile. Tap any photo for the full, uncropped view.
 */
export function GalleryGrid({ categories }: { categories: GalleryCategory[] }) {
  const [cat, setCat] = useState("all");
  const [open, setOpen] = useState<number | null>(null);

  // "All" interleaves the categories (one from each in turn) so the grid mixes weddings, babies, albums…
  const all = useMemo(() => {
    const lists = categories.map((c) => c.photos.map((p) => ({ ...p, cat: c.slug, catName: c.name })));
    const longest = Math.max(...lists.map((l) => l.length));
    return Array.from({ length: longest }).flatMap((_, i) => lists.map((l) => l[i]).filter(Boolean));
  }, [categories]);
  const shown = cat === "all" ? all : all.filter((p) => p.cat === cat);
  const current = categories.find((c) => c.slug === cat);

  const pills = [{ slug: "all", name: "All", count: all.length }, ...categories.map((c) => ({ slug: c.slug, name: c.name, count: c.photos.length }))];

  const tile = (ratio: number, i: number) => {
    if (ratio >= 1.9) return { cls: "col-span-2", sizes: "(min-width: 1024px) 640px, 100vw" };
    if (i === 0) return { cls: "col-span-2 row-span-2", sizes: "(min-width: 1024px) 640px, 100vw" };
    if (ratio <= 0.9) return { cls: "row-span-2", sizes: "(min-width: 1024px) 320px, 50vw" };
    return { cls: "", sizes: "(min-width: 1024px) 320px, 50vw" };
  };

  return (
    <div>
      {/* Filters stay in reach while scrolling, tucked under the floating header */}
      <div className="sticky top-[5.25rem] z-30 -mx-1 lg:top-24">
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto rounded-full border border-ink/10 bg-cream/85 p-1.5 shadow-[0_12px_30px_-18px_rgba(35,32,22,0.45)] backdrop-blur-md lg:inline-flex">
          {pills.map((p) => {
            const active = p.slug === cat;
            return (
              <button
                key={p.slug}
                type="button"
                onClick={() => {
                  setCat(p.slug);
                  setOpen(null);
                }}
                aria-pressed={active}
                className={`shrink-0 rounded-full px-4 py-2.5 text-[0.68rem] font-extrabold tracking-widest uppercase transition sm:px-5 ${
                  active ? "bg-navy text-cream shadow-[0_8px_18px_-8px_rgba(6,28,78,0.6)]" : "text-ink/55 hover:bg-white hover:text-navy"
                }`}
              >
                {p.name} <span className={active ? "text-mustard" : "text-ink/30"}>{p.count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
        <h2 className="display text-3xl font-black tracking-tight text-navy uppercase sm:text-4xl">{current ? current.name : "All work"}</h2>
        <p className="text-[0.85rem] text-ink/55">
          {current ? current.description : "Shot in our studio, designed by our team and printed in our lab."}{" "}
          <span className="font-bold text-ink/40">· {shown.length} photos</span>
        </p>
      </div>

      <ul className="mt-7 grid grid-flow-dense auto-rows-[9.5rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] lg:auto-rows-[13.5rem] lg:grid-cols-4 lg:gap-4">
        {shown.map((p, i) => {
          const t = tile(p.w / p.h, i);
          return (
            <li key={`${cat}-${p.src}`} className={`lp-pop ${t.cls}`} style={{ animation: `lpPop 0.35s ease-out ${Math.min(i, 8) * 25}ms backwards` }}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Open photo: ${p.alt}`}
                className="group shine relative block h-full w-full overflow-hidden rounded-2xl bg-cream-2 shadow-[0_2px_10px_rgba(35,32,22,0.08)]"
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  loader={loaderFor(p.src)}
                  fill
                  preload={i < 3}
                  sizes={t.sizes}
                  placeholder={p.blur ? "blur" : "empty"}
                  blurDataURL={p.blur}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-navy-deep/75 via-navy-deep/0 to-transparent opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
                <span className="absolute inset-x-0 bottom-0 flex translate-y-2 items-end justify-between gap-3 p-4 text-left opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  <span>
                    <span className="block text-[0.64rem] font-extrabold tracking-widest text-mustard uppercase">{p.catName}</span>
                    <span className="mt-0.5 line-clamp-1 block text-[0.8rem] font-semibold text-white">{p.alt}</span>
                  </span>
                  <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-xs text-navy">
                    ⤢
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {all.length === 0 && <p className="py-16 text-center text-lg text-ink/55">New photos are on the way. Message us on WhatsApp to see our latest work.</p>}

      <Lightbox items={shown.map((p, i) => ({ ...p, thumbSizes: tile(p.w / p.h, i).sizes }))} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </div>
  );
}
