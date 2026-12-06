import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs } from "./Breadcrumbs";

/**
 * Dark photo (or video) banner at the top of inner pages. The header sits over it
 * with light text. `tall` is the service-page version with a bottom-heavy gradient.
 */
export function PageHero({
  eyebrow,
  title,
  text,
  image,
  imageAlt = "",
  video,
  crumbs,
  chips,
  tall = false,
  position = "50% 50%",
}: {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  image: string;
  imageAlt?: string;
  video?: string;
  crumbs?: { name: string; path: string }[];
  chips?: string[];
  tall?: boolean;
  position?: string;
}) {
  return (
    <section
      className={`relative w-full overflow-hidden bg-navy-deep ${tall ? "h-[56vh] min-h-[440px] lg:h-[64vh]" : "h-[52vh] min-h-[360px] lg:h-[58vh]"}`}
    >
      {video ? (
        <video className="absolute inset-0 h-full w-full object-cover opacity-60" src={video} poster={image} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
      ) : (
        <Image
          src={image}
          alt={imageAlt}
          fill
          preload
          sizes="100vw"
          className={`object-cover ${tall ? "" : "opacity-60"}`}
          style={{ objectPosition: position }}
        />
      )}
      <div
        className={`absolute inset-0 ${
          tall ? "bg-gradient-to-t from-navy-deep/88 via-navy-deep/30 to-navy-deep/25" : "bg-gradient-to-r from-navy-deep/65 via-navy-deep/35 to-navy-deep/15"
        }`}
      />
      <div className="relative flex h-full items-end">
        <div className={`mx-auto w-full max-w-7xl px-5 lg:px-8 ${tall ? "pb-10 lg:pb-14" : "pb-8 lg:pb-10"}`}>
          {crumbs && <Breadcrumbs items={crumbs} tone="light" />}
          <p className="eyebrow text-mustard">{eyebrow}</p>
          <h1
            className={`display mt-2 font-black tracking-tight text-cream uppercase ${
              tall ? "max-w-3xl text-4xl sm:text-5xl lg:text-6xl" : "text-3xl sm:text-4xl lg:text-5xl"
            }`}
          >
            {title}
          </h1>
          {text && <p className={`max-w-xl leading-relaxed ${tall ? "mt-3 text-[0.95rem] text-cream/75" : "mt-2 text-[0.88rem] text-cream/70"}`}>{text}</p>}
          {chips && chips.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2.5">
              {chips.map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-cream/30 bg-navy-deep/40 px-4 py-1.5 text-[0.68rem] font-extrabold tracking-widest text-cream uppercase backdrop-blur-sm"
                >
                  {c}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
