import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";
import { ColourWheel } from "@/components/ColourWheel";
import { requireAdmin } from "@/server/auth";
import { setupStatus } from "@/server/status";
import { logoutAction } from "../actions";
import { BottomTabs, TopNav } from "../_ui/AdminNav";
import { SetupNeeded } from "../_ui/SetupNeeded";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const status = setupStatus();
  if (!status.ready) return <SetupNeeded status={status} />;
  await requireAdmin();

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-[#f6f1e6]/90 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/admin" className="flex items-center gap-2.5">
            <ColourWheel size={32} />
            <span className="leading-none">
              <span className="display block text-[1.02rem] font-extrabold text-navy">Siri Colour Lab</span>
              <span className="mt-0.5 block text-[0.68rem] font-bold tracking-[0.18em] text-ink/45 uppercase">Website admin</span>
            </span>
          </Link>
          <TopNav />
          <div className="flex items-center gap-1.5">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center gap-2 rounded-xl px-3 text-[0.88rem] font-bold text-navy transition hover:bg-navy/5"
            >
              <ExternalLink className="h-[1.1rem] w-[1.1rem]" aria-hidden="true" />
              <span className="hidden sm:inline">View website</span>
              <span className="sm:hidden">Website</span>
            </a>
            <form action={logoutAction} className="hidden lg:block">
              <button type="submit" className="flex min-h-11 items-center gap-2 rounded-xl px-3 text-[0.88rem] font-bold text-ink/55 transition hover:bg-ink/5 hover:text-ink">
                <LogOut className="h-[1.1rem] w-[1.1rem]" aria-hidden="true" /> Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      {status.local && (
        <p className="bg-mustard/25 px-4 py-2 text-center text-[0.82rem] font-semibold text-ink/70">
          Test mode on this computer: changes are not on the live website.
        </p>
      )}
      <main className="mx-auto max-w-6xl px-4 pt-6 pb-32 sm:px-6 sm:pt-10 lg:pb-20">{children}</main>
      <BottomTabs />
    </>
  );
}
