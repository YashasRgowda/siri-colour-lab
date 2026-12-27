"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useTransition } from "react";
import { ChevronDown, ChevronRight, ChevronUp, ImageOff, Plus, X } from "lucide-react";
import { loaderFor } from "@/lib/photoLoader";
import { createCollectionAction, setCollectionOrderAction } from "../../actions";
import { Field, Notice, SubmitButton, btn, inputCls, useForm } from "../../_ui/ui";

type Item = { id: number; name: string; description: string; count: number; cover: string | null };

export function CollectionsManager({ collections }: { collections: Item[] }) {
  const [items, setItems] = useState(collections);
  const [prev, setPrev] = useState(collections);
  const [adding, setAdding] = useState(false);
  const [, startTransition] = useTransition();
  if (collections !== prev) {
    setPrev(collections);
    setItems(collections);
  }

  const move = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    setItems(next);
    startTransition(() => setCollectionOrderAction(next.map((x) => x.id)));
  };

  return (
    <div className="grid gap-4">
      {adding ? (
        <NewCollection onCancel={() => setAdding(false)} />
      ) : (
        <button type="button" onClick={() => setAdding(true)} className={`${btn.primary} w-full sm:w-fit`}>
          <Plus className="h-5 w-5" aria-hidden="true" /> New collection
        </button>
      )}

      {items.length === 0 && (
        <p className="rounded-3xl border border-dashed border-ink/20 px-6 py-12 text-center text-ink/55">No collections yet. Tap “New collection” to make the first one.</p>
      )}

      <ol className="grid gap-3">
        {items.map((c, i) => (
          <li key={c.id} className="flex items-stretch overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-sm">
            <Link href={`/admin/photos/${c.id}`} className="group flex min-w-0 flex-1 items-center gap-4 p-3 sm:p-4">
              <span className="relative grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-2xl bg-cream-2 text-ink/30 sm:h-24 sm:w-24">
                {c.cover ? <Image src={c.cover} alt="" loader={loaderFor(c.cover)} fill sizes="96px" className="object-cover" /> : <ImageOff className="h-7 w-7" aria-hidden="true" />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="display block truncate text-lg font-extrabold text-navy group-hover:text-terra">{c.name}</span>
                <span className="mt-0.5 block text-[0.92rem] font-semibold text-ink/55">
                  {c.count === 0 ? <span className="text-terra">No photos yet · not shown on website</span> : `${c.count} photo${c.count === 1 ? "" : "s"}`}
                </span>
                {c.description && <span className="mt-0.5 hidden truncate text-[0.85rem] text-ink/45 sm:block">{c.description}</span>}
              </span>
              <ChevronRight className="h-6 w-6 shrink-0 text-ink/30 transition group-hover:translate-x-0.5 group-hover:text-navy" aria-hidden="true" />
            </Link>
            <span className="flex flex-col border-l border-ink/10">
              <button
                type="button"
                onClick={() => move(i, -1)}
                disabled={i === 0}
                aria-label={`Move ${c.name} up`}
                className="grid flex-1 place-items-center px-3.5 text-navy transition hover:bg-navy/5 disabled:text-ink/15"
              >
                <ChevronUp className="h-6 w-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => move(i, 1)}
                disabled={i === items.length - 1}
                aria-label={`Move ${c.name} down`}
                className="grid flex-1 place-items-center border-t border-ink/10 px-3.5 text-navy transition hover:bg-navy/5 disabled:text-ink/15"
              >
                <ChevronDown className="h-6 w-6" aria-hidden="true" />
              </button>
            </span>
          </li>
        ))}
      </ol>
      {items.length > 1 && <p className="text-center text-[0.85rem] text-ink/45">Use the arrows to change the order on the website.</p>}
    </div>
  );
}

function NewCollection({ onCancel }: { onCancel: () => void }) {
  const { state, pending, onSubmit } = useForm(createCollectionAction);
  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-3xl border-2 border-navy/20 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between">
        <h2 className="display text-xl font-extrabold text-navy">New collection</h2>
        <button type="button" onClick={onCancel} aria-label="Cancel" className={`${btn.quiet} text-ink/60 hover:text-ink`}>
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
      {state?.error && <Notice kind="error">{state.error}</Notice>}
      <Field label="Name" hint="e.g. “Ananya & Rohit – pre-wedding” or “Baby shower”">
        <input name="name" required maxLength={60} autoFocus className={inputCls} />
      </Field>
      <Field label="One line about it" optional hint="Shown under the name on the website.">
        <input name="description" maxLength={140} className={inputCls} placeholder="e.g. A sunrise shoot at Nandi Hills." />
      </Field>
      <div className="flex flex-col gap-3 sm:flex-row">
        <SubmitButton pending={pending} pendingText="Creating…">
          Create and add photos
        </SubmitButton>
        <button type="button" onClick={onCancel} className={btn.secondary}>
          Cancel
        </button>
      </div>
    </form>
  );
}
