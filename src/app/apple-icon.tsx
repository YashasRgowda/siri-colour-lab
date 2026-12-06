import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const COLORS = ["#e8453c", "#f0662e", "#f28c28", "#f6c445", "#c5d43e", "#8bc34a", "#2bb3a3", "#2f8fd8", "#3b6fe0", "#5a4fd6", "#9a48c9", "#d6409f"];

export default function AppleIcon() {
  const seg = (Math.PI * 2) / COLORS.length;
  const p = (rad: number, a: number) => `${(50 + rad * Math.cos(a)).toFixed(2)} ${(50 + rad * Math.sin(a)).toFixed(2)}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0d3b85" }}>
        <svg viewBox="0 0 100 100" width={130} height={130}>
          {COLORS.map((c, i) => {
            const a0 = i * seg - Math.PI / 2 + 0.035;
            const a1 = (i + 1) * seg - Math.PI / 2 - 0.035;
            return <path key={c} fill={c} d={`M ${p(20, a0)} L ${p(50, a0)} A 50 50 0 0 1 ${p(50, a1)} L ${p(20, a1)} A 20 20 0 0 0 ${p(20, a0)} Z`} />;
          })}
        </svg>
      </div>
    ),
    size,
  );
}
