"use client";

import Image, { getImageProps } from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { loaderFor } from "@/lib/photoLoader";

/** thumbSizes: the `sizes` the photo uses on the page, so its already-downloaded copy shows instantly. */
export type LightboxItem = { src: string; alt: string; blur?: string; thumbSizes?: string };

/** The viewer is at most 72rem (1152px) wide. */
const SIZES = "(min-width: 1200px) 1152px, 100vw";

/** Starts downloading a photo at viewer size, so arrowing or swiping to it feels instant. */
function warm(src: string) {
  const { props } = getImageProps({ src, alt: "", fill: true, sizes: SIZES, loader: loaderFor(src) });
  const img = new window.Image();
  img.decoding = "async";
  if (props.sizes) img.sizes = props.sizes;
  if (props.srcSet) img.srcset = props.srcSet;
  img.src = props.src;
}

/** Full-screen photo viewer: arrows / Esc on keyboard, swipe on phones, tap outside to close. */
export function Lightbox({ items, index, onClose, onIndex }: { items: LightboxItem[]; index: number | null; onClose: () => void; onIndex: (i: number) => void }) {
  const step = useCallback((d: number) => index !== null && onIndex((index + d + items.length) % items.length), [index, items.length, onIndex]);
  const [loaded, setLoaded] = useState<string | null>(null);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [index, onClose, step]);

  // Fetch the next and previous photos in the background.
  useEffect(() => {
    if (index === null || items.length < 2) return;
    warm(items[(index + 1) % items.length].src);
    warm(items[(index - 1 + items.length) % items.length].src);
  }, [index, items]);

  if (index === null) return null;
  const current = items[index];
  const sharp = loaded === current.src;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.alt}
      className="lp-pop fixed inset-0 z-[120] flex items-center justify-center bg-navy-deep/95 p-4 backdrop-blur-sm"
      onClick={onClose}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
      }}
    >
      <div key={current.src} className="relative h-[78vh] w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
        {/* The copy already on the page shows at once; the sharp one fades in over it. */}
        {!sharp && (current.thumbSizes || current.blur) && (
          <Image
            src={current.src}
            alt=""
            aria-hidden="true"
            loader={loaderFor(current.src)}
            fill
            sizes={current.thumbSizes ?? "64px"}
            placeholder={current.blur ? "blur" : "empty"}
            blurDataURL={current.blur}
            className="object-contain"
          />
        )}
        <Image
          src={current.src}
          alt={current.alt}
          loader={loaderFor(current.src)}
          fill
          preload
          sizes={SIZES}
          onLoad={() => setLoaded(current.src)}
          className={`object-contain transition-opacity duration-300 ${sharp ? "opacity-100" : "opacity-0"}`}
        />
      </div>
      <p className="absolute bottom-6 left-1/2 w-[90%] -translate-x-1/2 text-center text-sm text-cream/70">
        {current.alt} · {index + 1} / {items.length}
      </p>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-5 right-5 grid h-11 w-11 place-items-center rounded-full bg-cream text-navy transition hover:bg-white"
      >
        ✕
      </button>
      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            aria-label="Previous photo"
            className="absolute top-1/2 left-4 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-cream/30 bg-navy-deep/50 text-cream transition hover:bg-cream hover:text-navy"
          >
            ←
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            aria-label="Next photo"
            className="absolute top-1/2 right-4 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-cream/30 bg-navy-deep/50 text-cream transition hover:bg-cream hover:text-navy"
          >
            →
          </button>
        </>
      )}
    </div>
  );
}
