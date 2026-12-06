"use client";

import { useEffect, useRef, useState } from "react";

/** Muted looping lab footage that only loads & plays while visible (saves data on mobile). */
export function LabVideo({
  className = "",
  src = "/video/inside-the-lab.mp4",
  poster = "/video/inside-the-lab-poster.webp",
  label = "Inside Siri Colour Lab: photo printers, album designers and finished albums",
}: {
  className?: string;
  src?: string;
  poster?: string;
  label?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setLoad(true);
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !load) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (inView && !reduce) el.play().catch(() => {});
    else el.pause();
  }, [inView, load]);

  return (
    <video
      ref={ref}
      className={className}
      src={load ? src : undefined}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
    />
  );
}
