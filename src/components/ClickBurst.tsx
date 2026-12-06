"use client";

import { useEffect, useRef } from "react";

const COLORS = ["#c05621", "#e3a72f", "#0d3b85", "#6f7d52", "#fbf7ec"];
const EASE = "cubic-bezier(0.2, 0.8, 0.3, 1)";

/** Small brand-coloured confetti burst wherever the mouse clicks (desktop only). */
export function ClickBurst() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dot = (x: number, y: number, size: number, extra: Partial<CSSStyleDeclaration>) => {
      const el = document.createElement("span");
      Object.assign(el.style, {
        position: "absolute",
        left: `${x}px`,
        top: `${y}px`,
        width: `${size}px`,
        height: `${size}px`,
        margin: `${-size / 2}px 0 0 ${-size / 2}px`,
        ...extra,
      });
      host.appendChild(el);
      return el;
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      const { clientX: x, clientY: y } = e;

      const ring = dot(x, y, 34, { border: "3px solid #c05621", borderRadius: "999px" });
      ring.animate([{ transform: "scale(0.3)", opacity: 1 }, { transform: "scale(2.3)", opacity: 0 }], { duration: 540, easing: EASE }).onfinish = () =>
        ring.remove();

      for (let i = 0; i < 13; i++) {
        const size = 5 + Math.random() * 8;
        const shape = i % 3;
        const p = dot(x, y, size, {
          background: COLORS[i % COLORS.length],
          borderRadius: shape === 0 ? "2px" : shape === 2 ? "999px" : "0",
          clipPath: shape === 1 ? "polygon(50% 0, 100% 100%, 0 100%)" : "",
        });
        const angle = Math.random() * Math.PI * 2;
        const dist = 40 + Math.random() * 62;
        const tx = Math.cos(angle) * dist;
        const ty = Math.sin(angle) * dist + 28;
        const spin = Math.random() < 0.5 ? -540 : 540;
        p.animate(
          [
            { transform: "translate(0px, 0px) scale(1) rotate(0deg)", opacity: 1 },
            { transform: `translate(${tx}px, ${ty}px) scale(0) rotate(${spin}deg)`, opacity: 0.9 },
          ],
          { duration: 650 + Math.random() * 250, easing: EASE },
        ).onfinish = () => p.remove();
      }
    };

    window.addEventListener("pointerdown", onDown, { passive: true });
    return () => window.removeEventListener("pointerdown", onDown);
  }, []);

  return <div ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden" />;
}
