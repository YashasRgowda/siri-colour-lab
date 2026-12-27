import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import { Layers, Printer, Users } from "lucide-react";
import { ColourWheel } from "@/components/ColourWheel";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { HeroEnquiry } from "@/components/HeroEnquiry";
import { JsonLd } from "@/components/JsonLd";
import { MomentsMarquee, type Moment } from "@/components/MomentsMarquee";
import { ReelStrip } from "@/components/ReelStrip";
import { Reveal } from "@/components/Reveal";
import { ServiceCarousel } from "@/components/ServiceCarousel";
import { SnapRow } from "@/components/SnapRow";
import { SpreadStack } from "@/components/SpreadStack";
import { GlassIcon, Pill, PillLink } from "@/components/ui";
import { getService, services } from "@/data/services";
import { site } from "@/data/site";
import { whatsappLink } from "@/lib/shop";
import { getShop } from "@/server/shop";
import { pageMetadata } from "@/lib/metadata";
import { faqSchema } from "@/lib/schema";

/** Editorial serif for the hero wordmark only (loaded on this page alone). */
const playfair = Playfair_Display({ subsets: ["latin"], weight: "700", style: ["normal", "italic"], variable: "--font-playfair", display: "swap" });

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Siri Colour Lab | Photo Studio & Colour Lab in Basavanagudi, Bangalore",
    description:
      "Photo studio & professional colour lab in Gandhi Bazaar, Basavanagudi since 2013. Wedding & pre-wedding photography, album design & printing, photo prints, canvas prints & frames.",
    path: "/",
  }),
  title: { absolute: "Siri Colour Lab | Photo Studio & Colour Lab in Basavanagudi, Bangalore" },
};

const years = new Date().getFullYear() - site.founded;
const moments: Moment[] = [
  { tone: "terra", image: "/images/candid-heart-hands.webp", pos: "50% 45%", title: "Weddings", meta: "Engagement to reception", text: "Every ritual and every relative, captured by one team and bound into an album here.", href: "/services/wedding-photography", cta: "See weddings" },
  { tone: "plum", image: "/images/couple-night.webp", pos: "45% 50%", title: "Pre-wedding", meta: "Studio · Outdoor · Film", text: "Styled couple shoots and short cine films for your wedding-day screen.", href: "/services/pre-wedding-shoot", cta: "See shoots" },
  { tone: "mustard", image: "/images/baby-girl.webp", pos: "50% 35%", title: "Little ones", meta: "Maternity · Newborn · Kids", text: "Patient, gentle sessions that turn into albums your family will keep.", href: "/services/baby-maternity-photography", cta: "See sessions" },
  { tone: "sage", image: "/images/kids-siblings.webp", pos: "40% 50%", title: "Portraits", meta: "Walk-in studio", text: "Family photos, profile pictures and portfolios, printed while you wait.", href: "/services/portrait-family-photography", cta: "Book a portrait" },
  { tone: "navy", image: "/images/v-album-showcase.webp", pos: "50% 60%", title: "Albums", meta: "Layflat · NT · Karizma", text: "Designed by hand, then printed, laminated and bound in our own lab.", href: "/services/album-design-printing", cta: "See albums" },
  { tone: "terra", image: "/images/restoration.webp", pos: "0% 50%", title: "Old memories", meta: "Restore · Colour · Reprint", text: "Torn and faded family photos, carefully repaired and printed again.", href: "/services/photo-restoration", cta: "Restore a photo" },
  { tone: "plum", image: "/images/v-lab-large-format.webp", pos: "50% 60%", title: "Big prints", meta: "Canvas · Standees · Life-size", text: "Wall art and wedding standees printed up to 42 × 100 inches.", href: "/services/large-format-printing", cta: "See sizes" },
  { tone: "mustard", image: "/images/v-lab-wall-frames.webp", pos: "50% 40%", title: "Frames & gifts", meta: "Frames · Acrylics · Mugs", text: "Personalised gifts, designed by our team and printed in the lab.", href: "/services/frames-gifts", cta: "See gifts" },
];

const madeHere = [
  "Layflat albums",
  "NT albums",
  "Karizma albums",
  "Photo prints",
  "Canvas prints",
  "Life-size prints",
  "Photo frames",
  "Acrylic prints",
  "Collages",
  "Photo mugs",
  "T-shirts",
  "Restorations",
  "Welcome standees",
];

const mostBooked: { slug: string; badge: string }[] = [
  { slug: "wedding-photography", badge: "Most booked" },
  { slug: "pre-wedding-shoot", badge: "Popular" },
  { slug: "album-design-printing", badge: "Speciality" },
  { slug: "photo-printing", badge: "In-house lab" },
  { slug: "baby-maternity-photography", badge: "Gentle sessions" },
  { slug: "portrait-family-photography", badge: "Walk-in studio" },
];

const homeFaqs = (hours: string, address: string) => [
  { q: "Do I have to pay anything to enquire?", a: "No. Asking costs nothing. Tell us what you need and we'll reply with options and a quote before anything is booked." },
  { q: "Do you only shoot, or print as well?", a: "Both. We photograph, then design, print, bind and frame everything in our own lab, so one team looks after it from start to finish." },
  { q: "How much does a wedding package cost?", a: "Packages are built around your events, the number of days and your album choice. WhatsApp us your dates and we'll send a custom quote." },
  { q: "Can I print photos from my phone?", a: "Yes. WhatsApp or email your photos with the sizes and quantity you want, then collect the prints from the lab." },
  { q: "Do you print albums for other photographers?", a: "Yes, at trade rates. See our For Studios page or message us on WhatsApp for the current rate card." },
  { q: "Where is the studio?", a: `At ${address}. Open ${hours}.` },
];

const spreads = [
  { src: "/images/spread-moments.webp", alt: "Album spread with circular portrait frames", w: 2400, h: 800 },
  { src: "/images/spread-special.webp", alt: "Modern geometric wedding album spread", w: 2400, h: 800 },
  { src: "/images/spread-congratulations.webp", alt: "Baby shower album spread", w: 2400, h: 800 },
  { src: "/images/spread-family.webp", alt: "Family portraits album spread", w: 2400, h: 800 },
  { src: "/images/spread-mono.webp", alt: "Monochrome and colour album spread", w: 2400, h: 800 },
  { src: "/images/spread-portrait.webp", alt: "Portrait album spread with soft motifs", w: 2400, h: 800 },
];

const reels = [
  { slug: "storefront", title: "Our storefront" },
  { slug: "album-press", title: "Album sheets printing" },
  { slug: "noritsu", title: "Fresh off the Noritsu" },
  { slug: "large-format", title: "Large-format prints" },
  { slug: "counter", title: "At the counter" },
  { slug: "design-desk", title: "The design desk" },
  { slug: "album-flip", title: "A finished album" },
  { slug: "finished-albums", title: "Wedding spreads" },
];

export default async function Home() {
  const shop = await getShop();
  const faqs = homeFaqs(shop.hours.display, shop.fullAddress);
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />

      {/* ─────────── HERO: studio backdrop · giant wordmark · couple in front ─────────── */}
      <section className={`${playfair.variable} sticky top-0 h-svh min-h-[640px] w-full overflow-hidden bg-navy-deep`}>
        <picture>
          <source media="(max-width: 767px)" srcSet="/images/hero-backdrop-mobile.webp" />
          <img src="/images/hero-backdrop.webp" alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        </picture>
        {/* top shade sits under the wordmark so the letters stay bright */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/55 via-transparent to-transparent" />

        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[13%] flex justify-center px-3 md:top-[17%] md:portrait:top-[25%] lg:portrait:top-[32%]">
          <p className="hero-wordmark word-in text-center">
            <span className="md:hidden">
              Siri
              <br />
              <em>Colour</em>
              <br />
              Lab
            </span>
            <span className="hidden whitespace-nowrap md:inline">
              Siri <em>Colour</em> Lab
            </span>
          </p>
        </div>

        {/* bottom shade keeps the headline and quote bar readable */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-navy-deep/80" />

        {/* Studio still life: an open Siri layflat album with lab prints fanned behind it */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[20svh] flex justify-center md:bottom-[14svh]">
          <div className="hero-glow absolute bottom-[8%] left-1/2 h-[70%] w-[min(92vw,62rem)] -translate-x-1/2" aria-hidden="true" />
          <Image
            src="/images/hero-still.webp"
            alt="An open wedding album designed and printed at Siri Colour Lab, with photo prints fanned behind it"
            width={2067}
            height={1383}
            preload
            sizes="(min-width: 768px) 700px, 104vw"
            className="hero-fade relative w-[104vw] max-w-none md:w-[min(56vw,80svh)] lg:w-[min(48vw,86svh)] md:portrait:w-[82vw] lg:portrait:w-[min(76vw,62svh)]"
            style={{ animationDelay: "0.2s" }}
          />
        </div>
        <h1 className="sr-only">Siri Colour Lab: photo studio and colour lab in Basavanagudi, Bangalore</h1>

        {/* Headline on the left, quote bar on the right, below the album */}
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 pb-24 md:flex-row md:items-end md:justify-between md:pb-14 lg:px-8">
            <div className="hero-rise hidden md:block" style={{ animationDelay: "0.25s" }}>
              <h2 className="display max-w-[16rem] text-3xl leading-[1.1] font-extrabold text-white lg:max-w-[19rem] lg:text-4xl">
                Shot, Designed &amp; Printed.
              </h2>
              <p className="mt-3 text-sm font-semibold text-white/70">
                <span className="text-mustard">★</span> {shop.rating.value} on Google · since {site.founded}
              </p>
            </div>
            <HeroEnquiry whatsapp={shop.whatsapp} />
          </div>
        </div>
      </section>

      {/* Everything below slides up over the pinned hero */}
      <div className="defer-render relative z-10 rounded-t-[2.5rem] bg-cream shadow-[0_-24px_60px_-20px_rgba(4,18,58,0.5)]">
        {/* ─────────── SERVICES CAROUSEL ─────────── */}
        <section className="pt-20 pb-16 lg:pt-24 lg:pb-20" aria-labelledby="services-title">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-5">
                <div>
                  <Pill>Our Services</Pill>
                  <h2 id="services-title" className="display mt-4 max-w-xl text-3xl leading-[1.05] font-extrabold tracking-tight text-ink uppercase sm:text-4xl">
                    From the first click to
                    <br className="hidden sm:block" /> the frame on your wall
                  </h2>
                </div>
                <PillLink href="/services">See All Services</PillLink>
              </div>
            </Reveal>
          </div>
          <ServiceCarousel
            cards={services.map((s) => ({ slug: s.slug, title: s.title, line: s.line, image: s.card.src, imageAlt: s.card.alt, pos: s.card.pos, group: s.group, highlight: s.highlight }))}
          />
        </section>

        {/* ─────────── MOMENTS MARQUEE ─────────── */}
        <section className="map-texture relative overflow-hidden border-t border-ink/10 py-20 lg:py-24" aria-labelledby="moments-title">
          <svg className="pointer-events-none absolute top-10 left-0 h-40 w-full text-navy/10" viewBox="0 0 1200 160" fill="none" preserveAspectRatio="none" aria-hidden="true">
            <path d="M-10 120 C 200 30, 420 140, 640 60 S 1000 30, 1210 100" stroke="currentColor" strokeWidth="2" strokeDasharray="7 9" strokeLinecap="round" />
            <path d="M640 60 l18 -6 -12 14 z" fill="currentColor" />
          </svg>
          <svg className="pointer-events-none absolute -bottom-8 -left-8 h-44 w-44 text-terra/15" viewBox="0 0 100 100" fill="none" aria-hidden="true">
            <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="2" strokeDasharray="4 5" />
            <circle cx="50" cy="50" r="18" stroke="currentColor" strokeWidth="2" />
            <path d="M50 8 v14 M50 78 v14 M8 50 h14 M78 50 h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <svg className="pointer-events-none absolute right-6 bottom-10 h-24 w-40 text-navy/10" viewBox="0 0 160 80" fill="none" aria-hidden="true">
            <rect x="8" y="14" width="144" height="56" rx="6" stroke="currentColor" strokeWidth="3" />
            <path d="M8 26 h144 M8 58 h144" stroke="currentColor" strokeWidth="3" strokeDasharray="8 8" />
          </svg>

          <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <Pill>Made for every moment</Pill>
                  <h2 id="moments-title" className="display mt-4 text-3xl font-extrabold tracking-tight text-ink uppercase sm:text-4xl">
                    Stories we print every day!
                  </h2>
                </div>
                <p className="max-w-xs text-xs leading-relaxed text-ink/50 sm:text-right">
                  Real families, real moments — shot, designed and printed at our lab in Gandhi Bazaar.
                </p>
              </div>
            </Reveal>
          </div>
          <MomentsMarquee items={moments} />
        </section>

        {/* ─────────── MADE IN OUR LAB (ticker) ─────────── */}
        <section className="border-y border-ink/10 bg-paper/70 py-7" aria-label="Made in our lab">
          <p className="mb-5 text-center text-[0.65rem] font-extrabold tracking-[0.32em] text-ink/40 uppercase">Made in our lab</p>
          <div className="relative overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-paper to-transparent lg:w-28" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-paper to-transparent lg:w-28" />
            <div className="animate-marquee flex w-max items-center gap-10 px-5 sm:gap-16 sm:px-8">
              {[0, 1].flatMap((copy) =>
                madeHere.map((m) => (
                  <span
                    key={`${copy}-${m}`}
                    aria-hidden={copy === 1 || undefined}
                    className="flex shrink-0 items-center gap-2.5 text-ink/75 opacity-95 transition duration-300 hover:scale-105 hover:text-navy hover:opacity-100"
                  >
                    <ColourWheel size={18} />
                    <span className="display text-lg font-extrabold tracking-tight uppercase sm:text-xl">{m}</span>
                  </span>
                )),
              )}
            </div>
          </div>
        </section>

        {/* ─────────── MOST BOOKED ─────────── */}
        <section className="relative bg-cream-2/50 py-20 lg:py-28" aria-labelledby="booked-title">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-5">
                <div>
                  <p className="eyebrow text-terra">Most booked</p>
                  <h2 id="booked-title" className="display mt-3 max-w-xl text-4xl font-black tracking-tight text-navy uppercase sm:text-5xl">
                    Services everyone asks for
                  </h2>
                </div>
                <Link href="/services" className="btn-navy rounded-full px-6 py-3 text-[0.72rem] font-extrabold tracking-widest uppercase">
                  View all services →
                </Link>
              </div>
            </Reveal>
            <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-7 lg:grid-cols-3">
              {mostBooked.map(({ slug, badge }, k) => {
                const s = getService(slug);
                if (!s) return null;
                return (
                  <Reveal key={slug} delay={(k % 3) * 0.08}>
                    <article className="lift group relative flex h-full flex-col overflow-hidden rounded-2xl bg-paper shadow-[0_2px_8px_rgba(35,32,22,0.08)]">
                      <div className="shine relative aspect-[4/3] overflow-hidden">
                        <Image
                          src={s.card.src}
                          alt={s.card.alt}
                          fill
                          sizes="(min-width: 1280px) 400px, (min-width: 1024px) 32vw, 50vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          style={s.card.pos ? { objectPosition: s.card.pos } : undefined}
                        />
                        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-deep/60 to-transparent" />
                        <span className="absolute top-2 left-2 rounded-full bg-cream/95 px-2 py-1 text-[0.66rem] font-extrabold tracking-widest text-navy uppercase sm:top-3 sm:left-3 sm:px-3 sm:py-1.5 sm:text-[0.65rem]">
                          {s.chip}
                        </span>
                        <span className="absolute top-2 right-2 hidden rounded-full bg-terra px-2.5 py-1 text-[0.66rem] font-extrabold tracking-widest text-cream uppercase sm:inline-block sm:top-3 sm:right-3 sm:px-3 sm:py-1.5 sm:text-[0.65rem]">
                          {badge}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col px-3.5 pt-3 pb-4 sm:px-5 sm:pt-4 sm:pb-5">
                        <p className="eyebrow truncate text-terra">
                          <span className="hidden sm:inline">{s.group} · </span>
                          {s.tag}
                        </p>
                        <h3 className="display mt-1 line-clamp-2 text-[0.95rem] leading-tight font-black text-navy transition group-hover:text-terra sm:mt-1.5 sm:text-xl">
                          {s.title}
                        </h3>
                        <p className="mt-1.5 hidden line-clamp-1 text-[0.8rem] text-ink/55 sm:block">{s.line}</p>
                        <div className="mt-auto border-t border-dashed border-ink/15 pt-3 sm:pt-4">
                          <div className="mt-3 flex flex-col gap-2.5 sm:mt-0 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                              <p className="text-[0.66rem] font-bold tracking-widest text-ink/40 uppercase sm:text-[0.66rem]">You get</p>
                              <p className="display text-[0.85rem] font-black text-ink sm:text-base">{s.deliver}</p>
                            </div>
                            <a
                              href={whatsappLink(shop.whatsapp, `Hi Siri Colour Lab, I'm interested in ${s.title}. Could you share details?`)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-terra w-full shrink-0 rounded-full px-3 py-2 text-center text-[0.65rem] font-extrabold tracking-widest uppercase sm:w-auto sm:px-4 sm:py-2.5 sm:text-[0.68rem]"
                            >
                              Enquire now
                            </a>
                          </div>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ─────────── FAQ ─────────── */}
        <section className="bg-cream-2/50 pt-6 pb-20 lg:pt-10 lg:pb-28" aria-labelledby="faq-title">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
              <Reveal>
                <div className="lg:sticky lg:top-28">
                  <p className="eyebrow text-terra">Before you ask</p>
                  <h2 id="faq-title" className="display mt-4 text-3xl leading-tight font-black tracking-tight text-navy uppercase sm:text-4xl">
                    The questions
                    <br /> everyone asks us
                  </h2>
                  <p className="mt-4 max-w-sm text-[0.92rem] leading-relaxed text-ink/60">
                    Straight answers, no fine print. If yours isn&apos;t here, a real person at the lab replies on WhatsApp.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <a
                      href={whatsappLink(shop.whatsapp)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-navy rounded-full px-6 py-3 text-[0.7rem] font-extrabold tracking-widest uppercase"
                    >
                      Ask us anything
                    </a>
                    <a
                      href={`tel:${shop.primaryPhone.tel}`}
                      className="rounded-full border-2 border-navy/20 px-6 py-3 text-[0.7rem] font-extrabold tracking-widest text-navy uppercase transition hover:border-navy hover:bg-navy hover:text-cream"
                    >
                      Call us
                    </a>
                  </div>
                </div>
              </Reveal>
              <FaqList faqs={faqs} />
            </div>
          </div>
        </section>

        {/* ─────────── WHY US ─────────── */}
        <section className="map-texture mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28" aria-labelledby="why-title">
          <Reveal>
            <p className="eyebrow text-center text-terra">Why Siri Colour Lab</p>
            <h2
              id="why-title"
              className="display mx-auto mt-5 max-w-4xl text-center text-2xl leading-snug font-black text-navy uppercase sm:text-3xl lg:text-[2.6rem] lg:leading-[1.15]"
            >
              Most studios stop at the click. We shoot, design and print, so every photo becomes something you can <span className="squiggle">hold</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-14 grid grid-cols-2 gap-y-10 border-y-2 border-dashed border-ink/15 py-10 lg:grid-cols-4">
              {[
                [`${years}+`, "years in Gandhi Bazaar"],
                [`${shop.rating.value}★`, "Google rating"],
                ["42×100″", "largest print size"],
                [String(services.length), "services, one roof"],
              ].map(([k, v]) => (
                <div key={v} className="text-center">
                  <p className="display text-4xl font-black text-terra lg:text-5xl">{k}</p>
                  <p className="eyebrow mt-2 text-ink/50">{v}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <div className="mt-14">
            <SnapRow labels={["One team, start to finish", "Our own colour lab", "Albums bound in-house"]}>
              {[
                { Icon: Users, t: "One team, start to finish", d: "Photographer, designer and printer under one roof, so nothing gets lost between the shoot and your album." },
                { Icon: Printer, t: "Our own colour lab", d: "A Noritsu QSS-32 minilab and an HD large-format printer, calibrated for true, lasting colour." },
                { Icon: Layers, t: "Albums bound in-house", d: "Every album is designed, printed, laminated and bound here, with checks at every step." },
              ].map(({ Icon, t, d }, k) => (
                <Reveal key={t} delay={k * 0.1} className="h-full">
                  <div className="group h-full rounded-2xl border border-ink/10 bg-paper p-6 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_44px_-20px_rgba(35,32,22,0.3)] md:p-7">
                    <GlassIcon>
                      <Icon strokeWidth={1.8} aria-hidden="true" />
                    </GlassIcon>
                    <h3 className="display mt-4 text-lg leading-tight font-black text-navy sm:text-base md:mt-5 md:text-xl">{t}</h3>
                    <p className="mt-2.5 text-[0.86rem] leading-relaxed text-ink/60 sm:text-[0.78rem] md:mt-3 md:text-[0.85rem]">{d}</p>
                  </div>
                </Reveal>
              ))}
            </SnapRow>
          </div>
        </section>

        {/* ─────────── ALBUM SPREADS (card stack) ─────────── */}
        <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8 lg:pb-24" aria-label="Album spreads">
          <Reveal>
            <SpreadStack spreads={spreads} eyebrow="Straight from the design desk" title="Album spreads" />
          </Reveal>
        </section>

        <CtaBand />

        {/* ─────────── LAB REELS ─────────── */}
        <section className="map-texture border-t border-ink/10 py-16 lg:py-20" aria-labelledby="reels-title">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <Pill className="text-[0.66rem]">From the lab</Pill>
                <h2 id="reels-title" className="display mt-4 text-2xl font-extrabold tracking-tight text-ink uppercase sm:text-3xl">
                  Reels from our lab
                </h2>
              </div>
              <p className="max-w-xs text-[0.78rem] leading-relaxed text-ink/50 sm:text-right">
                Shot inside our studio in Gandhi Bazaar. Real machines, real people. Tap a reel to play.
              </p>
            </div>
          </div>
          <ReelStrip reels={reels} />
        </section>
      </div>
    </>
  );
}
