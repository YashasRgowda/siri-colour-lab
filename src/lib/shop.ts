/**
 * Shop details the owners edit in the admin panel (phones, WhatsApp, hours, address…).
 * The values below are only the starting point: once saved in the admin panel, the
 * database copy wins. Safe to import from both server and client code.
 */

export const DAYS = [
  { key: "mon", short: "Mon", full: "Monday" },
  { key: "tue", short: "Tue", full: "Tuesday" },
  { key: "wed", short: "Wed", full: "Wednesday" },
  { key: "thu", short: "Thu", full: "Thursday" },
  { key: "fri", short: "Fri", full: "Friday" },
  { key: "sat", short: "Sat", full: "Saturday" },
  { key: "sun", short: "Sun", full: "Sunday" },
] as const;

export type DayKey = (typeof DAYS)[number]["key"];

/** Exactly what the owners type in the admin panel. */
export type Shop = {
  phones: { label: string; number: string }[];
  whatsapp: string;
  email: string;
  address: { line1: string; line2: string; area: string; city: string; postalCode: string };
  hours: { days: DayKey[]; opens: string; closes: string };
  rating: { value: number; count: number };
  social: { instagram: string; youtube: string; facebook: string };
};

export const PHONE_LABELS = ["Mobile", "Office", "Landline"] as const;

export const defaultShop: Shop = {
  phones: [
    { label: "Mobile", number: "+91 99161 41338" },
    { label: "Mobile", number: "+91 98804 27273" },
    { label: "Mobile", number: "+91 88844 00346" },
    { label: "Office", number: "080 2660 1338" },
  ],
  whatsapp: "+91 99161 41338",
  email: "sirilab2013@gmail.com",
  address: {
    line1: "#18/55, Ground Floor, E.A.T. Street",
    line2: "Bugle Rock Road, Opp. Cosmos Bank",
    area: "Gandhi Bazaar, Basavanagudi",
    city: "Bengaluru",
    postalCode: "560004",
  },
  hours: { days: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"], opens: "10:00", closes: "21:00" },
  rating: { value: 4.5, count: 95 },
  social: { instagram: "", youtube: "", facebook: "" },
};

/** "099161 41338", "+91 99161 41338" or "080 2660 1338" → "+919916141338" / "+918026601338". */
export function toTel(number: string) {
  const d = number.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) return `+${d}`;
  if (d.startsWith("0")) return `+91${d.replace(/^0+/, "")}`;
  if (d.length === 10) return `+91${d}`;
  return `+${d}`;
}

/** "21:00" → "9:00 PM" */
export function formatTime(t: string) {
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** ["mon"…"sun"] → "Mon – Sun"; ["mon","wed","thu","fri"] → "Mon, Wed – Fri" */
export function formatDays(days: DayKey[]) {
  const idx = DAYS.map((d, i) => (days.includes(d.key) ? i : -1)).filter((i) => i >= 0);
  const runs: number[][] = [];
  for (const i of idx) {
    const last = runs.at(-1);
    if (last && last.at(-1) === i - 1) last.push(i);
    else runs.push([i]);
  }
  return runs.map((r) => (r.length === 1 ? DAYS[r[0]].short : `${DAYS[r[0]].short} – ${DAYS[r.at(-1)!].short}`)).join(", ");
}

export function hoursText(h: Shop["hours"]) {
  return `${formatDays(h.days)} · ${formatTime(h.opens)} – ${formatTime(h.closes)}`;
}

/** WhatsApp chat link with a message filled in. `number` may be typed any way ("+91 99161 41338"). */
export function whatsappLink(number: string, message?: string) {
  const text = message ?? "Hi Siri Colour Lab, I'd like to know more about your services.";
  return `https://wa.me/${toTel(number).slice(1)}?text=${encodeURIComponent(text)}`;
}

/** The shop details in the shape the website uses (ready-made phone links, opening-hours text…). */
export function viewShop(s: Shop) {
  const phones = s.phones.map((p) => ({ label: p.label, display: p.number.trim(), tel: toTel(p.number) }));
  const address = { ...s.address, region: "Karnataka", country: "IN" };
  return {
    phones,
    primaryPhone: phones[0],
    whatsapp: s.whatsapp,
    email: s.email,
    address,
    fullAddress: [s.address.line1, s.address.line2, s.address.area, `${s.address.city}, ${address.region} ${s.address.postalCode}`]
      .filter((x) => x.trim())
      .join(", "),
    hours: {
      display: hoursText(s.hours),
      schema: [{ days: DAYS.filter((d) => s.hours.days.includes(d.key)).map((d) => d.full), opens: s.hours.opens, closes: s.hours.closes }],
    },
    rating: { ...s.rating, source: "Google" },
    social: s.social as Record<string, string>,
  };
}

export type ShopView = ReturnType<typeof viewShop>;

/** Checks what the owners typed. Returns a message per field that needs fixing (empty = all good). */
export function validateShop(s: Shop): Record<string, string> {
  const e: Record<string, string> = {};
  const digits = (v: string) => v.replace(/\D/g, "").length;
  if (s.phones.length === 0) e.phones = "Add at least one phone number.";
  s.phones.forEach((p, i) => {
    if (digits(p.number) < 10 || digits(p.number) > 13) e[`phone-${i}`] = "This number looks incomplete. Please check it.";
  });
  if (digits(s.whatsapp) < 10 || digits(s.whatsapp) > 13) e.whatsapp = "Please enter the full WhatsApp number.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email.trim())) e.email = "This email address doesn't look right.";
  if (!s.address.line1.trim()) e.line1 = "Please enter the shop address.";
  if (!s.address.city.trim()) e.city = "Please enter the city.";
  if (!/^\d{6}$/.test(s.address.postalCode.trim())) e.postalCode = "The PIN code should be 6 digits.";
  if (s.hours.days.length === 0) e.days = "Choose at least one day you are open.";
  if (!/^\d{2}:\d{2}$/.test(s.hours.opens) || !/^\d{2}:\d{2}$/.test(s.hours.closes)) e.hours = "Please choose the opening and closing time.";
  else if (s.hours.closes <= s.hours.opens) e.hours = "Closing time must be after opening time.";
  if (!(s.rating.value >= 1 && s.rating.value <= 5)) e.ratingValue = "The rating should be between 1 and 5.";
  if (!Number.isInteger(s.rating.count) || s.rating.count < 0) e.ratingCount = "Enter the number of reviews.";
  for (const [k, v] of Object.entries(s.social)) {
    if (v.trim() && !/^https:\/\/\S+$/.test(v.trim())) e[k] = "Paste the full link, starting with https://";
  }
  return e;
}

/** Fills any missing field with the default, so older saved copies keep working after updates. */
export function normaliseShop(raw: unknown): Shop {
  const r = (raw ?? {}) as Partial<Shop>;
  const d = defaultShop;
  return {
    phones: Array.isArray(r.phones) && r.phones.length ? r.phones.map((p) => ({ label: String(p.label ?? "Mobile"), number: String(p.number ?? "") })) : d.phones,
    whatsapp: String(r.whatsapp ?? d.whatsapp),
    email: String(r.email ?? d.email),
    address: { ...d.address, ...(r.address ?? {}) },
    hours: {
      days: Array.isArray(r.hours?.days) ? (r.hours.days.filter((k) => DAYS.some((x) => x.key === k)) as DayKey[]) : d.hours.days,
      opens: String(r.hours?.opens ?? d.hours.opens),
      closes: String(r.hours?.closes ?? d.hours.closes),
    },
    rating: { value: Number(r.rating?.value ?? d.rating.value), count: Number(r.rating?.count ?? d.rating.count) },
    social: { ...d.social, ...(r.social ?? {}) },
  };
}
