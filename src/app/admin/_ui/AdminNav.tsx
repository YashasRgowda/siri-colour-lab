"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, Images, Store, UserRound } from "lucide-react";

const ITEMS = [
  { href: "/admin", label: "Home", Icon: House },
  { href: "/admin/photos", label: "Photos", Icon: Images },
  { href: "/admin/shop", label: "Shop details", Icon: Store },
  { href: "/admin/account", label: "Account", Icon: UserRound },
];

const isActive = (path: string, href: string) => (href === "/admin" ? path === href : path === href || path.startsWith(`${href}/`));

/** Desktop: links in the top bar. */
export function TopNav() {
  const path = usePathname();
  return (
    <nav aria-label="Admin" className="hidden items-center gap-1 lg:flex">
      {ITEMS.map(({ href, label, Icon }) => {
        const active = isActive(path, href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex min-h-11 items-center gap-2 rounded-xl px-4 text-[0.92rem] font-bold transition ${active ? "bg-navy text-cream" : "text-ink/60 hover:bg-ink/5 hover:text-navy"}`}
          >
            <Icon className="h-[1.1rem] w-[1.1rem]" aria-hidden="true" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

/** Phones and tablets: big tabs at the bottom, always within thumb reach. */
export function BottomTabs() {
  const path = usePathname();
  return (
    <nav
      aria-label="Admin"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-ink/10 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-lg lg:hidden"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-4">
        {ITEMS.map(({ href, label, Icon }) => {
          const active = isActive(path, href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-16 flex-col items-center justify-center gap-1 text-[0.72rem] font-bold transition ${active ? "text-navy" : "text-ink/45"}`}
              >
                <span className={`grid h-8 w-14 place-items-center rounded-full transition ${active ? "bg-navy/10" : ""}`}>
                  <Icon className="h-[1.3rem] w-[1.3rem]" strokeWidth={active ? 2.4 : 2} aria-hidden="true" />
                </span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
