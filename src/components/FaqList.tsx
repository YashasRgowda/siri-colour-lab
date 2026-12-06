"use client";

import { useId, useState } from "react";
import type { Faq } from "@/data/services";
import { Reveal } from "./Reveal";

/**
 * Accordion cards (first one open). Answers stay in the HTML when closed, so search
 * engines and the FAQ schema (rendered by the page) always see them.
 */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  const [open, setOpen] = useState(0);
  const base = useId();
  return (
    <div className="grid gap-3">
      {faqs.map((f, k) => {
        const isOpen = open === k;
        const id = `${base}-${k}`;
        return (
          <Reveal key={f.q} delay={Math.min(k * 0.05, 0.2)}>
            <div
              className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                isOpen ? "border-navy/25 bg-paper" : "border-ink/10 bg-paper/70 hover:border-navy/20"
              }`}
            >
              <h3>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : k)}
                  aria-expanded={isOpen}
                  aria-controls={id}
                  className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left"
                >
                  <span className="display text-[1.02rem] leading-snug font-black text-navy">{f.q}</span>
                  <span
                    aria-hidden="true"
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm transition duration-300 ${
                      isOpen ? "rotate-45 bg-terra text-cream" : "bg-navy/8 text-navy"
                    }`}
                  >
                    +
                  </span>
                </button>
              </h3>
              <div
                id={id}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="min-h-0 overflow-hidden">
                  <p className="border-t border-dashed border-ink/12 px-6 pt-4 pb-6 text-[0.88rem] leading-relaxed text-ink/65">{f.a}</p>
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
