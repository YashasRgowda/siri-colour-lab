import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

/** Small uppercase trail + BreadcrumbList schema. `light` sits on dark banners. */
export function Breadcrumbs({ items, tone = "dark" }: { items: { name: string; path: string }[]; tone?: "light" | "dark" }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  const light = tone === "light";
  return (
    <>
      <JsonLd data={breadcrumbSchema(all)} />
      <nav
        aria-label="Breadcrumb"
        className={`mb-3 text-[0.68rem] font-bold tracking-widest uppercase ${light ? "text-cream/60" : "text-ink/40"}`}
      >
        <ol className="flex flex-wrap items-center gap-2">
          {all.map((it, i) => (
            <li key={it.path} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true">/</span>}
              {i === all.length - 1 ? (
                <span aria-current="page" className={light ? "text-cream/85" : "text-ink/70"}>
                  {it.name}
                </span>
              ) : (
                <Link href={it.path} className={`hit transition ${light ? "hover:text-mustard" : "hover:text-terra"}`}>
                  {it.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
