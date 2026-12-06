"use client";

import { useRef, useState } from "react";

export type Reel = { slug: string; title: string };

/** Vertical lab reels. Tap to play (muted, looping); tap again to pause. */
export function ReelStrip({ reels }: { reels: Reel[] }) {
  return (
    <div className="no-scrollbar mt-8 flex gap-3 overflow-x-auto px-5 pb-2 lg:px-8">
      {reels.map((r) => (
        <ReelCard key={r.slug} reel={r} />
      ))}
    </div>
  );
}

function ReelCard({ reel }: { reel: Reel }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (!loaded) setLoaded(true);
    if (playing) {
      v.pause();
      setPlaying(false);
    } else {
      // src is attached on first play only, so reels cost nothing until tapped
      requestAnimationFrame(() => {
        v.play().then(
          () => setPlaying(true),
          () => setPlaying(false),
        );
      });
    }
  };

  return (
    <div className="group shine relative aspect-[9/16] w-[8.5rem] shrink-0 overflow-hidden rounded-2xl bg-navy sm:w-[9.5rem] lg:w-auto lg:flex-1">
      <video
        ref={video}
        className="h-full w-full object-cover"
        src={loaded ? `/video/reels/${reel.slug}.mp4` : undefined}
        poster={`/video/reels/${reel.slug}.webp`}
        muted
        loop
        playsInline
        preload="none"
        onPause={() => setPlaying(false)}
        aria-label={`${reel.title}, inside Siri Colour Lab`}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? `Pause ${reel.title}` : `Play ${reel.title}`}
        className={`absolute top-1/2 left-1/2 z-10 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-navy shadow-lg backdrop-blur transition hover:scale-105 hover:bg-white ${
          playing ? "opacity-0 focus-visible:opacity-100 group-hover:opacity-100" : "opacity-100"
        }`}
      >
        {playing ? (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
            <rect x="6.5" y="5" width="4" height="14" rx="1.2" />
            <rect x="13.5" y="5" width="4" height="14" rx="1.2" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5" fill="currentColor" aria-hidden="true">
            <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
          </svg>
        )}
      </button>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/75 via-transparent to-transparent" />
      <p className="pointer-events-none absolute inset-x-0 bottom-0 p-3 text-[0.72rem] leading-snug font-bold text-white">{reel.title}</p>
    </div>
  );
}
