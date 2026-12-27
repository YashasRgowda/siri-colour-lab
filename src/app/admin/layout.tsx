import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · Siri Admin" },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#f6f1e6" };

// Every admin screen is private and personal: build it fresh for each visit, never ahead of time.
export const dynamic = "force-dynamic";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-dvh bg-[#f6f1e6] text-ink">{children}</div>;
}
