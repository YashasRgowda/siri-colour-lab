"use client";

import { useActionState, useEffect, useState, useTransition, type FormEvent, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { Check, Eye, EyeOff, Loader2, TriangleAlert } from "lucide-react";

/* Shared look for every admin screen: big touch targets, plain words, calm colours. */

export const btn = {
  primary:
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-navy px-5 text-[0.95rem] font-bold text-cream transition hover:bg-navy-deep active:scale-[0.98] disabled:opacity-50",
  secondary:
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border-2 border-ink/12 bg-white px-5 text-[0.95rem] font-bold text-navy transition hover:border-navy/40 active:scale-[0.98] disabled:opacity-50",
  danger:
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-[#b3402a] px-5 text-[0.95rem] font-bold text-white transition hover:bg-[#962f1c] active:scale-[0.98] disabled:opacity-50",
  quiet:
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 text-[0.9rem] font-semibold transition hover:bg-ink/5",
};

export const inputCls =
  "w-full min-h-12 rounded-2xl border-2 border-ink/12 bg-white px-4 text-base text-ink outline-none transition placeholder:text-ink/35 focus:border-navy aria-[invalid=true]:border-[#b3402a]";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-3xl border border-ink/10 bg-white p-5 shadow-[0_1px_3px_rgba(35,32,22,0.06)] sm:p-7 ${className}`}>{children}</section>;
}

export function PageTitle({ title, text, children }: { title: string; text?: string; children?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
      <div>
        <h1 className="display text-[1.75rem] leading-tight font-extrabold text-navy sm:text-4xl">{title}</h1>
        {text && <p className="mt-1.5 max-w-xl text-[0.98rem] leading-relaxed text-ink/60">{text}</p>}
      </div>
      {children}
    </div>
  );
}

export function SectionTitle({ title, text }: { title: string; text?: string }) {
  return (
    <div className="mb-5">
      <h2 className="display text-xl font-extrabold text-navy">{title}</h2>
      {text && <p className="mt-1 text-[0.92rem] leading-relaxed text-ink/55">{text}</p>}
    </div>
  );
}

/** Label + input + help text + error, stacked. */
export function Field({ label, hint, error, children, optional }: { label: string; hint?: string; error?: string; children: ReactNode; optional?: boolean }) {
  return (
    <label className="grid content-start gap-1.5">
      <span className="text-[0.92rem] font-bold text-ink/80">
        {label} {optional && <span className="font-medium text-ink/40">(optional)</span>}
      </span>
      {children}
      {error ? (
        <span className="flex items-start gap-1.5 text-[0.88rem] font-semibold text-[#b3402a]">
          <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </span>
      ) : (
        hint && <span className="text-[0.85rem] leading-relaxed text-ink/50">{hint}</span>
      )}
    </label>
  );
}

export function PasswordInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  const [show, setShow] = useState(false);
  return (
    <span className="relative block">
      <input {...props} type={show ? "text" : "password"} className={`${inputCls} pr-14`} />
      <button
        type="button"
        onClick={() => setShow((v) => !v)}
        aria-label={show ? "Hide password" : "Show password"}
        className="absolute top-1/2 right-1.5 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-xl text-ink/45 hover:bg-ink/5 hover:text-ink"
      >
        {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
      </button>
    </span>
  );
}

/**
 * Runs a server action from a form WITHOUT emptying the fields afterwards
 * (React clears forms after a plain `action=`, which would lose what the owner typed on an error).
 */
export function useForm<S>(action: (state: S | null, fd: FormData) => Promise<S | null>) {
  const [state, dispatch, pending] = useActionState(action, null);
  const [, startTransition] = useTransition();
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(() => dispatch(fd));
  };
  return { state, pending, onSubmit };
}

/** Submit button that shows a spinner while the form is being saved. */
export function SubmitButton({
  children,
  className = btn.primary,
  pendingText = "Saving…",
  pending: pendingProp,
}: {
  children: ReactNode;
  className?: string;
  pendingText?: string;
  pending?: boolean;
}) {
  const status = useFormStatus();
  const pending = pendingProp ?? status.pending;
  return (
    <button type="submit" disabled={pending} className={className}>
      {pending ? (
        <>
          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> {pendingText}
        </>
      ) : (
        children
      )}
    </button>
  );
}

export function Notice({ kind, children }: { kind: "error" | "ok" | "info"; children: ReactNode }) {
  const styles = {
    error: "border-[#b3402a]/30 bg-[#fbeae5] text-[#8a2e1c]",
    ok: "border-[#1f7a4d]/25 bg-[#e5f3ea] text-[#185f3c]",
    info: "border-navy/15 bg-navy/[0.05] text-navy",
  }[kind];
  return (
    <div role={kind === "error" ? "alert" : "status"} className={`flex items-start gap-2.5 rounded-2xl border px-4 py-3 text-[0.92rem] leading-relaxed font-semibold ${styles}`}>
      {kind === "error" ? <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" /> : kind === "ok" ? <Check className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" /> : null}
      <span>{children}</span>
    </div>
  );
}

/** A small "Saved ✓" message that floats at the bottom of the screen for a few seconds. */
export function Toast({ message, onDone }: { message: string | null; onDone: () => void }) {
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(onDone, 3200);
    return () => clearTimeout(t);
  }, [message, onDone]);
  if (!message) return null;
  return (
    <div role="status" className="lp-pop fixed inset-x-4 bottom-24 z-[60] mx-auto flex max-w-md items-center gap-3 rounded-2xl bg-ink px-5 py-4 text-[0.95rem] font-semibold text-white shadow-2xl lg:bottom-8">
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#2f9e63]">
        <Check className="h-4 w-4" aria-hidden="true" />
      </span>
      {message}
    </div>
  );
}
