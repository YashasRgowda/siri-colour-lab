"use client";

import { loginAction, setupAction } from "../actions";
import { Field, Notice, PasswordInput, SubmitButton, btn, inputCls, useForm } from "../_ui/ui";

export function LoginForm() {
  const { state, pending, onSubmit } = useForm(loginAction);
  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      {state?.error && <Notice kind="error">{state.error}</Notice>}
      <Field label="Email">
        <input name="email" type="email" autoComplete="username" required className={inputCls} placeholder="you@example.com" />
      </Field>
      <Field label="Password">
        <PasswordInput name="password" autoComplete="current-password" required />
      </Field>
      <SubmitButton pending={pending} className={`${btn.primary} mt-1 w-full`} pendingText="Signing in…">
        Sign in
      </SubmitButton>
      <p className="text-center text-[0.85rem] text-ink/45">You&apos;ll stay signed in on this device for 30 days.</p>
    </form>
  );
}

export function SetupForm({ needsCode }: { needsCode: boolean }) {
  const { state, pending, onSubmit } = useForm(setupAction);
  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      {state?.error && <Notice kind="error">{state.error}</Notice>}
      {needsCode && (
        <Field label="Setup code" hint="Your web developer gave you this code. It's only needed once.">
          <input name="code" required autoComplete="off" className={inputCls} />
        </Field>
      )}
      <Field label="Your name" hint="Shown when you sign in, e.g. Shylaja.">
        <input name="name" required autoComplete="name" className={inputCls} />
      </Field>
      <Field label="Email">
        <input name="email" type="email" required autoComplete="username" className={inputCls} />
      </Field>
      <Field label="Choose a password" hint="At least 8 characters. Easy for you to remember, hard for others to guess.">
        <PasswordInput name="password" required minLength={8} autoComplete="new-password" />
      </Field>
      <Field label="Type the password again">
        <PasswordInput name="confirm" required minLength={8} autoComplete="new-password" />
      </Field>
      <SubmitButton pending={pending} className={`${btn.primary} mt-1 w-full`} pendingText="Creating…">
        Create login
      </SubmitButton>
    </form>
  );
}
