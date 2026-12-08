"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "./Lightbox";

export type WallPhoto = { src: string; alt: string; caption: string; pos?: string; blur?: string };

const THUMB_SIZES = "(max-width: 640px) 45vw, 260px";

const TILTS = ["-rotate-2", "rotate-2", "-rotate-1", "rotate-1", "-rotate-3", "rotate-3"];

/** Taped polaroids with handwritten captions; tap one to see the full photo. */
export function PolaroidWall({ photos, layout = "row" }: { photos: WallPhoto[]; layout?: "row" | "grid" }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <ul className={layout === "grid" ? "grid grid-cols-2 items-start gap-x-5 gap-y-9 sm:grid-cols-3 sm:gap-x-8 sm:gap-y-12" : "flex flex-wrap gap-6"}>
        {photos.map((p, k) => (
          <li
            key={p.src + k}
            className={layout === "grid" ? (k % 2 === 1 ? "sm:mt-8" : "") : "w-[calc(50%-0.75rem)] sm:w-44 xl:w-[11.4rem]"}
          >
            <button
              type="button"
              onClick={() => setOpen(k)}
              aria-label={`Open photo: ${p.alt}`}
              className={`polaroid relative block w-full transition duration-300 hover:z-10 hover:rotate-0 hover:scale-[1.03] ${TILTS[k % TILTS.length]}`}
            >
              <span className="tape -top-3 left-1/2 -translate-x-1/2 rotate-1" aria-hidden="true" />
              <span className="relative block aspect-square overflow-hidden bg-cream-2">
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes={THUMB_SIZES}
                  placeholder={p.blur ? "blur" : "empty"}
                  blurDataURL={p.blur}
                  className="object-cover"
                  style={{ objectPosition: p.pos ?? "50% 50%" }}
                />
              </span>
              <span className="hand absolute inset-x-0 bottom-1.5 text-center text-base text-ink/60">{p.caption}</span>
            </button>
          </li>
        ))}
      </ul>
      <Lightbox items={photos.map((p) => ({ ...p, thumbSizes: THUMB_SIZES }))} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </>
  );
}
