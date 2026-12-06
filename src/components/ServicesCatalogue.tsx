"use client";

import { useMemo, useState } from "react";
import type { Service, ServiceGroup } from "@/data/services";
import { Search } from "lucide-react";
import { ServiceCard } from "./ServiceCard";

const GROUPS: ("All" | ServiceGroup)[] = ["All", "Photography", "Printing", "Design"];

/** Filter pills + search box + card grid. Every card is in the HTML for search engines. */
export function ServicesCatalogue({ services }: { services: Service[] }) {
  const [group, setGroup] = useState<(typeof GROUPS)[number]>("All");
  const [q, setQ] = useState("");

  const shown = useMemo(() => {
    const term = q.trim().toLowerCase();
    return services.filter(
      (s) =>
        (group === "All" || s.group === group) &&
        (!term || [s.title, s.line, s.tag, s.chip, ...s.keywords].join(" ").toLowerCase().includes(term)),
    );
  }, [services, group, q]);

  const count = (g: (typeof GROUPS)[number]) => (g === "All" ? services.length : services.filter((s) => s.group === g).length);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {GROUPS.map((g) => {
            const active = g === group;
            return (
              <button
                key={g}
                type="button"
                onClick={() => setGroup(g)}
                aria-pressed={active}
                className={`shrink-0 rounded-full px-5 py-2.5 text-[0.72rem] font-extrabold tracking-widest uppercase transition ${
                  active ? "bg-navy text-cream" : "border border-ink/15 text-ink/55 hover:border-navy hover:text-navy"
                }`}
              >
                {g} <span className={active ? "text-mustard" : "text-ink/35"}>{count(g)}</span>
              </button>
            );
          })}
        </div>
        <label className="relative w-full sm:w-auto">
          <span className="sr-only">Search services</span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search albums, canvas, frames…"
            className="w-full rounded-full border border-ink/20 bg-paper py-2.5 pr-4 pl-10 text-base outline-none sm:text-sm transition focus:border-navy sm:w-72"
          />
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ink/40" strokeWidth={2.2} aria-hidden="true" />
        </label>
      </div>

      {shown.length > 0 ? (
        <ul className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((s, k) => (
            <li key={s.slug} className="lp-pop">
              <ServiceCard service={s} eager={k < 3} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-10 rounded-2xl border border-dashed border-ink/20 px-6 py-10 text-center text-sm text-ink/55">
          Nothing matches “{q}”. Try another word, or WhatsApp us and ask.
        </p>
      )}
    </div>
  );
}
