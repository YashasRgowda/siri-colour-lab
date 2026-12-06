import Link from "next/link";
import { ColourWheel } from "./ColourWheel";

/** Colour-wheel mark + wordmark. `light` = white text for dark backgrounds. */
export function Logo({ light = false, large = false }: { light?: boolean; large?: boolean }) {
  return (
    <Link href="/" aria-label="Siri Colour Lab home" className="group flex shrink-0 items-center gap-2.5">
      <ColourWheel size={large ? 42 : 34} className="transition-transform duration-700 group-hover:rotate-90" />
      <span className="flex flex-col leading-none">
        <span className={`display whitespace-nowrap font-extrabold transition-colors duration-300 ${large ? "text-[1.3rem]" : "text-[1.08rem]"} ${light ? "text-white" : "text-navy"}`}>
          Siri Colour Lab
        </span>
        <span className={`mt-1 whitespace-nowrap text-[0.62rem] transition-colors duration-300 font-semibold uppercase tracking-[0.24em] ${light ? "text-white/60" : "text-ink/45"}`}>
          For fine prints
        </span>
      </span>
    </Link>
  );
}
