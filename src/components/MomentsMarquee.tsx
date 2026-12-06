import Image from "next/image";
import Link from "next/link";

export type Moment = {
  tone: "terra" | "plum" | "mustard" | "sage" | "navy";
  image: string;
  pos?: string;
  title: string;
  meta: string;
  text: string;
  href: string;
  cta: string;
};

const TONES: Record<Moment["tone"], { bg: string; title: string; meta: string; text: string; btn: string }> = {
  terra: { bg: "bg-terra", title: "text-cream", meta: "text-cream/60", text: "text-cream/80", btn: "bg-navy text-cream hover:bg-navy-deep" },
  plum: { bg: "bg-plum", title: "text-cream", meta: "text-cream/60", text: "text-cream/80", btn: "bg-navy text-cream hover:bg-navy-deep" },
  mustard: { bg: "bg-mustard", title: "text-navy", meta: "text-navy/55", text: "text-navy/75", btn: "bg-navy text-cream hover:bg-navy-deep" },
  sage: { bg: "bg-sage", title: "text-cream", meta: "text-cream/60", text: "text-cream/80", btn: "bg-navy text-cream hover:bg-navy-deep" },
  navy: { bg: "bg-navy", title: "text-cream", meta: "text-cream/55", text: "text-cream/75", btn: "bg-terra text-cream hover:bg-terra-deep" },
};

/** Tilt + nudge for each polaroid, repeating, so the row looks hand-pinned. */
const TILTS = ["-rotate-6 -ml-2", "rotate-3 ml-0", "-rotate-6 ml-3", "rotate-4 -ml-1"];

/** Slow endless row of coloured cards, each topped with a tilted polaroid photo. */
export function MomentsMarquee({ items }: { items: Moment[] }) {
  return (
    <div className="relative mt-10 overflow-hidden">
      <div className="animate-marquee-slow flex w-max items-stretch gap-10 px-5 pt-40 pb-2 hover:[animation-play-state:paused]">
        {[0, 1].flatMap((copy) =>
          items.map((m, k) => {
            const t = TONES[m.tone];
            const clone = copy === 1;
            return (
              <article
                key={`${copy}-${m.title}`}
                aria-hidden={clone || undefined}
                className={`relative flex w-72 shrink-0 flex-col rounded-xl px-6 pt-[6.8rem] pb-7 ${t.bg}`}
              >
                <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
                  <svg className="absolute inset-x-0 bottom-8 h-36 w-full opacity-15" viewBox="0 0 320 160" fill="none" aria-hidden="true">
                    <path d="M20 130 C 80 40, 150 150, 210 70 S 290 40, 310 90" stroke="currentColor" strokeWidth="2.5" strokeDasharray="6 8" strokeLinecap="round" />
                    <path d="M14 136 l12 -12 M14 124 l12 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                    <circle cx="310" cy="90" r="5" stroke="currentColor" strokeWidth="2.5" />
                  </svg>
                </div>
                <div
                  className={`absolute -top-[8.8rem] left-1/2 w-44 -translate-x-1/2 transform-gpu rounded-md bg-[#fffdf6] p-2 shadow-[0_14px_30px_-12px_rgba(35,32,22,0.5)] will-change-transform [backface-visibility:hidden] [outline:1px_solid_transparent] ${
                    TILTS[k % TILTS.length]
                  }`}
                >
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[3px] bg-cream-2">
                    <Image src={m.image} alt={clone ? "" : m.title} fill sizes="176px" className="scale-[1.03] object-cover" style={{ objectPosition: m.pos ?? "50% 50%" }} />
                  </div>
                </div>
                <h3 className={`display relative text-center text-xl font-extrabold tracking-[0.14em] uppercase ${t.title}`}>{m.title}</h3>
                <p className={`relative mt-1 text-center text-[0.65rem] font-bold tracking-widest uppercase ${t.meta}`}>{m.meta}</p>
                <p className={`relative mt-3 flex-1 text-center text-[0.78rem] leading-relaxed ${t.text}`}>{m.text}</p>
                <Link
                  href={m.href}
                  tabIndex={clone ? -1 : undefined}
                  className={`relative mx-auto mt-4 flex items-center gap-2 rounded-full px-6 py-2.5 text-[0.66rem] font-extrabold tracking-widest uppercase transition ${t.btn}`}
                >
                  {m.cta} <span aria-hidden="true">→</span>
                </Link>
              </article>
            );
          }),
        )}
      </div>
    </div>
  );
}
