"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { KeyRound, LogOut, UserPlus, UserRound } from "lucide-react";
import { addPersonAction, changePasswordAction, logoutAction, removePersonAction, resetPersonPasswordAction, type FormState } from "../../actions";
import { Card, Field, Notice, PasswordInput, SectionTitle, SubmitButton, btn, inputCls, useForm } from "../../_ui/ui";

/** Empties a form after it was saved successfully. */
function useResetOnOk(state: FormState) {
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state?.ok) ref.current?.reset();
  }, [state]);
  return ref;
}

export function ChangePassword() {
  const { state, pending, onSubmit } = useForm(changePasswordAction);
  const form = useResetOnOk(state);
  return (
    <Card>
      <SectionTitle title="Change your password" text="Use at least 8 characters." />
      <form ref={form} onSubmit={onSubmit} className="grid gap-4">
        {state?.error && <Notice kind="error">{state.error}</Notice>}
        {state?.ok && <Notice kind="ok">{state.ok}</Notice>}
        <Field label="Current password">
          <PasswordInput name="current" required autoComplete="current-password" />
        </Field>
        <Field label="New password">
          <PasswordInput name="password" required minLength={8} autoComplete="new-password" />
        </Field>
        <Field label="Type the new password again">
          <PasswordInput name="confirm" required minLength={8} autoComplete="new-password" />
        </Field>
        <SubmitButton pending={pending} className={`${btn.primary} w-full sm:w-fit`}>
          <KeyRound className="h-5 w-5" aria-hidden="true" /> Change password
        </SubmitButton>
      </form>
    </Card>
  );
}

type Person = { id: number; name: string; email: string };

export function People({ me, people }: { me: number; people: Person[] }) {
  return (
    <Card>
      <SectionTitle title="People who can sign in" />
      <ul className="grid gap-3">
        {people.map((p) => (
          <PersonRow key={p.id} person={p} isMe={p.id === me} />
        ))}
      </ul>
    </Card>
  );
}

function PersonRow({ person, isMe }: { person: Person; isMe: boolean }) {
  const [mode, setMode] = useState<"idle" | "password" | "remove">("idle");
  const { state, pending: saving, onSubmit } = useForm(resetPersonPasswordAction.bind(null, person.id));
  const [pending, startTransition] = useTransition();
  const form = useResetOnOk(state);

  return (
    <li className="rounded-2xl border border-ink/10 p-4">
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy/10 text-navy">
          <UserRound className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-bold text-ink">
            {person.name} {isMe && <span className="ml-1 rounded-full bg-mustard/30 px-2 py-0.5 text-[0.75rem] text-ink/70">You</span>}
          </span>
          <span className="block truncate text-[0.88rem] text-ink/50">{person.email}</span>
        </span>
      </div>
      {!isMe && mode === "idle" && (
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={() => setMode("password")} className={`${btn.secondary} min-h-11 px-4 text-[0.88rem]`}>
            Set a new password
          </button>
          <button type="button" onClick={() => setMode("remove")} className={`${btn.quiet} text-[#b3402a]`}>
            Remove
          </button>
        </div>
      )}
      {mode === "password" && (
        <form ref={form} onSubmit={onSubmit} className="mt-4 grid gap-3">
          {state?.error && <Notice kind="error">{state.error}</Notice>}
          {state?.ok && <Notice kind="ok">{state.ok}</Notice>}
          <Field label={`New password for ${person.name}`}>
            <PasswordInput name="password" required minLength={8} autoComplete="new-password" />
          </Field>
          <div className="flex flex-wrap gap-2">
            <SubmitButton pending={saving}>Save password</SubmitButton>
            <button type="button" onClick={() => setMode("idle")} className={btn.secondary}>
              Close
            </button>
          </div>
        </form>
      )}
      {mode === "remove" && (
        <div className="mt-4 rounded-2xl bg-[#fbeae5] p-3">
          <p className="text-[0.92rem] font-bold text-[#8a2e1c]">Remove {person.name}? They won&apos;t be able to sign in any more.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" disabled={pending} onClick={() => startTransition(() => removePersonAction(person.id))} className={btn.danger}>
              Yes, remove
            </button>
            <button type="button" onClick={() => setMode("idle")} className={btn.secondary}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </li>
  );
}

export function AddPerson() {
  const [open, setOpen] = useState(false);
  const { state, pending, onSubmit } = useForm(addPersonAction);
  const form = useResetOnOk(state);
  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className={`${btn.secondary} w-full`}>
        <UserPlus className="h-5 w-5" aria-hidden="true" /> Add a person
      </button>
    );
  }
  return (
    <Card>
      <SectionTitle title="Add a person" text="They'll be able to change photos and shop details. Give them the password in person." />
      <form ref={form} onSubmit={onSubmit} className="grid gap-4">
        {state?.error && <Notice kind="error">{state.error}</Notice>}
        {state?.ok && <Notice kind="ok">{state.ok}</Notice>}
        <Field label="Name">
          <input name="name" required className={inputCls} />
        </Field>
        <Field label="Email">
          <input name="email" type="email" required className={inputCls} />
        </Field>
        <Field label="A first password" hint="At least 8 characters. They can change it after signing in.">
          <PasswordInput name="password" required minLength={8} autoComplete="new-password" />
        </Field>
        <div className="flex flex-wrap gap-2">
          <SubmitButton pending={pending} pendingText="Adding…">
            Add person
          </SubmitButton>
          <button type="button" onClick={() => setOpen(false)} className={btn.secondary}>
            Close
          </button>
        </div>
      </form>
    </Card>
  );
}

export function SignOut() {
  return (
    <form action={logoutAction} className="mt-8">
      <button type="submit" className={`${btn.secondary} w-full sm:w-fit`}>
        <LogOut className="h-5 w-5" aria-hidden="true" /> Sign out of this device
      </button>
    </form>
  );
}
