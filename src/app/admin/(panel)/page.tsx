import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Images, Store, UserRound } from "lucide-react";
import { loaderFor } from "@/lib/photoLoader";
import { requireAdmin } from "@/server/auth";
import { listCollections, readShop } from "@/server/store";

export const metadata: Metadata = { title: { absolute: "Siri Admin" } };

function greeting() {
  const hour = Number(new Intl.DateTimeFormat("en-IN", { hour: "numeric", hourCycle: "h23", timeZone: "Asia/Kolkata" }).format(new Date()));
  return hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
}

function formatWhen(iso: string) {
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date(iso));
}

export default async function AdminHome() {
  const admin = await requireAdmin();
  const [collections, shop] = await Promise.all([listCollections(), readShop()]);
  const photoCount = collections.reduce((n, c) => n + c.photos.length, 0);
  const covers = collections.flatMap((c) => c.photos.slice(0, 1)).slice(0, 4);
  const firstName = admin.name.split(" ")[0];

  return (
    <div>
      <h1 className="display text-[1.9rem] leading-tight font-extrabold text-navy sm:text-4xl">
        {greeting()}, {firstName} 👋
      </h1>
      <p className="mt-1.5 text-[1rem] text-ink/60">What would you like to update today?</p>

      <div className="mt-8 grid gap-4 sm:gap-5 lg:grid-cols-2">
        <Link href="/admin/photos" className="group overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
          <div className="grid h-36 grid-cols-4 gap-0.5 bg-cream-2 sm:h-44">
            {covers.map((p) => (
              <div key={p.id} className="relative">
                <Image src={p.src} alt="" loader={loaderFor(p.src)} fill sizes="160px" className="object-cover" />
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4 p-5 sm:p-6">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-terra/10 text-terra">
              <Images className="h-6 w-6" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="display block text-xl font-extrabold text-navy">Gallery photos</span>
              <span className="mt-0.5 block text-[0.92rem] text-ink/55">
                {photoCount} photos in {collections.length} collections
              </span>
            </span>
            <ArrowRight className="h-6 w-6 shrink-0 text-navy transition group-hover:translate-x-1" aria-hidden="true" />
          </div>
        </Link>

        <Link href="/admin/shop" className="group flex flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
          <div className="flex h-36 flex-col justify-center gap-2 bg-navy px-6 text-cream sm:h-44">
            <p className="text-[0.75rem] font-bold tracking-[0.2em] text-mustard uppercase">On every page</p>
            <p className="display text-2xl font-extrabold">{shop.shop.phones[0]?.number}</p>
            <p className="truncate text-[0.9rem] text-cream/70">{shop.shop.address.line1}</p>
          </div>
          <div className="flex items-center gap-4 p-5 sm:p-6">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-navy/10 text-navy">
              <Store className="h-6 w-6" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="display block text-xl font-extrabold text-navy">Shop details</span>
              <span className="mt-0.5 block text-[0.92rem] text-ink/55">
                {shop.updatedAt ? `Last changed ${formatWhen(shop.updatedAt)}${shop.updatedBy ? ` by ${shop.updatedBy}` : ""}` : "Phones, WhatsApp, hours, address"}
              </span>
            </span>
            <ArrowRight className="h-6 w-6 shrink-0 text-navy transition group-hover:translate-x-1" aria-hidden="true" />
          </div>
        </Link>
      </div>

      <Link href="/admin/account" className="group mt-4 flex items-center gap-4 rounded-3xl border border-ink/10 bg-white p-5 shadow-sm transition hover:shadow-md sm:mt-5 sm:p-6">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sage/15 text-sage">
          <UserRound className="h-6 w-6" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="display block text-lg font-extrabold text-navy">Account</span>
          <span className="mt-0.5 block text-[0.92rem] text-ink/55">Change your password, or add a person who can sign in</span>
        </span>
        <ArrowRight className="h-6 w-6 shrink-0 text-navy transition group-hover:translate-x-1" aria-hidden="true" />
      </Link>

      <div className="mt-8 rounded-3xl border border-dashed border-ink/20 px-5 py-4 text-[0.92rem] leading-relaxed text-ink/60 sm:px-6">
        <b className="text-ink/80">Good to know:</b> everything you save shows on the website within a few seconds. Open the website in a new tab to check.
      </div>
    </div>
  );
}
