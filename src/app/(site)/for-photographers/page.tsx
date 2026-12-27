import Image from "next/image";
import type { Metadata } from "next";
import { Package, PenTool, Send, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { LabVideo } from "@/components/LabVideo";
import { Reveal } from "@/components/Reveal";
import { site } from "@/data/site";
import { whatsappLink } from "@/lib/shop";
import { getShop } from "@/server/shop";
import { pageMetadata } from "@/lib/metadata";
import { faqSchema } from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  title: "Album Printing Lab for Photographers, Bangalore",
  description:
    "Trade album and photo printing lab for photographers and studios in Bangalore. NT, Karizma and layflat albums, leather and 3D pads, bulk prints and large format.",
  path: "/for-photographers",
  keywords: ["album printing lab Bangalore", "NT album printing Bangalore", "Karizma album printing", "photo lab for photographers Bangalore"],
});

const tradeMsg = "Hi Siri Colour Lab, I'm a photographer and would like your trade rate card for albums and prints.";

const faqs = [
  { q: "How do I send album files?", a: "Print-ready JPEG sheets on WhatsApp, email, Google Drive or a pen drive, with the size, pad and quantity." },
  { q: "Can your team design the album?", a: "Yes. Our designers lay out the album from your selection, and you approve it before anything is printed." },
  { q: "Do you offer trade rates?", a: "Yes, for regular studios. WhatsApp us for the current rate card." },
  { q: "Can you match colour across repeat orders?", a: "Everything is printed on the same calibrated Noritsu lab, which keeps reprints consistent. Send a reference print if you have one." },
];

/** What studios order from us, each with a real photo from our lab. */
const offers = [
  { t: "NT & Karizma", spec: "12×18 to 12×36", d: "Glossy or silky matte sheets.", img: "/images/lab/album-wedding-spread.webp", alt: "Printed NT wedding album spread" },
  { t: "Layflat books", spec: "A5 to A3", d: "Seamless panoramas across the spread.", img: "/images/lab/album-love.webp", alt: "Layflat wedding album open on the counter" },
  { t: "Bulk prints", spec: "4×6 to 12×36", d: "Colour-consistent, from our own lab.", img: "/images/lab/press-output.webp", alt: "Prints coming off the press at Siri Colour Lab" },
  { t: "Large format", spec: "Up to 42×100″", d: "Standees, canvas and posters.", img: "/images/lab/plotter-print.webp", alt: "Large print rolling off the large-format printer" },
];

const finishes = [
  { k: "Pads", v: ["Matte", "Leather", "Sparkle", "3D", "Lenticular", "Hologram"] },
  { k: "Sheets", v: ["Transparent", "Velvet", "Metallic", "Emboss"] },
  { k: "Finish", v: ["Glossy", "Silky matte"] },
  { k: "Extras", v: ["Matching carry bag", "Custom cover design"] },
];

const steps = [
  { Icon: Send, t: "Send the files", d: "Print-ready sheets or raw selections on WhatsApp, Drive, email or pen drive." },
  { Icon: PenTool, t: "We check or design", d: "We check sizes and bleed, or design the album and send it for your approval." },
  { Icon: ShieldCheck, t: "Print & bind", d: "Printed, laminated and bound in-house, checked at every step." },
  { Icon: Package, t: "Collect", d: "Packed and ready for your client at our Gandhi Bazaar lab." },
];

export default async function ForPhotographers() {
  const shop = await getShop();
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />

      {/* Hero: the pitch on the left, real footage of a finished album on the right */}
      <section className="relative overflow-hidden bg-navy-deep">
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative backdrop, same file as the homepage hero */}
        <img src="/images/hero-backdrop.webp" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-navy-deep/40" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pt-28 pb-16 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:px-8 lg:pt-36 lg:pb-24">
          <div className="hero-fade">
            <Breadcrumbs tone="light" items={[{ name: "For Studios", path: "/for-photographers" }]} />
            <p className="eyebrow mt-6 text-mustard">For photographers &amp; studios</p>
            <h1 className="display mt-3 text-5xl leading-[0.92] font-black tracking-tight text-cream uppercase sm:text-6xl">
              Your album
              <br />
              <span className="text-mustard">&amp; print lab.</span>
            </h1>
            <p className="mt-5 max-w-md text-[0.98rem] leading-relaxed text-cream/70">Bangalore studios send us their albums and prints. Same colour, every order.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappLink(shop.whatsapp, tradeMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-terra rounded-full px-7 py-3.5 text-center text-[0.72rem] font-extrabold tracking-widest uppercase"
              >
                Get the rate card
              </a>
              <a
                href={`tel:${shop.primaryPhone.tel}`}
                className="rounded-full border-2 border-cream/25 px-7 py-3.5 text-center text-[0.72rem] font-extrabold tracking-widest text-cream uppercase transition hover:border-cream hover:bg-cream hover:text-navy"
              >
                Call the lab
              </a>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-cream/15 pt-6">
              {[
                [`${site.founded}`, "Since"],
                ["A5–A3", "Layflat"],
                ["42×100″", "Largest print"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="display text-2xl font-black text-cream sm:text-3xl">{n}</dd>
                  <dd className="mt-1 text-[0.65rem] font-bold tracking-widest text-cream/50 uppercase">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hero-fade relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-[0_40px_80px_-30px_rgba(0,0,0,0.75)] ring-1 ring-white/10">
              <LabVideo
                src="/video/services/album.mp4"
                poster="/video/services/album.webp"
                label="A finished layflat album being flipped through at Siri Colour Lab"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/50 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-cream px-5 py-3.5 shadow-[0_20px_40px_-18px_rgba(0,0,0,0.6)] lg:-left-8">
              <span className="h-2 w-2 animate-pulse rounded-full bg-terra" aria-hidden="true" />
              <span>
                <span className="block text-[0.65rem] font-bold tracking-widest text-ink/45 uppercase">Filmed in our lab</span>
                <span className="display block text-lg leading-tight font-black text-navy">Printed, bound, checked</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="map-texture">
        {/* 1 · What we print */}
        <section className="mx-auto max-w-7xl px-5 pt-20 pb-20 lg:px-8 lg:pt-24 lg:pb-24" aria-labelledby="trade-title">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="eyebrow text-terra">Trade services</p>
                <h2 id="trade-title" className="display mt-3 text-3xl font-black tracking-tight text-navy uppercase sm:text-4xl">
                  What we print for you
                </h2>
              </div>
              <p className="max-w-xs text-[0.85rem] leading-relaxed text-ink/55">Everything below is printed and bound in our own lab.</p>
            </div>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {offers.map((o, k) => (
              <Reveal key={o.t} delay={k * 0.08} className="h-full">
                <article className="lift group flex h-full flex-col overflow-hidden rounded-2xl bg-paper shadow-[0_2px_8px_rgba(35,32,22,0.08)]">
                  <div className="shine relative aspect-[4/3] overflow-hidden">
                    <Image src={o.img} alt={o.alt} fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute top-2 left-2 rounded-full bg-cream/95 px-2.5 py-1 text-[0.62rem] font-extrabold tracking-wider text-navy uppercase sm:top-3 sm:left-3 sm:px-3 sm:py-1.5 sm:text-[0.65rem] sm:tracking-widest">{o.spec}</span>
                  </div>
                  <div className="px-3.5 pt-3 pb-4 sm:px-5 sm:pt-4 sm:pb-5">
                    <h3 className="display text-base leading-tight font-black text-navy sm:text-xl">{o.t}</h3>
                    <p className="mt-1 text-[0.78rem] leading-relaxed text-ink/60 sm:text-[0.84rem]">{o.d}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 2 · Finishes, on a navy band */}
        <section className="bg-navy text-cream" aria-labelledby="finish-title">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8 lg:py-24">
            <Reveal>
              <p className="eyebrow text-mustard">Finishes</p>
              <h2 id="finish-title" className="display mt-3 text-3xl font-black tracking-tight uppercase sm:text-4xl">
                Pads &amp; sheets
              </h2>
              <p className="mt-4 max-w-sm text-[0.92rem] leading-relaxed text-cream/65">Pick the pad, sheet and finish. We&apos;ll match it on every reprint.</p>
              <a
                href={whatsappLink(shop.whatsapp, tradeMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex rounded-full bg-cream px-6 py-3 text-[0.72rem] font-extrabold tracking-widest text-navy uppercase transition hover:-translate-y-0.5 hover:bg-white"
              >
                Ask for the rate card →
              </a>
              <p className="hand mt-5 text-xl text-mustard/80">rates follow paper costs, so ask for the latest ✦</p>
            </Reveal>
            <Reveal delay={0.1}>
              <dl className="grid gap-4 sm:grid-cols-2">
                {finishes.map((f) => (
                  <div key={f.k} className="rounded-2xl border border-cream/10 bg-white/[0.04] p-6">
                    <dt className="text-[0.66rem] font-extrabold tracking-widest text-mustard uppercase">{f.k}</dt>
                    <dd className="mt-4 flex flex-wrap gap-2">
                      {f.v.map((v) => (
                        <span key={v} className="rounded-full border border-cream/20 px-3 py-1.5 text-[0.78rem] font-semibold text-cream/85">
                          {v}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        {/* 3 · How a trade order works */}
        <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24" aria-labelledby="how-title">
          <Reveal>
            <p className="eyebrow text-terra">Working with us</p>
            <h2 id="how-title" className="display mt-3 text-3xl font-black tracking-tight text-navy uppercase sm:text-4xl">
              How a trade order works
            </h2>
          </Reveal>
          <ol className="relative mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            <span className="pointer-events-none absolute top-7 right-[12%] left-[12%] hidden border-t-2 border-dashed border-terra/30 lg:block" aria-hidden="true" />
            {steps.map(({ Icon, t, d }, k) => (
              <Reveal as="li" key={t} delay={k * 0.08} className="relative flex flex-col">
                <span className="stamp relative z-10 hidden h-14 w-14 place-items-center bg-cream text-terra sm:mx-auto sm:grid lg:mx-0">
                  <span className="display text-lg font-black">{k + 1}</span>
                </span>
                <div className="flex-1 rounded-2xl border border-ink/10 bg-paper p-6 shadow-[0_14px_30px_-20px_rgba(35,32,22,0.35)] sm:mt-5">
                  <div className="flex items-start justify-between">
                    <Icon className="h-7 w-7 text-navy/70" strokeWidth={1.6} aria-hidden="true" />
                    <span className="stamp grid h-10 w-10 place-items-center text-terra sm:hidden" aria-hidden="true">
                      <span className="display text-sm font-black">{k + 1}</span>
                    </span>
                  </div>
                  <h3 className="display mt-3 text-lg leading-tight font-black text-navy">{t}</h3>
                  <p className="mt-1.5 text-[0.84rem] leading-relaxed text-ink/60">{d}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* 4 · FAQ */}
        <section className="border-t border-ink/10" aria-labelledby="faq-title">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-8 lg:py-24">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <p className="eyebrow text-terra">Before you ask</p>
                <h2 id="faq-title" className="display mt-3 text-3xl leading-tight font-black tracking-tight text-navy uppercase sm:text-4xl">
                  Trade questions
                </h2>
                <p className="mt-4 max-w-sm text-[0.92rem] leading-relaxed text-ink/60">Anything else, message us on WhatsApp.</p>
              </div>
            </Reveal>
            <FaqList faqs={faqs} />
          </div>
        </section>
      </div>

      <CtaBand
        note="for photographers & studios"
        title={
          <>
            Let&apos;s print your
            <br /> next season
          </>
        }
        text="Send us a sample order and see the colour for yourself. We'll share the current trade rate card on WhatsApp."
        message={tradeMsg}
      />
    </>
  );
}
