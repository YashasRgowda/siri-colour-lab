import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/data/services";

/** Catalogue card: photo with title overlay, one line, dashed divider, "you get" + Explore. */
export function ServiceCard({ service: s, eager = false }: { service: Service; eager?: boolean }) {
  return (
    <Link href={`/services/${s.slug}`} className="lift group flex h-full flex-col overflow-hidden rounded-2xl bg-paper shadow-[0_2px_8px_rgba(35,32,22,0.08)]">
      <div className="shine relative aspect-[16/11] overflow-hidden">
        <Image
          src={s.card.src}
          alt={s.card.alt}
          fill
          preload={eager}
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          style={s.card.pos ? { objectPosition: s.card.pos } : undefined}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/75 via-navy-deep/5 to-transparent" />
        <span className="absolute top-3 left-3 rounded-full bg-cream/95 px-3 py-1.5 text-[0.65rem] font-extrabold tracking-widest text-navy uppercase">{s.group}</span>
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
          <div>
            <h3 className="display text-2xl leading-none font-black text-white">{s.title}</h3>
            <p className="mt-1 text-[0.72rem] font-semibold text-white/70">{s.chip}</p>
          </div>
          <span
            aria-hidden="true"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/90 text-sm text-navy transition duration-300 group-hover:rotate-45 group-hover:bg-white"
          >
            ↗
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col px-5 pt-4 pb-5">
        <p className="line-clamp-2 text-[0.84rem] leading-relaxed text-ink/60">{s.line}</p>
        <div className="mt-auto flex items-end justify-between gap-3 border-t border-dashed border-ink/15 pt-4">
          <div>
            <p className="text-[0.65rem] font-bold tracking-widest text-ink/40 uppercase">You get</p>
            <p className="display text-lg font-black text-ink">{s.deliver}</p>
          </div>
          <span className="shrink-0 text-[0.68rem] font-extrabold tracking-widest text-terra uppercase">Explore →</span>
        </div>
      </div>
    </Link>
  );
}
