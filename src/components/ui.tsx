import Link from "next/link";
import type { ReactNode } from "react";

/** One container width and gutter for every page. */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-5 lg:px-8 ${className}`}>{children}</div>;
}

/** Internal links use next/link; phone, mail and web links open the right app. */
export function SmartLink({
  href,
  className,
  children,
  ariaLabel,
}: {
  href: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}) {
  if (/^(https?:|tel:|mailto:)/.test(href)) {
    const web = href.startsWith("http");
    return (
      <a href={href} className={className} aria-label={ariaLabel} {...(web ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}

/** Outlined pill label above a section title ("OUR SERVICES"). */
export function Pill({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`inline-block rounded-full border border-ink/15 px-4 py-1.5 text-[0.65rem] font-extrabold tracking-widest text-ink/55 uppercase ${className}`}>
      {children}
    </p>
  );
}

/** Pill link with a round navy arrow badge ("See all services ↗"). */
export function PillLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <SmartLink
      href={href}
      className="flex w-fit items-center gap-2 rounded-full border border-ink/15 py-1.5 pr-2 pl-5 text-[0.72rem] font-extrabold tracking-wide text-ink uppercase transition hover:border-navy"
    >
      {children}
      <span className="grid h-8 w-8 place-items-center rounded-full bg-navy text-cream" aria-hidden="true">
        ↗
      </span>
    </SmartLink>
  );
}

type BtnVariant = "navy" | "terra" | "outline" | "outline-light";

const btnClass: Record<BtnVariant, string> = {
  navy: "btn-navy",
  terra: "btn-terra",
  outline: "border-2 border-navy/20 text-navy transition hover:border-navy hover:bg-navy hover:text-cream",
  "outline-light": "border-2 border-cream/70 text-cream transition hover:bg-cream hover:text-terra",
};

/** Solid or outlined pill button (uppercase, wide tracking). */
export function Btn({
  href,
  children,
  variant = "navy",
  className = "",
  size = "md",
}: {
  href: string;
  children: ReactNode;
  variant?: BtnVariant;
  className?: string;
  size?: "md" | "lg";
}) {
  const pad = size === "lg" ? "px-8 py-4 text-[0.8rem]" : "px-6 py-3 text-[0.72rem]";
  return (
    <SmartLink href={href} className={`inline-flex items-center justify-center gap-2 rounded-full ${pad} font-extrabold tracking-widest uppercase ${btnClass[variant]} ${className}`}>
      {children}
    </SmartLink>
  );
}

/** Frosted square icon tile used on feature and contact cards. */
export function GlassIcon({ children, large = false }: { children: ReactNode; large?: boolean }) {
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-xl border border-navy/10 bg-white/60 text-navy shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_20px_-12px_rgba(6,28,78,0.35)] backdrop-blur-md ${
        large ? "h-12 w-12 [&>svg]:h-6 [&>svg]:w-6" : "h-10 w-10 md:h-12 md:w-12 [&>svg]:h-5 [&>svg]:w-5"
      }`}
    >
      {children}
    </span>
  );
}

/** Left-aligned section header: eyebrow + big uppercase navy title, optional note/action on the right. */
export function SectionTitle({
  eyebrow,
  title,
  id,
  note,
  action,
  size = "lg",
}: {
  eyebrow: string;
  title: ReactNode;
  id?: string;
  note?: string;
  action?: ReactNode;
  size?: "md" | "lg";
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-5">
      <div>
        <p className="eyebrow text-terra">{eyebrow}</p>
        <h2
          id={id}
          className={`display mt-3 max-w-2xl font-black tracking-tight text-navy uppercase ${size === "lg" ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl"}`}
        >
          {title}
        </h2>
      </div>
      {note && <p className="max-w-sm text-[0.85rem] leading-relaxed text-ink/55">{note}</p>}
      {action}
    </div>
  );
}
