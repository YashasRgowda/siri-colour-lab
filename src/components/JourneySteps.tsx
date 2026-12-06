import type { LucideIcon } from "lucide-react";
import { Reveal } from "./Reveal";

export type Step = { title: string; text: string; note?: string; Icon?: LucideIcon };

const ROTATE = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "-rotate-1"];

/** Numbered stamps + slightly tilted paper cards joined by a dashed, hand-drawn path. */
export function JourneySteps({ steps }: { steps: Step[] }) {
  const cols = steps.length >= 5 ? "lg:grid-cols-5 lg:gap-4" : "lg:grid-cols-4 lg:gap-6";
  return (
    <div className="relative mt-12">
      <svg
        className="pointer-events-none absolute inset-x-0 top-6 hidden h-[26rem] w-full text-terra/35 lg:block"
        viewBox="0 0 1200 420"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M60 90 C 220 30, 320 190, 480 130 S 740 40, 880 160 S 1080 320, 1150 250" stroke="currentColor" strokeWidth="2.5" strokeDasharray="7 9" strokeLinecap="round" />
        <path d="M1150 250 l-16 -4 10 12 z" fill="currentColor" />
      </svg>
      <span className="absolute top-4 bottom-8 left-[1.35rem] border-l-2 border-dashed border-terra/35 lg:hidden" aria-hidden="true" />
      <ol className={`relative grid gap-8 ${cols}`}>
        {steps.map(({ title, text, note, Icon }, k) => (
          <Reveal as="li" key={title} delay={k * 0.09} className={`relative flex gap-4 lg:block ${k % 2 === 1 ? "lg:mt-16" : ""}`}>
            <span className="stamp relative z-10 grid h-11 w-11 shrink-0 place-items-center bg-cream text-terra">
              <span className="display text-base font-black">{k + 1}</span>
            </span>
            <div className={`flex-1 rounded-2xl border border-ink/10 bg-paper p-5 shadow-[0_14px_30px_-18px_rgba(35,32,22,0.35)] lg:mt-4 ${ROTATE[k % ROTATE.length]}`}>
              {Icon && <Icon className="h-11 w-11 text-navy/70" strokeWidth={1.4} aria-hidden="true" />}
              <h3 className={`display text-lg leading-tight font-black text-navy ${Icon ? "mt-2" : ""}`}>{title}</h3>
              <p className="mt-1.5 text-[0.8rem] leading-relaxed text-ink/60">{text}</p>
              {note && <p className="hand mt-2.5 text-lg text-terra/80">{note} ✦</p>}
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}
