"use client";

import { RotateCw } from "lucide-react";

export default function AdminError({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto grid min-h-[70dvh] max-w-md place-items-center px-5 text-center">
      <div>
        <p className="text-5xl" aria-hidden="true">
          📶
        </p>
        <h1 className="display mt-4 text-2xl font-extrabold text-navy">Something didn&apos;t load</h1>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-ink/60">Please check the internet connection and try again. Nothing you saved before has been lost.</p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-2xl bg-navy px-6 font-bold text-cream transition hover:bg-navy-deep"
        >
          <RotateCw className="h-5 w-5" aria-hidden="true" /> Try again
        </button>
      </div>
    </main>
  );
}
