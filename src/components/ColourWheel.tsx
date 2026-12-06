const COLORS = ["#e8453c", "#f0662e", "#f28c28", "#f6c445", "#c5d43e", "#8bc34a", "#2bb3a3", "#2f8fd8", "#3b6fe0", "#5a4fd6", "#9a48c9", "#d6409f"];

/**
 * The Siri Colour Lab mark: a 12-segment colour wheel, inspired by their original logo.
 * `mono` paints every segment in the current text colour (used for watermarks).
 */
export function ColourWheel({ size = 32, className = "", mono = false }: { size?: number; className?: string; mono?: boolean }) {
  const r = 50;
  const inner = 20;
  const seg = (Math.PI * 2) / COLORS.length;
  const gap = 0.035;
  const p = (rad: number, a: number) => `${(50 + rad * Math.cos(a)).toFixed(2)} ${(50 + rad * Math.sin(a)).toFixed(2)}`;
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true" className={className}>
      {COLORS.map((c, i) => {
        const a0 = i * seg - Math.PI / 2 + gap;
        const a1 = (i + 1) * seg - Math.PI / 2 - gap;
        return (
          <path
            key={c}
            d={`M ${p(inner, a0)} L ${p(r, a0)} A ${r} ${r} 0 0 1 ${p(r, a1)} L ${p(inner, a1)} A ${inner} ${inner} 0 0 0 ${p(inner, a0)} Z`}
            fill={mono ? "currentColor" : c}
          />
        );
      })}
    </svg>
  );
}
