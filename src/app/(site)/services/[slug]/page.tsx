import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqList } from "@/components/FaqList";
import { JourneySteps } from "@/components/JourneySteps";
import { JsonLd } from "@/components/JsonLd";
import { LabVideo } from "@/components/LabVideo";
import { NavyCta } from "@/components/NavyCta";
import { PolaroidWall } from "@/components/PolaroidWall";
import { Reveal } from "@/components/Reveal";
import { posts } from "@/data/blog";
import { getService, services } from "@/data/services";
import { whatsappLink } from "@/lib/shop";
import { getShop } from "@/server/shop";
import { blurOf } from "@/lib/blur";
import { pageMetadata } from "@/lib/metadata";
import { faqSchema, serviceSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMetadata({ title: s.seoTitle, description: s.seoDescription, path: `/services/${s.slug}`, image: `/services/${s.slug}/opengraph-image`, keywords: s.keywords });
}

/**
 * Service page, in the order a customer reads it:
 * short hero → what you get → photos from our studio → good to know (at a glance + FAQ) → quote box → related.
 */
export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  // Four "often booked together" cards: the hand-picked ones first, then same-group services.
  const picked = s.related.map(getService).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const more = services.filter((x) => x.slug !== s.slug && !s.related.includes(x.slug) && x.group === s.group);
  const others = services.filter((x) => x.slug !== s.slug && !s.related.includes(x.slug) && x.group !== s.group);
  const related = [...picked, ...more, ...others].slice(0, 4);

  const shop = await getShop();
  const guide = posts.find((p) => p.service === s.slug);
  const msg = `Hi Siri Colour Lab, I'm interested in ${s.title}. Could you share details?`;

  return (
    <>
      <JsonLd data={[serviceSchema(s), faqSchema(s.faqs)]} />
      <article>
        {/* Hero: title + one line + two buttons on the left, one photo on the right */}
        <section className="relative overflow-hidden bg-navy-deep">
          {/* eslint-disable-next-line @next/next/no-img-element -- decorative backdrop, same file as the homepage hero */}
          <img src="/images/hero-backdrop.webp" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-navy-deep/40" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pt-28 pb-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-8 lg:pt-36 lg:pb-20">
            <div className="hero-fade">
              <Breadcrumbs
                tone="light"
                items={[
                  { name: "Services", path: "/services" },
                  { name: s.title, path: `/services/${s.slug}` },
                ]}
              />
              <p className="eyebrow mt-6 text-mustard">{s.group}</p>
              <h1 className="display mt-3 max-w-xl text-4xl leading-[0.95] font-black tracking-tight text-cream uppercase sm:text-5xl lg:text-6xl">{s.h1}</h1>
              <p className="mt-5 max-w-md text-[0.98rem] leading-relaxed text-cream/70">{s.line}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={whatsappLink(shop.whatsapp, msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-terra rounded-full px-7 py-3.5 text-[0.72rem] font-extrabold tracking-widest uppercase"
                >
                  Get a quote
                </a>
                <a
                  href={`tel:${shop.primaryPhone.tel}`}
                  className="rounded-full border-2 border-cream/25 px-7 py-3.5 text-[0.72rem] font-extrabold tracking-widest text-cream uppercase transition hover:border-cream hover:bg-cream hover:text-navy"
                >
                  Call us
                </a>
              </div>
            </div>

            <div className="hero-fade relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] ring-1 ring-white/10 lg:aspect-[5/6]">
                <Image
                  src={s.card.src}
                  alt={s.card.alt}
                  fill
                  preload
                  sizes="(min-width: 1024px) 520px, 90vw"
                  className="object-cover"
                  style={s.card.pos ? { objectPosition: s.card.pos } : undefined}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/60 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-5 left-5 rounded-2xl bg-cream px-5 py-3.5 shadow-[0_20px_40px_-18px_rgba(0,0,0,0.6)] lg:-left-8">
                <p className="text-[0.65rem] font-bold tracking-widest text-ink/45 uppercase">You get</p>
                <p className="display text-lg leading-tight font-black text-navy">{s.deliver}</p>
              </div>
            </div>
          </div>
        </section>

        <div className="map-texture">
          {/* 1 · What you get */}
          <section className="mx-auto max-w-7xl px-5 pt-20 pb-16 lg:px-8 lg:pt-24 lg:pb-24" aria-labelledby="get-title">
            <Reveal>
              <p className="eyebrow text-terra">What you get</p>
              <h2 id="get-title" className="display mt-3 text-3xl font-black tracking-tight text-navy uppercase sm:text-4xl">
                What&apos;s included
              </h2>
            </Reveal>
            <JourneySteps steps={s.includes.map((it) => ({ title: it.title, text: it.text }))} />
          </section>

          {/* 2 · From our studio: a real clip from the lab, then the photos */}
          <section className="mx-auto max-w-7xl px-5 pb-16 lg:px-8 lg:pb-24" aria-labelledby="work-title">
              <Reveal>
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="eyebrow text-terra">Our work</p>
                    <h2 id="work-title" className="display mt-3 text-3xl font-black tracking-tight text-navy uppercase sm:text-4xl">
                      From our studio
                    </h2>
                  </div>
                  <Link href="/gallery" className="hit shrink-0 text-[0.72rem] font-extrabold tracking-widest text-terra uppercase hover:underline">
                    Full gallery →
                  </Link>
                </div>
              </Reveal>
              <Reveal className="mt-10">
                <figure className="relative aspect-video overflow-hidden rounded-3xl bg-navy shadow-[0_30px_60px_-30px_rgba(4,18,58,0.55)] lg:aspect-[2/1]">
                  <LabVideo src={s.video.src} poster={s.video.poster} label={s.video.label} className="absolute inset-0 h-full w-full object-cover" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy-deep/70 to-transparent" />
                  <figcaption className="absolute bottom-4 left-4 flex items-center gap-2.5 rounded-full bg-cream/95 py-2 pr-4 pl-2.5 text-[0.72rem] font-bold text-navy shadow-lg sm:bottom-5 sm:left-5">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-terra text-[0.66rem] text-cream" aria-hidden="true">
                      ▶
                    </span>
                    <span>
                      <span className="hidden sm:inline">Filmed in our lab · </span>
                      {s.video.label}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
              {s.gallery.length > 0 && (
                <div className="mt-14">
                  <PolaroidWall photos={s.gallery.map((g) => ({ src: g.src, alt: g.alt, caption: g.caption, blur: blurOf(g.src) }))} />
                </div>
              )}
            </section>

          {/* 3 · Good to know: at a glance + FAQ */}
          <section className="border-t border-ink/10" aria-labelledby="faq-title">
            <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-8 lg:py-24">
              <Reveal>
                <div className="lg:sticky lg:top-28">
                  <p className="eyebrow text-terra">Before you book</p>
                  <h2 id="faq-title" className="display mt-3 text-3xl leading-tight font-black tracking-tight text-navy uppercase sm:text-4xl">
                    Good to know
                  </h2>
                  <dl className="mt-7 rounded-2xl border border-ink/10 bg-paper px-6 py-2">
                    {s.specs.map((r) => (
                      <div key={r.label} className="flex flex-col gap-0.5 border-b border-dashed border-ink/15 py-3.5 last:border-0 sm:flex-row sm:gap-4">
                        <dt className="w-32 shrink-0 text-[0.66rem] font-bold tracking-widest text-ink/45 uppercase sm:pt-0.5">{r.label}</dt>
                        <dd className="text-[0.88rem] leading-snug font-semibold text-navy">{r.value}</dd>
                      </div>
                    ))}
                  </dl>
                  {guide && (
                    <Link href={`/blog/${guide.slug}`} className="group mt-5 flex items-center justify-between gap-6 rounded-2xl border border-dashed border-ink/20 px-6 py-4 transition hover:border-navy">
                      <span>
                        <span className="block text-[0.65rem] font-bold tracking-widest text-ink/40 uppercase">Read the guide</span>
                        <span className="display mt-1 block font-black text-navy group-hover:text-terra">{guide.title}</span>
                      </span>
                      <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-navy text-cream transition group-hover:rotate-45">
                        ↗
                      </span>
                    </Link>
                  )}
                </div>
              </Reveal>
              <FaqList faqs={s.faqs} />
            </div>
          </section>

          {/* 4 · Quote */}
          <section className="mx-auto max-w-7xl px-5 pb-16 lg:px-8 lg:pb-24" aria-label="Get a quote">
            <Reveal>
              <NavyCta
                eyebrow={s.title}
                title="Get a quote on WhatsApp"
                text="Share your date, sizes or idea. We'll reply with options that fit your plan."
                message={msg}
              />
            </Reveal>
          </section>

          {/* 5 · Related */}
          <section className="border-t border-ink/10" aria-labelledby="related-title">
            <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
              <div className="flex items-end justify-between gap-4">
                <h2 id="related-title" className="display text-2xl font-black tracking-wide text-navy uppercase">
                  Often booked together
                </h2>
                <Link href="/services" className="hit shrink-0 text-[0.72rem] font-extrabold tracking-widest text-terra uppercase hover:underline">
                  All services →
                </Link>
              </div>
              <div className="mt-7 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
                {related.map((r) => (
                  <Link key={r.slug} href={`/services/${r.slug}`} className="shine group relative aspect-[4/5] overflow-hidden rounded-2xl bg-navy">
                    <Image
                      src={r.card.src}
                      alt={r.card.alt}
                      fill
                      sizes="(min-width: 1024px) 300px, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      style={r.card.pos ? { objectPosition: r.card.pos } : undefined}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <p className="display text-lg leading-tight font-black text-white">{r.title}</p>
                      <p className="mt-1 text-[0.72rem] font-semibold text-white/70">
                        {r.highlight[0]} <span className="text-mustard">{r.highlight[1]}</span>
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
