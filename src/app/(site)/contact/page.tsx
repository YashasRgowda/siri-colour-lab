import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquiryForm } from "@/components/EnquiryForm";
import { WhatsAppIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { GlassIcon } from "@/components/ui";
import { site } from "@/data/site";
import { whatsappLink } from "@/lib/shop";
import { getShop } from "@/server/shop";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const shop = await getShop();
  return pageMetadata({
    title: "Contact & Directions, Gandhi Bazaar",
    description: `Visit Siri Colour Lab: ${shop.fullAddress}. Call ${shop.primaryPhone.display} or WhatsApp us.`,
    path: "/contact",
  });
}

export default async function ContactPage() {
  const shop = await getShop();
  const otherPhones = shop.phones.slice(1);
  const cards = [
    { href: `tel:${shop.primaryPhone.tel}`, Icon: <Phone strokeWidth={1.8} aria-hidden="true" />, label: "Call us", value: shop.primaryPhone.display, sub: shop.hours.display },
    { href: whatsappLink(shop.whatsapp), Icon: <WhatsAppIcon />, label: "WhatsApp", value: "Chat with the lab", sub: "Send photos, sizes or questions" },
    { href: `mailto:${shop.email}`, Icon: <Mail strokeWidth={1.8} aria-hidden="true" />, label: "Email", value: shop.email, sub: "For files and bulk orders" },
  ];
  return (
    <div className="map-texture">
      <div className="mx-auto max-w-7xl px-5 pt-12 pb-20 lg:px-8 lg:pt-16 lg:pb-28">
        <Breadcrumbs items={[{ name: "Contact", path: "/contact" }]} />
        <Reveal>
          <p className="eyebrow text-terra">Say hello</p>
          <h1 className="display mt-3 text-4xl font-black tracking-tight text-navy uppercase sm:text-6xl">Visit the lab</h1>
          <p className="mt-4 max-w-lg text-[0.95rem] leading-relaxed text-ink/60">
            A wedding to plan, an album to print or a single print? All good starting points. Call, WhatsApp or walk in.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="grid gap-5 self-start">
            {cards.map((c, k) => (
              <Reveal key={c.label} delay={k * 0.08}>
                <a
                  href={c.href}
                  {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="lift flex items-center gap-5 rounded-2xl border border-ink/10 bg-paper p-6"
                >
                  <GlassIcon large>{c.Icon}</GlassIcon>
                  <span className="min-w-0">
                    <span className="eyebrow block text-ink/45">{c.label}</span>
                    <span className="display block truncate text-lg font-black text-navy">{c.value}</span>
                    <span className="text-xs text-ink/45">{c.sub}</span>
                  </span>
                </a>
              </Reveal>
            ))}
            <Reveal delay={0.24}>
              <div className="rounded-2xl border border-dashed border-ink/20 px-6 py-5 text-sm leading-relaxed text-ink/55">
                <p className="eyebrow mb-1.5 text-ink/40">Studio address</p>
                <address className="not-italic">{shop.fullAddress}</address>
                <p className="mt-2">
                  Also on{" "}
                  {otherPhones.map((p, i) => (
                    <span key={p.tel}>
                      <a href={`tel:${p.tel}`} className="font-semibold text-navy hover:text-terra">
                        {p.display}
                      </a>
                      {i < otherPhones.length - 1 ? " · " : ""}
                    </span>
                  ))}
                </p>
                <a
                  href={site.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hit mt-3 inline-block text-[0.72rem] font-extrabold tracking-widest text-terra uppercase hover:underline"
                >
                  Get directions →
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="hand rotate-1 pl-2 text-2xl text-ink/50">or just fill this in — we reply on WhatsApp →</p>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-ink/10 bg-paper p-8 shadow-[0_24px_60px_-30px_rgba(6,28,78,0.35)] lg:p-10">
              <h2 className="display text-2xl font-black tracking-tight text-navy uppercase">Send an enquiry</h2>
              <p className="mt-1.5 mb-7 text-[0.88rem] text-ink/55">We&apos;ll reply on WhatsApp with options and a quote.</p>
              <EnquiryForm whatsapp={shop.whatsapp} />
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-16">
          <div className="overflow-hidden rounded-3xl border border-ink/10 bg-paper p-2 shadow-[0_24px_60px_-34px_rgba(6,28,78,0.4)]">
            <iframe
              title="Map: Siri Colour Lab, Gandhi Bazaar, Basavanagudi"
              src={site.mapsEmbed}
              className="h-[360px] w-full rounded-2xl border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </div>
  );
}
