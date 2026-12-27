import Link from "next/link";
import { Logo } from "./Logo";
import { ColourWheel } from "./ColourWheel";
import { site } from "@/data/site";
import { whatsappLink } from "@/lib/shop";
import { getShop } from "@/server/shop";
import { services } from "@/data/services";

export async function Footer() {
  const shop = await getShop();
  const year = new Date().getFullYear();
  const serviceLinks = services.slice(0, 7);
  return (
    <footer className="relative overflow-hidden bg-navy text-cream">
      <div className="pointer-events-none absolute -right-16 -bottom-24 text-white opacity-[0.05]" aria-hidden="true">
        <ColourWheel size={420} mono />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pt-16 pb-28 md:pb-8 lg:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr] md:gap-12">
          <div className="col-span-2 md:col-span-1">
            <Logo light large />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/60">
              A photo studio and professional colour lab in Gandhi Bazaar. Shot, designed and printed under one roof since {site.founded}.
            </p>
            <p className="hand mt-4 text-2xl text-mustard">shot. designed. printed. ✦</p>
          </div>

          <div>
            <p className="eyebrow mb-4 text-mustard">Services</p>
            <ul className="grid gap-3.5 text-sm text-cream/70 md:gap-2.5">
              {serviceLinks.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="transition hover:text-cream">
                    {s.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="font-bold text-mustard transition hover:text-cream">
                  All services →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4 text-mustard">Studio</p>
            <ul className="grid gap-3.5 text-sm text-cream/70 md:gap-2.5">
              <li>
                <Link href="/about" className="transition hover:text-cream">
                  About us
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="transition hover:text-cream">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/blog" className="transition hover:text-cream">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-cream">
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/for-photographers"
                  className="mt-1 inline-flex flex-wrap items-center gap-1.5 rounded-2xl bg-mustard/15 px-3 py-1.5 text-[0.72rem] font-extrabold tracking-wide text-mustard transition hover:bg-mustard hover:text-navy"
                >
                  For photographers
                  <span className="rounded-full bg-mustard/25 px-1.5 py-0.5 text-[0.64rem] tracking-[0.12em] uppercase">Trade rates</span>
                </Link>
              </li>
              <li>
                <a href={whatsappLink(shop.whatsapp, "Hi Siri Colour Lab, I'd like to print some photos from my phone.")} target="_blank" rel="noopener noreferrer" className="transition hover:text-cream">
                  Print from your phone
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <p className="eyebrow mb-4 text-mustard">Talk to us</p>
            <a href={`tel:${shop.primaryPhone.tel}`} className="display block text-2xl font-black text-cream">
              {shop.primaryPhone.display}
            </a>
            <a href={`mailto:${shop.email}`} className="mt-1 inline-block py-1.5 text-sm text-cream/70 transition hover:text-cream">
              {shop.email}
            </a>
            <div className="mt-5 flex gap-3">
              <a
                href={whatsappLink(shop.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-cream/25 px-4 py-2 text-xs font-bold tracking-widest uppercase transition hover:bg-cream hover:text-navy"
              >
                WhatsApp
              </a>
              <a
                href={site.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-cream/25 px-4 py-2 text-xs font-bold tracking-widest uppercase transition hover:bg-cream hover:text-navy"
              >
                Directions
              </a>
            </div>
            <address className="mt-6 max-w-[16rem] text-sm leading-relaxed text-cream/55 not-italic">
              <span className="eyebrow mb-1.5 block text-cream/35">Studio</span>
              {shop.fullAddress}
              <span className="mt-2 block">{shop.hours.display}</span>
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t text-center border-cream/15 pt-6 text-xs text-cream/45 sm:flex-row">
          <p>© {year} Siri Colour Lab, Basavanagudi. All rights reserved.</p>
          <p className="tracking-widest uppercase">Studio · Lab · Albums · Prints</p>
        </div>
      </div>
    </footer>
  );
}
