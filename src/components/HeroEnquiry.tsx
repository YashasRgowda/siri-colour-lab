"use client";

import { useState } from "react";
import { services } from "@/data/services";
import { whatsappLink } from "@/lib/shop";

/** Hero quote pill: pick a service → WhatsApp opens with it filled in. */
export function HeroEnquiry({ whatsapp }: { whatsapp: string }) {
  const [service, setService] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = service ? `Hi Siri Colour Lab, I'd like a quote for ${service}.` : "Hi Siri Colour Lab, I'd like a quote.";
    window.open(whatsappLink(whatsapp, msg), "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={submit}
      className="hero-rise flex w-full items-center gap-2 rounded-full bg-white p-2 pl-5 shadow-[0_30px_80px_-20px_rgba(4,18,58,0.6)] md:w-[25rem] md:pl-6"
      style={{ animationDelay: "0.4s" }}
    >
      <label className="relative min-w-0 flex-1">
        <span className="block text-[0.66rem] font-bold tracking-widest text-ink/45 uppercase">Looking for</span>
        <span className="relative flex items-center gap-1.5">
          <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-navy" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z" />
            <circle cx="12" cy="13" r="3.5" />
          </svg>
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            aria-label="Service"
            className={`w-full cursor-pointer appearance-none truncate bg-transparent pr-5 text-base font-bold md:text-sm outline-none ${service ? "text-ink" : "text-ink/40"}`}
          >
            <option value="">Any service</option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
          <svg
            viewBox="0 0 24 24"
            className="pointer-events-none absolute right-0 h-3.5 w-3.5 text-ink/60"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </label>
      <button type="submit" className="btn-navy shrink-0 rounded-full px-6 py-3.5 text-[0.72rem] font-extrabold tracking-widest uppercase">
        Get a quote
      </button>
    </form>
  );
}
