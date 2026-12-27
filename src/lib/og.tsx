import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

const COLORS = ["#e8453c", "#f0662e", "#f28c28", "#f6c445", "#c5d43e", "#8bc34a", "#2bb3a3", "#2f8fd8", "#3b6fe0", "#5a4fd6", "#9a48c9", "#d6409f"];

function wheelPaths(r = 50, inner = 20) {
  const seg = (Math.PI * 2) / COLORS.length;
  const gap = 0.035;
  const p = (rad: number, a: number) => `${(50 + rad * Math.cos(a)).toFixed(2)} ${(50 + rad * Math.sin(a)).toFixed(2)}`;
  return COLORS.map((c, i) => {
    const a0 = i * seg - Math.PI / 2 + gap;
    const a1 = (i + 1) * seg - Math.PI / 2 - gap;
    return { c, d: `M ${p(inner, a0)} L ${p(r, a0)} A ${r} ${r} 0 0 1 ${p(r, a1)} L ${p(inner, a1)} A ${inner} ${inner} 0 0 0 ${p(inner, a0)} Z` };
  });
}

export function ogImage({ eyebrow, title, rating }: { eyebrow: string; title: string; rating: { value: number; count: number } }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0d3b85", color: "white", position: "relative", padding: 72, flexDirection: "column", justifyContent: "space-between" }}>
        <svg viewBox="0 0 100 100" width={620} height={620} style={{ position: "absolute", right: -170, top: -120, opacity: 0.22 }}>
          {wheelPaths().map((p) => (
            <path key={p.c} d={p.d} fill={p.c} />
          ))}
        </svg>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg viewBox="0 0 100 100" width={56} height={56}>
            {wheelPaths().map((p) => (
              <path key={p.c} d={p.d} fill={p.c} />
            ))}
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 36, fontWeight: 700 }}>Siri Colour Lab</div>
            <div style={{ fontSize: 16, letterSpacing: 5, color: "rgba(255,255,255,0.55)" }}>FOR FINE PRINTS · EST. 2013</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
          <div style={{ fontSize: 24, color: "rgba(255,255,255,0.6)", letterSpacing: 3, textTransform: "uppercase" }}>{eyebrow}</div>
          <div style={{ fontSize: 68, lineHeight: 1.05, fontWeight: 700, marginTop: 18 }}>{title}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 24, color: "rgba(255,255,255,0.7)" }}>
          <div style={{ display: "flex" }}>Gandhi Bazaar, Basavanagudi, Bengaluru</div>
          <div style={{ display: "flex" }}>Rated {rating.value} / 5 on Google · {rating.count} reviews</div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 8, display: "flex", background: "#c05621" }} />
      </div>
    ),
    ogSize,
  );
}
