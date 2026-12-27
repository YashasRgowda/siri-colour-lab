import Link from "next/link";
import type { Metadata } from "next";
import { ColourWheel } from "@/components/ColourWheel";
import { SiteChrome } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <SiteChrome>
    <section className="map-texture flex min-h-[75dvh] items-center justify-center px-5 pb-24 text-center">
      <div className="flex flex-col items-center">
        <figure className="polaroid relative w-56 -rotate-3">
          <span className="tape -top-3 left-1/2 -translate-x-1/2 rotate-2" aria-hidden="true" />
          <div className="grid aspect-square place-items-center bg-navy">
            <ColourWheel size={96} />
          </div>
          <figcaption className="hand absolute inset-x-0 bottom-1.5 text-center text-xl text-ink/60">this one&apos;s out of focus</figcaption>
        </figure>
        <p className="eyebrow mt-10 text-terra">Error 404</p>
        <h1 className="display mt-3 text-4xl font-black tracking-tight text-navy uppercase sm:text-6xl">Page not found</h1>
        <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-ink/60">This page doesn&apos;t exist or has moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-navy rounded-full px-6 py-3 text-[0.72rem] font-extrabold tracking-widest uppercase">
            Back home
          </Link>
          <Link
            href="/services"
            className="rounded-full border-2 border-navy/20 px-6 py-3 text-[0.72rem] font-extrabold tracking-widest text-navy uppercase transition hover:border-navy hover:bg-navy hover:text-cream"
          >
            Our services
          </Link>
        </div>
      </div>
    </section>
    </SiteChrome>
  );
}
