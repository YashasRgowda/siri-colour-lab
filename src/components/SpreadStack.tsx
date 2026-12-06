"use client";

import Image from "next/image";
import { useCallback, useState } from "react";

type Spread = { src: string; alt: string; w: number; h: number };

const POSES = [
  "translateY(0px) rotate(0deg) scale(1)",
  "translateY(-14px) rotate(1.6deg) scale(0.965)",
  "translateY(-26px) rotate(-1.2deg) scale(0.93)",
];

/** A paper stack of album spreads: the top card swaps to the back on next/previous. */
export function SpreadStack({ spreads, title, eyebrow }: { spreads: Spread[]; title: string; eyebrow: string }) {
  const [top, setTop] = useState(0);
  const n = spreads.length;
  const go = useCallback((d: number) => setTop((t) => (t + d + n) % n), [n]);

  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-terra">{eyebrow}</p>
          <h2 className="display mt-2 text-3xl font-black tracking-tight text-navy uppercase sm:text-4xl">{title}</h2>
        </div>
        <div className="flex gap-2">
          {[-1, 1].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => go(d)}
              aria-label={d < 0 ? "Previous spread" : "Next spread"}
              className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 text-ink/60 transition hover:border-navy hover:text-navy active:scale-95"
            >
              <svg viewBox="0 0 24 24" className={`h-4 w-4 ${d < 0 ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          ))}
        </div>
      </div>

      <div className="relative mx-auto mt-12 max-w-4xl">
        <div className="relative" style={{ paddingTop: 26 }}>
          {spreads.map((s, k) => {
            const depth = (k - top + n) % n;
            const visible = depth < POSES.length;
            const first = depth === 0;
            return (
              <div
                key={s.src}
                className="rounded-2xl bg-white p-2 shadow-[0_24px_50px_-24px_rgba(6,28,78,0.4)] ring-1 ring-ink/10 transition-all duration-[380ms] ease-[cubic-bezier(.2,.8,.3,1)]"
                style={{
                  position: first ? "relative" : "absolute",
                  inset: first ? undefined : 0,
                  top: first ? undefined : 26,
                  transform: visible ? POSES[depth] : POSES[2],
                  opacity: visible ? 1 : 0,
                  zIndex: n - depth,
                  pointerEvents: first ? "auto" : "none",
                }}
                aria-hidden={!first}
              >
                <Image
                  src={s.src}
                  alt={first ? s.alt : ""}
                  width={s.w}
                  height={s.h}
                  sizes="(min-width: 1024px) 880px, 100vw"
                  className="max-h-[26rem] w-full rounded-xl object-contain"
                />
              </div>
            );
          })}
        </div>
        <div className="mt-5 flex justify-center gap-2.5">
          {spreads.map((s, k) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setTop(k)}
              aria-label={`Show spread ${k + 1}`}
              aria-current={k === top || undefined}
              className={`hit h-1.5 rounded-full transition-all duration-300 ${k === top ? "w-6 bg-navy" : "w-1.5 bg-ink/20 hover:bg-ink/40"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
