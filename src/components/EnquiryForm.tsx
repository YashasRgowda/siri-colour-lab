"use client";

import { useState } from "react";
import { services } from "@/data/services";
import { whatsappLink } from "@/lib/shop";

/** Enquiry form that composes a WhatsApp message (no backend needed). */
export function EnquiryForm({ whatsapp, defaultService = "" }: { whatsapp: string; defaultService?: string }) {
  const [f, setF] = useState({ name: "", phone: "", service: defaultService, date: "", message: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF((v) => ({ ...v, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = [
      "Hi Siri Colour Lab, I'd like a quote.",
      "",
      `Name: ${f.name}`,
      f.phone && `Phone: ${f.phone}`,
      f.service && `Service: ${f.service}`,
      f.date && `Date / deadline: ${f.date}`,
      f.message && `Details: ${f.message}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappLink(whatsapp, text), "_blank", "noopener,noreferrer");
  };

  const field = "w-full rounded-xl border border-ink/15 bg-cream/60 px-4 py-3.5 text-base text-ink sm:text-sm outline-none transition placeholder:text-ink/40 focus:border-navy focus:bg-paper";
  const label = "eyebrow text-ink/50";

  return (
    <form onSubmit={submit} className="grid gap-5">
      <label className="grid gap-1.5">
        <span className={label}>Your name</span>
        <input required autoComplete="name" value={f.name} onChange={set("name")} className={field} placeholder="Full name" />
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-1.5">
          <span className={label}>Phone / WhatsApp</span>
          <input type="tel" inputMode="tel" autoComplete="tel" value={f.phone} onChange={set("phone")} className={field} placeholder="+91 ..." />
        </label>
        <label className="grid gap-1.5">
          <span className={label}>Service</span>
          <select value={f.service} onChange={set("service")} className={`${field} cursor-pointer`}>
            <option value="">Choose a service</option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Trade printing for my studio">Trade printing for my studio</option>
          </select>
        </label>
      </div>
      <label className="grid gap-1.5">
        <span className={label}>
          Date or deadline <span className="ml-1 font-semibold tracking-normal normal-case text-ink/35">(optional)</span>
        </span>
        <input value={f.date} onChange={set("date")} className={field} placeholder="e.g. wedding on 14 Feb, or prints by Friday" />
      </label>
      <label className="grid gap-1.5">
        <span className={label}>Tell us what you need</span>
        <textarea
          rows={4}
          value={f.message}
          onChange={set("message")}
          className={`${field} resize-none`}
          placeholder="e.g. 12×36 album, 40 pages · 50 prints in 4×6 · family shoot for 6 people"
        />
      </label>
      <button type="submit" className="btn-terra rounded-xl px-6 py-4 text-[0.8rem] font-extrabold tracking-widest uppercase">
        Send on WhatsApp →
      </button>
      <p className="text-center text-[0.68rem] text-ink/40">Opens WhatsApp with your details filled in. No spam, ever.</p>
    </form>
  );
}
