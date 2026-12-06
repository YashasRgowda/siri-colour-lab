"use client";

import Image from "next/image";
import { useCallback, useEffect } from "react";

export type LightboxItem = { src: string; alt: string };

/** Full-screen photo viewer: arrows / Esc on keyboard, tap outside to close. */
export function Lightbox({ items, index, onClose, onIndex }: { items: LightboxItem[]; index: number | null; onClose: () => void; onIndex: (i: number) => void }) {
  const step = useCallback((d: number) => index !== null && onIndex((index + d + items.length) % items.length), [index, items.length, onIndex]);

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

  if (index === null) return null;
  const current = items[index];

  return (
    <div role="dialog" aria-modal="true" aria-label={current.alt} className="lp-pop fixed inset-0 z-[120] flex items-center justify-center bg-navy-deep/95 p-4 backdrop-blur-sm" onClick={onClose}>
      <div className="relative h-[78vh] w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
        <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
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
