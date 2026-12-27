import { whatsappLink } from "@/lib/shop";
import { getShop } from "@/server/shop";

/** Rounded navy call-to-action box used at the end of inner pages. */
export async function NavyCta({
  eyebrow,
  title,
  text,
  message,
  cta = "Enquire on WhatsApp",
}: {
  eyebrow: string;
  title: string;
  text: string;
  message?: string;
  cta?: string;
}) {
  const shop = await getShop();
  return (
    <div className="grid items-center gap-8 rounded-3xl bg-navy px-8 py-10 text-cream lg:grid-cols-[1.5fr_1fr] lg:px-12 lg:py-12">
      <div>
        <p className="eyebrow text-mustard">{eyebrow}</p>
        <h2 className="display mt-3 text-3xl leading-tight font-black uppercase sm:text-4xl">{title}</h2>
        <p className="mt-3 max-w-lg text-[0.9rem] leading-relaxed text-cream/70">{text}</p>
      </div>
      <div className="flex flex-col gap-3">
        <a
          href={whatsappLink(shop.whatsapp, message)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-terra rounded-xl px-6 py-4 text-center text-[0.76rem] font-extrabold tracking-widest uppercase"
        >
          {cta}
        </a>
        <a
          href={`tel:${shop.primaryPhone.tel}`}
          className="rounded-xl border-2 border-cream/25 px-6 py-3.5 text-center text-[0.76rem] font-extrabold tracking-widest text-cream uppercase transition hover:bg-cream hover:text-navy"
        >
          Call {shop.primaryPhone.display}
        </a>
      </div>
    </div>
  );
}
