"use client";

import { useCallback, useEffect, useState, useTransition } from "react";
import { ArrowUp, Clock, Globe, Loader2, MapPin, MessageCircle, Phone, Plus, Star, Trash2 } from "lucide-react";
import { DAYS, PHONE_LABELS, hoursText, toTel, whatsappLink, type DayKey, type Shop } from "@/lib/shop";
import { saveShopAction } from "../../actions";
import { Card, Field, Notice, SectionTitle, Toast, btn, inputCls } from "../../_ui/ui";

export function ShopForm({ initial }: { initial: Shop }) {
  const [shop, setShop] = useState<Shop>(initial);
  const [saved, setSaved] = useState<Shop>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toast, setToast] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const dirty = JSON.stringify(shop) !== JSON.stringify(saved);
  const clearToast = useCallback(() => setToast(null), []);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const update = (fn: (s: Shop) => void) =>
    setShop((s) => {
      const next = structuredClone(s);
      fn(next);
      return next;
    });

  const save = () =>
    startTransition(async () => {
      const res = await saveShopAction(shop);
      if (res.ok) {
        const cleaned = { ...shop, phones: shop.phones.filter((p) => p.number.trim()) };
        setShop(cleaned);
        setSaved(cleaned);
        setErrors({});
        setToast("Saved. The website now shows the new details.");
      } else {
        setErrors(res.errors ?? {});
        requestAnimationFrame(() => document.querySelector("[aria-invalid=true]")?.scrollIntoView({ behavior: "smooth", block: "center" }));
      }
    });

  const err = (k: string) => errors[k];
  const inv = (k: string) => (errors[k] ? true : undefined);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save();
      }}
      className="grid gap-5 pb-24"
    >
      {Object.keys(errors).length > 0 && <Notice kind="error">Some details need a small fix. They are marked in red below.</Notice>}

      {/* Phones */}
      <Card>
        <Heading Icon={Phone} title="Phone numbers" text="The first number is used on every “Call” button. The others are listed on the Contact page." />
        <ul className="grid gap-3">
          {shop.phones.map((p, i) => (
            <li key={i} className="rounded-2xl border border-ink/10 bg-cream/40 p-3">
              <div className="mb-2 flex items-center justify-between gap-2">
                {i === 0 ? (
                  <span className="rounded-full bg-navy px-3 py-1 text-[0.78rem] font-bold text-cream">Main number</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => update((s) => s.phones.unshift(...s.phones.splice(i, 1)))}
                    className="flex min-h-10 items-center gap-1.5 rounded-xl px-2 text-[0.85rem] font-bold text-navy hover:bg-navy/5"
                  >
                    <ArrowUp className="h-4 w-4" aria-hidden="true" /> Make main
                  </button>
                )}
                {shop.phones.length > 1 && (
                  <button
                    type="button"
                    onClick={() => update((s) => s.phones.splice(i, 1))}
                    aria-label={`Remove ${p.number || "this number"}`}
                    className="grid h-10 w-10 place-items-center rounded-xl text-ink/40 hover:bg-[#fbeae5] hover:text-[#b3402a]"
                  >
                    <Trash2 className="h-5 w-5" aria-hidden="true" />
                  </button>
                )}
              </div>
              <div className="grid grid-cols-[7.5rem_1fr] gap-2 sm:grid-cols-[9rem_1fr]">
                <select
                  value={p.label}
                  onChange={(e) => update((s) => void (s.phones[i].label = e.target.value))}
                  aria-label="Type of number"
                  className={`${inputCls} cursor-pointer px-3`}
                >
                  {PHONE_LABELS.map((l) => (
                    <option key={l}>{l}</option>
                  ))}
                </select>
                <input
                  value={p.number}
                  onChange={(e) => update((s) => void (s.phones[i].number = e.target.value))}
                  type="tel"
                  inputMode="tel"
                  aria-label="Phone number"
                  aria-invalid={inv(`phone-${i}`)}
                  placeholder="+91 98765 43210"
                  className={inputCls}
                />
              </div>
              {err(`phone-${i}`) && <p className="mt-1.5 text-[0.88rem] font-semibold text-[#b3402a]">{err(`phone-${i}`)}</p>}
            </li>
          ))}
        </ul>
        {shop.phones.length < 6 && (
          <button type="button" onClick={() => update((s) => void s.phones.push({ label: "Mobile", number: "" }))} className={`${btn.secondary} mt-3 w-full sm:w-fit`}>
            <Plus className="h-5 w-5" aria-hidden="true" /> Add another number
          </button>
        )}
      </Card>

      {/* WhatsApp & email */}
      <Card>
        <Heading Icon={MessageCircle} title="WhatsApp & email" text="Every “Get a quote” and “WhatsApp” button on the website opens a chat with this number." />
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="WhatsApp number" error={err("whatsapp")}>
            <input
              value={shop.whatsapp}
              onChange={(e) => update((s) => void (s.whatsapp = e.target.value))}
              type="tel"
              inputMode="tel"
              aria-invalid={inv("whatsapp")}
              className={inputCls}
            />
          </Field>
          <Field label="Email" error={err("email")}>
            <input
              value={shop.email}
              onChange={(e) => update((s) => void (s.email = e.target.value))}
              type="email"
              inputMode="email"
              aria-invalid={inv("email")}
              className={inputCls}
            />
          </Field>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {shop.phones[0] && toTel(shop.phones[0].number) !== toTel(shop.whatsapp) && (
            <button type="button" onClick={() => update((s) => void (s.whatsapp = s.phones[0].number))} className={`${btn.quiet} text-navy`}>
              Use the main number for WhatsApp
            </button>
          )}
          <a href={whatsappLink(shop.whatsapp, "Testing the website WhatsApp button.")} target="_blank" rel="noopener noreferrer" className={`${btn.quiet} text-navy`}>
            Test this WhatsApp number ↗
          </a>
        </div>
      </Card>

      {/* Address */}
      <Card>
        <Heading Icon={MapPin} title="Shop address" text="Write it exactly as on your Google Maps listing. Matching addresses help you show up in local searches." />
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Door number & street" error={err("line1")}>
            <input value={shop.address.line1} onChange={(e) => update((s) => void (s.address.line1 = e.target.value))} aria-invalid={inv("line1")} className={inputCls} />
          </Field>
          <Field label="Road & landmark" optional>
            <input value={shop.address.line2} onChange={(e) => update((s) => void (s.address.line2 = e.target.value))} className={inputCls} />
          </Field>
          <Field label="Area" optional>
            <input value={shop.address.area} onChange={(e) => update((s) => void (s.address.area = e.target.value))} className={inputCls} />
          </Field>
          <div className="grid grid-cols-[1fr_8rem] gap-3">
            <Field label="City" error={err("city")}>
              <input value={shop.address.city} onChange={(e) => update((s) => void (s.address.city = e.target.value))} aria-invalid={inv("city")} className={inputCls} />
            </Field>
            <Field label="PIN code" error={err("postalCode")}>
              <input
                value={shop.address.postalCode}
                onChange={(e) => update((s) => void (s.address.postalCode = e.target.value.replace(/\D/g, "").slice(0, 6)))}
                inputMode="numeric"
                aria-invalid={inv("postalCode")}
                className={inputCls}
              />
            </Field>
          </div>
        </div>
      </Card>

      {/* Hours */}
      <Card>
        <Heading Icon={Clock} title="Opening hours" text="Tap the days you're open, then choose the times." />
        <div className="flex flex-wrap gap-2" role="group" aria-label="Open days">
          {DAYS.map((d) => {
            const on = shop.hours.days.includes(d.key);
            return (
              <button
                key={d.key}
                type="button"
                aria-pressed={on}
                onClick={() =>
                  update((s) => {
                    s.hours.days = on ? s.hours.days.filter((k) => k !== d.key) : DAYS.map((x) => x.key).filter((k) => k === d.key || s.hours.days.includes(k)) as DayKey[];
                  })
                }
                className={`min-h-12 min-w-[3.6rem] rounded-2xl border-2 px-3 text-[0.95rem] font-bold transition ${on ? "border-navy bg-navy text-cream" : "border-ink/12 bg-white text-ink/45 line-through decoration-2"}`}
              >
                {d.short}
              </button>
            );
          })}
        </div>
        {err("days") && <p className="mt-2 text-[0.88rem] font-semibold text-[#b3402a]">{err("days")}</p>}
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={() => update((s) => void (s.hours.days = DAYS.map((d) => d.key)))} className={`${btn.quiet} text-navy`}>
            Every day
          </button>
          <button type="button" onClick={() => update((s) => void (s.hours.days = DAYS.filter((d) => d.key !== "sun").map((d) => d.key)))} className={`${btn.quiet} text-navy`}>
            Monday to Saturday
          </button>
        </div>
        <div className="mt-4 grid max-w-md grid-cols-2 gap-3">
          <Field label="Opens at">
            <input type="time" value={shop.hours.opens} onChange={(e) => update((s) => void (s.hours.opens = e.target.value))} aria-invalid={inv("hours")} className={inputCls} />
          </Field>
          <Field label="Closes at">
            <input type="time" value={shop.hours.closes} onChange={(e) => update((s) => void (s.hours.closes = e.target.value))} aria-invalid={inv("hours")} className={inputCls} />
          </Field>
        </div>
        {err("hours") && <p className="mt-2 text-[0.88rem] font-semibold text-[#b3402a]">{err("hours")}</p>}
        {shop.hours.days.length > 0 && !err("hours") && (
          <p className="mt-4 rounded-2xl bg-cream/70 px-4 py-3 text-[0.92rem] text-ink/70">
            The website will say: <b className="text-navy">{hoursText(shop.hours)}</b>
          </p>
        )}
      </Card>

      {/* Rating */}
      <Card>
        <Heading Icon={Star} title="Google rating" text="Shown on the home and About pages. Copy the numbers from your Google listing when they change." />
        <div className="grid max-w-md grid-cols-2 gap-3">
          <Field label="Stars (1 to 5)" error={err("ratingValue")}>
            <input
              type="number"
              step="0.1"
              min="1"
              max="5"
              inputMode="decimal"
              value={Number.isNaN(shop.rating.value) ? "" : shop.rating.value}
              onChange={(e) => update((s) => void (s.rating.value = e.target.valueAsNumber))}
              aria-invalid={inv("ratingValue")}
              className={inputCls}
            />
          </Field>
          <Field label="Number of reviews" error={err("ratingCount")}>
            <input
              type="number"
              min="0"
              inputMode="numeric"
              value={Number.isNaN(shop.rating.count) ? "" : shop.rating.count}
              onChange={(e) => update((s) => void (s.rating.count = e.target.valueAsNumber))}
              aria-invalid={inv("ratingCount")}
              className={inputCls}
            />
          </Field>
        </div>
      </Card>

      {/* Social */}
      <Card>
        <Heading Icon={Globe} title="Social media" text="Paste the link to each page. Leave empty if you don't have one yet." />
        <div className="grid gap-4 md:grid-cols-3">
          {(
            [
              ["instagram", "Instagram", "https://instagram.com/…"],
              ["youtube", "YouTube", "https://youtube.com/@…"],
              ["facebook", "Facebook", "https://facebook.com/…"],
            ] as const
          ).map(([k, label, ph]) => (
            <Field key={k} label={label} optional error={err(k)}>
              <input
                value={shop.social[k]}
                onChange={(e) => update((s) => void (s.social[k] = e.target.value))}
                type="url"
                inputMode="url"
                placeholder={ph}
                aria-invalid={inv(k)}
                className={inputCls}
              />
            </Field>
          ))}
        </div>
      </Card>

      {/* Save bar: sits above the phone tab bar */}
      <div
        inert={!(dirty || pending)}
        className={`fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-40 px-3 transition duration-300 lg:bottom-6 ${dirty || pending ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
      >
        <div className="mx-auto flex max-w-2xl items-center gap-3 rounded-2xl border border-ink/10 bg-white p-2.5 pl-4 shadow-[0_18px_50px_-16px_rgba(4,18,58,0.45)]">
          <p className="min-w-0 flex-1 text-[0.9rem] leading-snug font-bold text-ink/70">
            Not saved <span className="hidden sm:inline">yet</span>
          </p>
          <button type="button" onClick={() => (setShop(saved), setErrors({}))} disabled={pending} className={`${btn.quiet} text-ink/60 hover:text-ink`}>
            Undo
          </button>
          <button type="submit" disabled={pending} className={btn.primary}>
            {pending ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> : null}
            {pending ? "Saving…" : "Save changes"}
          </button>
        </div>
      </div>
      <Toast message={toast} onDone={clearToast} />
    </form>
  );
}

function Heading({ Icon, title, text }: { Icon: typeof Phone; title: string; text: string }) {
  return (
    <div className="flex gap-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-navy/[0.07] text-navy">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <SectionTitle title={title} text={text} />
    </div>
  );
}
