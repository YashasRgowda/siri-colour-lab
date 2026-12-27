import Image from "next/image";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { whatsappLink } from "@/lib/shop";
import { getShop } from "@/server/shop";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About Us: Basavanagudi's Colour Lab Since 2013",
  description:
    "Meet Shylaja and Pradeep, the founders of Siri Colour Lab, Gandhi Bazaar's photo studio and colour lab since 2013. Shot, designed and printed under one roof.",
  path: "/about",
});

/** The whole promise in three steps, each with a real photo from the studio. */
const pillars = [
  { n: "01", t: "Shot here", d: "Weddings, babies and portraits, in our studio or outdoors.", img: "/images/wedding-couple-traditional.webp", alt: "Kannada bride and groom photographed by Siri Colour Lab", pos: "50% 30%" },
  { n: "02", t: "Designed here", d: "Albums and collages laid out by our own design team.", img: "/images/lab/design-team.webp", alt: "The design team at work in the Siri Colour Lab studio", pos: "35% 50%" },
  { n: "03", t: "Printed here", d: "On calibrated lab printers, then checked by hand.", img: "/images/lab/press-operator.webp", alt: "Fresh prints checked by hand at the Siri Colour Lab press", pos: "70% 50%" },
];

export default async function AboutPage() {
  const shop = await getShop();
  const years = new Date().getFullYear() - site.founded;
  const [first, second] = site.founders.names.split(" & ");
  return (
    <>
      {/* Hero: the founders, front and centre */}
      <section className="relative overflow-hidden bg-navy-deep">
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative backdrop, same file as the homepage hero */}
        <img src="/images/hero-backdrop.webp" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/90 to-navy-deep/50" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pt-28 pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:px-8 lg:pt-36 lg:pb-28">
          <div className="hero-fade">
            <Breadcrumbs tone="light" items={[{ name: "About", path: "/about" }]} />
            <p className="eyebrow mt-6 text-mustard">Our story · since {site.founded}</p>
            <h1 className="display mt-3 text-5xl leading-[0.92] font-black tracking-tight text-cream uppercase sm:text-6xl lg:text-[4.4rem]">
              The people
              <br />
              behind <span className="text-mustard">every print.</span>
            </h1>
            <p className="mt-6 max-w-md text-[1rem] leading-relaxed text-cream/70">
              {first} and {second} opened Siri Colour Lab in Gandhi Bazaar in {site.founded}. Today it&apos;s a full colour lab that families and studios keep coming back to.
            </p>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-cream/15 pt-6">
              {[
                [`${years}+`, "Years"],
                [`${shop.rating.value}★`, `${shop.rating.count} reviews`],
                [String(services.length), "Services"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="display text-3xl font-black text-cream sm:text-4xl">{n}</dd>
                  <dd className="mt-1 text-[0.65rem] font-bold tracking-widest text-cream/50 uppercase">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hero-fade relative mx-auto w-full max-w-md lg:max-w-none">
            {/* thin offset frame for depth */}
            <div className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-[2rem] border border-mustard/40 sm:translate-x-4 sm:translate-y-4 lg:translate-x-6 lg:translate-y-6" aria-hidden="true" />
            <figure className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_50px_90px_-35px_rgba(0,0,0,0.8)] ring-1 ring-white/10">
              <Image
                src={site.founders.photo}
                alt={`${first} and ${second}, founders of Siri Colour Lab`}
                fill
                preload
                sizes="(min-width: 1024px) 520px, 90vw"
                className="object-cover"
                style={{ objectPosition: "50% 30%" }}
              />
              <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-navy-deep/85 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-7">
                <span>
                  <span className="block text-[0.65rem] font-extrabold tracking-[0.22em] text-mustard uppercase">Founders</span>
                  <span className="display mt-1 block text-2xl font-black text-white sm:text-3xl">{site.founders.names}</span>
                </span>
                <span className="hand shrink-0 text-xl text-cream/80">est. {site.founded}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <div className="map-texture">
        {/* One rule */}
        <section className="mx-auto max-w-4xl px-5 pt-24 pb-20 text-center lg:pt-32 lg:pb-24" aria-labelledby="rule-title">
          <Reveal>
            <p className="eyebrow text-terra">Our one rule</p>
            <h2 id="rule-title" className="display mt-5 text-4xl leading-[1.02] font-black tracking-tight text-navy uppercase sm:text-5xl lg:text-6xl">
              Every photo deserves a print <span className="squiggle lowercase italic">you can hold.</span>
            </h2>
            <p className="mx-auto mt-8 max-w-xl text-[1rem] leading-relaxed text-ink/60">
              That&apos;s why we never stopped printing. Everything happens under one roof, so the colour you approve is the colour you take home.
            </p>
          </Reveal>
        </section>

        {/* Under one roof */}
        <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8 lg:pb-32" aria-label="Under one roof">
          <div className="grid gap-5 md:grid-cols-3 lg:gap-6">
            {pillars.map((p, k) => (
              <Reveal key={p.n} delay={k * 0.1}>
                <article className="group">
                  <div className="shine relative aspect-[5/4] overflow-hidden rounded-3xl bg-navy md:aspect-[4/5]">
                    <Image src={p.img} alt={p.alt} fill sizes="(min-width: 768px) 400px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" style={{ objectPosition: p.pos }} />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/10 to-navy-deep/30" />
                    <span className="display absolute top-5 left-6 text-sm font-black tracking-widest text-cream/90">{p.n}</span>
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <h3 className="display text-2xl font-black text-white uppercase">{p.t}</h3>
                      <p className="mt-1.5 min-h-[2.75rem] max-w-xs text-[0.84rem] leading-relaxed text-white/70">{p.d}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Visit */}
        <section className="border-t border-ink/10" aria-labelledby="visit-title">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:px-8 lg:py-28">
            <Reveal>
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl shadow-[0_30px_60px_-34px_rgba(4,18,58,0.55)]">
                <Image src="/images/lab-storefront.webp" alt="The Siri Colour Lab storefront on E.A.T. Street, Gandhi Bazaar" fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="eyebrow text-terra">Visit the studio</p>
              <h2 id="visit-title" className="display mt-3 text-3xl leading-tight font-black tracking-tight text-navy uppercase sm:text-4xl">
                Gandhi Bazaar,
                <br />
                Basavanagudi
              </h2>
              <dl className="mt-7 grid gap-4 text-[0.92rem] leading-relaxed">
                <div>
                  <dt className="text-[0.66rem] font-bold tracking-widest text-ink/40 uppercase">Address</dt>
                  <dd className="mt-1 text-ink/75">{shop.fullAddress}</dd>
                </div>
                <div>
                  <dt className="text-[0.66rem] font-bold tracking-widest text-ink/40 uppercase">Open</dt>
                  <dd className="mt-1 text-ink/75">{shop.hours.display}</dd>
                </div>
              </dl>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={site.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-navy rounded-full px-6 py-3 text-[0.72rem] font-extrabold tracking-widest uppercase">
                  Get directions
                </a>
                <a
                  href={whatsappLink(shop.whatsapp, "Hi Siri Colour Lab, I'd like to visit the studio.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border-2 border-navy/20 px-6 py-3 text-[0.72rem] font-extrabold tracking-widest text-navy uppercase transition hover:border-navy hover:bg-navy hover:text-cream"
                >
                  WhatsApp us
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </div>
      <CtaBand />
    </>
  );
}
