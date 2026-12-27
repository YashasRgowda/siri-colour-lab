import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ColourWheel } from "@/components/ColourWheel";
import { getAdmin } from "@/server/auth";
import { setupStatus } from "@/server/status";
import { countAdmins } from "@/server/store";
import { SetupNeeded } from "../_ui/SetupNeeded";
import { LoginForm, SetupForm } from "./forms";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage() {
  const status = setupStatus();
  if (!status.ready) return <SetupNeeded status={status} />;
  if (await getAdmin()) redirect("/admin");
  const firstTime = (await countAdmins()) === 0;

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center px-5 py-10">
      <div className="mb-7 flex items-center gap-3">
        <ColourWheel size={46} />
        <div>
          <p className="display text-xl leading-none font-extrabold text-navy">Siri Colour Lab</p>
          <p className="mt-1 text-[0.8rem] font-semibold tracking-[0.2em] text-ink/45 uppercase">Website admin</p>
        </div>
      </div>
      <div className="rounded-3xl border border-ink/10 bg-white p-6 shadow-[0_24px_60px_-34px_rgba(6,28,78,0.35)] sm:p-8">
        {firstTime ? (
          <>
            <h1 className="display text-2xl font-extrabold text-navy">Create your login</h1>
            <p className="mt-1.5 mb-6 text-[0.95rem] leading-relaxed text-ink/60">
              This is the first time the admin panel is opened. Choose the email and password you&apos;ll use to sign in.
            </p>
            <SetupForm needsCode={Boolean(process.env.ADMIN_SETUP_CODE)} />
          </>
        ) : (
          <>
            <h1 className="display text-2xl font-extrabold text-navy">Welcome back</h1>
            <p className="mt-1.5 mb-6 text-[0.95rem] leading-relaxed text-ink/60">Sign in to update your photos and shop details.</p>
            <LoginForm />
          </>
        )}
      </div>
      {!firstTime && (
        <p className="mt-6 text-center text-[0.88rem] leading-relaxed text-ink/50">
          Forgot your password? The other owner can set a new one for you from the <b>Account</b> page.
        </p>
      )}
      {status.local && <p className="mt-4 text-center text-[0.8rem] text-ink/40">Test mode: photos and changes are saved on this computer only.</p>}
    </main>
  );
}
