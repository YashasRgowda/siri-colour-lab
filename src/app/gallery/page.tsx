import Image from "next/image";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { GalleryGrid } from "@/components/GalleryGrid";
import { LabVideo } from "@/components/LabVideo";
import { NavyCta } from "@/components/NavyCta";
import { Reveal } from "@/components/Reveal";
import { gallery } from "@/data/gallery";
import { site } from "@/data/site";
import { blurOf } from "@/lib/blur";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Gallery: Wedding, Baby & Album Design Portfolio",
  description:
    "Wedding, pre-wedding, baby and maternity photography and album designs by Siri Colour Lab, Basavanagudi, Bangalore. Every photo shot or printed in our lab.",
  path: "/gallery",
});

/** Three photos fanned out in the hero, like prints laid on the counter. */
const fan = [
  { src: "/images/couple-backlit.webp", alt: "Backlit couple portrait", cls: "left-0 top-10 -rotate-[8deg] w-[44%]", pos: "50% 40%" },
  { src: "/images/baby-girl.webp", alt: "Smiling baby girl portrait", cls: "right-0 top-14 rotate-[7deg] w-[42%]", pos: "50% 30%" },
  { src: "/images/wedding-couple-traditional.webp", alt: "Kannada bride and groom in traditional attire", cls: "left-1/2 top-0 z-10 w-[52%] -translate-x-1/2 -rotate-1", pos: "50% 30%" },
];

/** Short loops from the owner's studio footage. */
const films = [
  { src: "/video/services/album.mp4", poster: "/video/services/album.webp", title: "A finished album", meta: "Layflat · page by page" },
  { src: "/video/services/large-format.mp4", poster: "/video/services/large-format.webp", title: "Big prints", meta: "Up to 42 × 100 inches" },
  { src: "/video/services/printing.mp4", poster: "/video/services/printing.webp", title: "Checked by hand", meta: "Every print, every order" },
];

export default function GalleryPage() {
  const total = gallery.reduce((n, c) => n + c.photos.length, 0);
  return (
    <>
      {/* Hero: words on the left, a fan of real prints on the right */}
      <section className="relative overflow-hidden bg-navy-deep">
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative backdrop, same file as the homepage hero */}
        <img src="/images/hero-backdrop.webp" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-navy-deep/40" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pt-28 pb-16 lg:grid-cols-[1fr_1fr] lg:gap-10 lg:px-8 lg:pt-36 lg:pb-24">
          <div className="hero-fade">
            <Breadcrumbs tone="light" items={[{ name: "Gallery", path: "/gallery" }]} />
            <p className="eyebrow mt-6 text-mustard">Our work</p>
            <h1 className="display mt-3 text-5xl leading-[0.92] font-black tracking-tight text-cream uppercase sm:text-6xl lg:text-7xl">
              Shot here.
              <br />
              <span className="text-mustard">Printed here.</span>
            </h1>
            <p className="mt-5 max-w-md text-[0.98rem] leading-relaxed text-cream/70">Weddings, couples, babies and albums from our Gandhi Bazaar studio.</p>
            <dl className="mt-9 flex gap-8 border-t border-cream/15 pt-6 sm:gap-12">
              {[
                [String(total), "Photos"],
                [String(gallery.length), "Collections"],
                [String(new Date().getFullYear() - site.founded) + "+", "Years"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="display text-3xl font-black text-cream sm:text-4xl">{n}</dd>
                  <dd className="mt-1 text-[0.65rem] font-bold tracking-widest text-cream/50 uppercase">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hero-fade relative mx-auto aspect-[5/4] w-full max-w-lg lg:max-w-none" aria-hidden="true">
            <div className="hero-glow absolute inset-[12%]" />
            {fan.map((f, k) => (
              <div key={f.src} className={`absolute rounded-2xl bg-cream p-2 pb-8 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.75)] transition duration-500 hover:z-20 hover:rotate-0 ${f.cls}`}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                  <Image src={f.src} alt="" fill preload={k === 2} sizes="(min-width: 1024px) 300px, 45vw" className="object-cover" style={{ objectPosition: f.pos }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="map-texture">
        <div className="mx-auto max-w-7xl px-5 pt-10 pb-20 lg:px-8 lg:pb-24">
          <GalleryGrid categories={gallery.map((c) => ({ ...c, photos: c.photos.map((p) => ({ ...p, blur: blurOf(p.src) })) }))} />

          {/* From the lab floor: real clips, so visitors see where the prints are made */}
          <section className="mt-24" aria-labelledby="films-title">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="eyebrow text-terra">Filmed in our lab</p>
                  <h2 id="films-title" className="display mt-3 text-3xl font-black tracking-tight text-navy uppercase sm:text-4xl">
                    From the lab floor
                  </h2>
                </div>
                <p className="max-w-xs text-[0.85rem] leading-relaxed text-ink/55">Every photo on this page was printed on these machines.</p>
              </div>
            </Reveal>
            <div className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:gap-5">
              {films.map((f, k) => (
                <Reveal key={f.src} delay={k * 0.08} className="w-[82%] shrink-0 snap-start sm:w-auto">
                  <figure className="shine group relative aspect-[4/5] overflow-hidden rounded-3xl bg-navy sm:aspect-[3/4] lg:aspect-[4/5]">
                    <LabVideo src={f.src} poster={f.poster} label={`${f.title}, filmed at Siri Colour Lab`} className="absolute inset-0 h-full w-full object-cover" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/5 to-transparent" />
                    <figcaption className="absolute inset-x-0 bottom-0 p-5">
                      <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-cream/15 px-2.5 py-1 text-[0.64rem] font-extrabold tracking-widest text-cream uppercase backdrop-blur-sm">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-terra" aria-hidden="true" />
                        In our lab
                      </span>
                      <span className="display block text-xl font-black text-white">{f.title}</span>
                      <span className="mt-0.5 block text-[0.75rem] font-semibold text-mustard">{f.meta}</span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </section>

          <Reveal className="mt-20">
            <NavyCta
              eyebrow="Like what you see?"
              title="Let's plan your shoot"
              text="Tell us the occasion and the date. We'll reply on WhatsApp with ideas and a quote."
              message="Hi Siri Colour Lab, I saw your gallery and would like to plan a shoot."
            />
          </Reveal>
        </div>
      </div>
    </>
  );
}
