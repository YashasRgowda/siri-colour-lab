import { ColourWheel } from "@/components/ColourWheel";
import type { setupStatus } from "@/server/status";

/** Shown only if the developer hasn't connected Neon / the login secret yet. */
export function SetupNeeded({ status }: { status: ReturnType<typeof setupStatus> }) {
  const rows = [
    { ok: status.db !== "missing", label: "Database (Neon)", fix: "Add the Neon integration in Vercel → Storage. It sets DATABASE_URL." },
    { ok: status.secret, label: "Login secret", fix: "Set ADMIN_SESSION_SECRET to a random text of 32+ characters." },
    { ok: status.photos !== "missing", label: "Photo storage (Cloudinary)", fix: "Set CLOUDINARY_URL from the Cloudinary dashboard." },
  ];
  return (
    <main className="mx-auto grid min-h-dvh max-w-lg place-items-center px-5 py-10">
      <div className="w-full rounded-3xl border border-ink/10 bg-white p-7 shadow-sm">
        <ColourWheel size={44} />
        <h1 className="display mt-5 text-2xl font-extrabold text-navy">The admin panel is almost ready</h1>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-ink/60">Your web developer needs to finish connecting it. Please share this screen with them.</p>
        <ul className="mt-6 grid gap-3">
          {rows.map((r) => (
            <li key={r.label} className="rounded-2xl border border-ink/10 px-4 py-3">
              <p className="font-bold text-ink">
                {r.ok ? "✅" : "⚠️"} {r.label}
              </p>
              {!r.ok && <p className="mt-1 text-[0.88rem] text-ink/60">{r.fix}</p>}
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
