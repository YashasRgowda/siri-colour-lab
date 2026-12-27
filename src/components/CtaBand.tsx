import { whatsappLink } from "@/lib/shop";
import { getShop } from "@/server/shop";
import { ColourWheel } from "./ColourWheel";
import { Reveal } from "./Reveal";

/** Terracotta closing band (home and about). */
export async function CtaBand({
  note = "psst — those phone photos deserve a frame",
  title = (
    <>
      Ready to print
      <br /> your story?
    </>
  ),
  text = "Tell us what you need. We'll reply on WhatsApp with options, sizes and a quote.",
  message,
}: {
  note?: string;
  title?: React.ReactNode;
  text?: string;
  message?: string;
}) {
  const shop = await getShop();
  return (
    <section className="relative overflow-hidden bg-terra" aria-label="Get a quote">
      <svg className="pointer-events-none absolute inset-x-0 top-8 h-24 w-full text-cream/20" viewBox="0 0 1200 100" fill="none" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-10 80 C 200 10, 420 90, 640 40 S 1000 20, 1220 60" stroke="currentColor" strokeWidth="2.5" strokeDasharray="8 9" />
      </svg>
      <div className="pointer-events-none absolute -bottom-14 -left-6 rotate-6 text-cream opacity-10" aria-hidden="true">
        <ColourWheel size={288} mono />
      </div>
      <div className="relative mx-auto max-w-5xl px-5 py-20 text-center lg:py-28">
        <Reveal>
          <p className="hand text-3xl text-cream/80">{note}</p>
          <h2 className="display mt-4 text-5xl font-black tracking-tight text-cream uppercase sm:text-6xl lg:text-7xl">{title}</h2>
          <p className="mx-auto mt-5 max-w-md text-[0.95rem] leading-relaxed text-cream/80">{text}</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href={whatsappLink(shop.whatsapp, message)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-navy px-8 py-4 text-[0.8rem] font-extrabold tracking-widest text-cream uppercase transition hover:-translate-y-0.5 hover:bg-navy-deep hover:shadow-[0_14px_30px_-12px_rgba(4,18,58,0.6)]"
            >
              Enquire now — free
            </a>
            <a
              href={`tel:${shop.primaryPhone.tel}`}
              className="rounded-full border-2 border-cream/70 px-8 py-4 text-[0.8rem] font-extrabold tracking-widest text-cream uppercase transition hover:bg-cream hover:text-terra"
            >
              <svg viewBox="0 0 24 24" className="mr-2 inline h-4 w-4 align-[-2px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2C9.7 21 3 14.3 3 6a2 2 0 0 1 2-2" />
              </svg>
              {shop.primaryPhone.display}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
