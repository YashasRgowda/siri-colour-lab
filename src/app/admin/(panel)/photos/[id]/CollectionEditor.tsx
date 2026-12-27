"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import { Check, ChevronLeft, ChevronRight, ImagePlus, Loader2, Pencil, RotateCw, Trash2, TriangleAlert, X } from "lucide-react";
import { loaderFor } from "@/lib/photoLoader";
import { deleteCollectionAction, deletePhotoAction, saveCollectionAction, savePhotoAltAction, setPhotoOrderAction } from "../../../actions";
import { sendPhoto, shrinkPhoto } from "../../../_ui/upload";
import { Card, Field, Notice, SubmitButton, Toast, btn, inputCls, useForm } from "../../../_ui/ui";

type Photo = { id: number; src: string; alt: string; w: number; h: number };
type Collection = { id: number; name: string; description: string; slug: string };
type QueueItem = { key: string; file: File; preview: string; status: "waiting" | "preparing" | "uploading" | "done" | "failed"; progress: number; error?: string };

export function CollectionEditor({ collection, photos: initial, canUpload }: { collection: Collection; photos: Photo[]; canUpload: boolean }) {
  const router = useRouter();
  const [photos, setPhotos] = useState(initial);
  const [prev, setPrev] = useState(initial);
  const [openId, setOpenId] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [, startTransition] = useTransition();
  if (initial !== prev) {
    setPrev(initial);
    setPhotos(initial);
  }
  const clearToast = useCallback(() => setToast(null), []);

  const reorder = (next: Photo[]) => {
    setPhotos(next);
    startTransition(() => setPhotoOrderAction(collection.id, next.map((p) => p.id)));
  };
  const move = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= photos.length) return;
    const next = [...photos];
    [next[i], next[j]] = [next[j], next[i]];
    reorder(next);
  };
  const toFront = (id: number) => {
    const p = photos.find((x) => x.id === id);
    if (!p) return;
    reorder([p, ...photos.filter((x) => x.id !== id)]);
    setToast("Moved to the front");
  };
  const remove = (id: number) => {
    setPhotos((list) => list.filter((p) => p.id !== id));
    setOpenId(null);
    setToast("Photo deleted");
    startTransition(() => deletePhotoAction(id));
  };
  const saveAlt = (id: number, alt: string) => {
    setPhotos((list) => list.map((p) => (p.id === id ? { ...p, alt } : p)));
    setToast("Description saved");
    startTransition(() => savePhotoAltAction(id, alt));
  };

  const openIndex = photos.findIndex((p) => p.id === openId);

  return (
    <div className="grid gap-6">
      <Details collection={collection} count={photos.length} />

      {canUpload ? (
        <Uploader
          collectionId={collection.id}
          onUploaded={(p) => setPhotos((list) => [...list, p])}
          onBatchDone={(n) => {
            setToast(`${n} photo${n === 1 ? "" : "s"} added to the website`);
            router.refresh();
          }}
        />
      ) : (
        <Notice kind="info">Photo uploads will work once Cloudinary is connected.</Notice>
      )}

      <section aria-labelledby="photos-title">
        <div className="mb-3 flex items-end justify-between gap-3">
          <h2 id="photos-title" className="display shrink-0 text-xl font-extrabold text-navy">
            Photos <span className="text-ink/40">({photos.length})</span>
          </h2>
          {photos.length > 1 && <p className="text-right text-[0.82rem] leading-snug text-ink/45">Arrows change the order. The first photo shows biggest.</p>}
        </div>
        {photos.length === 0 ? (
          <p className="rounded-3xl border border-dashed border-ink/20 bg-white/50 px-6 py-12 text-center text-ink/55">No photos yet. Add some above, and they&apos;ll appear here.</p>
        ) : (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {photos.map((p, i) => (
              <li key={p.id} className="rounded-2xl border border-ink/10 bg-white p-1.5 shadow-sm">
                <button type="button" onClick={() => setOpenId(p.id)} className="relative block aspect-square w-full overflow-hidden rounded-xl bg-cream-2" aria-label={`Edit photo ${i + 1}`}>
                  <Image src={p.src} alt={p.alt} loader={loaderFor(p.src)} fill sizes="(min-width: 1024px) 220px, 45vw" className="object-cover" />
                  {i === 0 && <span className="absolute top-2 left-2 rounded-full bg-navy px-2.5 py-1 text-[0.72rem] font-bold text-cream shadow">Shown first</span>}
                </button>
                <div className="mt-1.5 grid grid-cols-[1fr_1.4fr_1fr] gap-1">
                  <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move earlier" className="grid min-h-11 place-items-center rounded-xl text-navy transition hover:bg-navy/5 disabled:text-ink/15">
                    <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                  </button>
                  <button type="button" onClick={() => setOpenId(p.id)} className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-navy/[0.06] text-[0.88rem] font-bold text-navy transition hover:bg-navy/10">
                    <Pencil className="h-4 w-4" aria-hidden="true" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => move(i, 1)}
                    disabled={i === photos.length - 1}
                    aria-label="Move later"
                    className="grid min-h-11 place-items-center rounded-xl text-navy transition hover:bg-navy/5 disabled:text-ink/15"
                  >
                    <ChevronRight className="h-6 w-6" aria-hidden="true" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <DeleteCollection id={collection.id} name={collection.name} count={photos.length} />

      {openIndex >= 0 && (
        <PhotoSheet
          key={photos[openIndex].id}
          photo={photos[openIndex]}
          index={openIndex}
          total={photos.length}
          collectionName={collection.name}
          onClose={() => setOpenId(null)}
          onGo={(d) => setOpenId(photos[(openIndex + d + photos.length) % photos.length].id)}
          onSaveAlt={saveAlt}
          onFront={toFront}
          onDelete={remove}
        />
      )}
      <Toast message={toast} onDone={clearToast} />
    </div>
  );
}

/* ───────────── Name & description ───────────── */

function Details({ collection, count }: { collection: Collection; count: number }) {
  const { state, pending, onSubmit } = useForm(saveCollectionAction.bind(null, collection.id));
  return (
    <Card>
      <form onSubmit={onSubmit} className="grid gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[0.8rem] font-bold tracking-[0.16em] text-terra uppercase">Collection</p>
            <h1 className="display mt-1 text-[1.6rem] leading-tight font-extrabold text-navy sm:text-3xl">{collection.name}</h1>
          </div>
          <a href="/gallery" target="_blank" rel="noopener noreferrer" className={`${btn.secondary} min-h-11 px-4 text-[0.88rem]`}>
            See it on the website ↗
          </a>
        </div>
        {count === 0 && <Notice kind="info">This collection is hidden on the website until it has at least one photo.</Notice>}
        <div className="grid gap-4 md:grid-cols-[1fr_1.4fr]">
          <Field label="Name">
            <input name="name" defaultValue={collection.name} required maxLength={60} className={inputCls} />
          </Field>
          <Field label="One line about it" optional>
            <input name="description" defaultValue={collection.description} maxLength={140} className={inputCls} />
          </Field>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <SubmitButton pending={pending} className={`${btn.secondary} min-h-11`}>
            Save name
          </SubmitButton>
          {state?.ok && (
            <span className="flex items-center gap-1.5 text-[0.92rem] font-bold text-[#1f7a4d]">
              <Check className="h-5 w-5" aria-hidden="true" /> {state.ok}
            </span>
          )}
          {state?.error && <span className="text-[0.92rem] font-bold text-[#b3402a]">{state.error}</span>}
        </div>
      </form>
    </Card>
  );
}

/* ───────────── Adding photos ───────────── */

function Uploader({ collectionId, onUploaded, onBatchDone }: { collectionId: number; onUploaded: (p: Photo) => void; onBatchDone: (n: number) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [dragging, setDragging] = useState(false);
  const busy = useRef(false);
  const working = queue.some((q) => q.status === "waiting" || q.status === "preparing" || q.status === "uploading");

  const patch = (key: string, p: Partial<QueueItem>) => setQueue((q) => q.map((x) => (x.key === key ? { ...x, ...p } : x)));

  // Ask before leaving the page while photos are still uploading.
  useEffect(() => {
    if (!working) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [working]);

  const pending = useRef<QueueItem[]>([]);

  /** Sends waiting photos one at a time; photos added meanwhile simply join the line. */
  const run = async (items: QueueItem[]) => {
    pending.current.push(...items);
    if (busy.current) return;
    busy.current = true;
    let added = 0;
    while (pending.current.length) {
      const item = pending.current.shift()!;
      try {
        patch(item.key, { status: "preparing", progress: 0, error: undefined });
        const blob = await shrinkPhoto(item.file);
        patch(item.key, { status: "uploading" });
        const photo = await sendPhoto(blob, collectionId, (progress) => patch(item.key, { progress }));
        patch(item.key, { status: "done", progress: 1 });
        onUploaded(photo);
        added++;
      } catch (err) {
        patch(item.key, { status: "failed", error: err instanceof Error ? err.message : "Upload failed." });
      }
    }
    busy.current = false;
    if (added) onBatchDone(added);
    // Tidy away finished rows after a moment; failed ones stay so they can be retried.
    setTimeout(() => setQueue((q) => q.filter((x) => x.status !== "done")), 2500);
  };

  const addFiles = (files: FileList | File[]) => {
    const list = Array.from(files).filter((f) => f.type.startsWith("image/") || /\.(heic|heif)$/i.test(f.name));
    if (!list.length) return;
    const items: QueueItem[] = list.map((file, i) => ({ key: `${Date.now()}-${i}-${file.name}`, file, preview: URL.createObjectURL(file), status: "waiting", progress: 0 }));
    setQueue((q) => [...q, ...items]);
    void run(items);
  };

  const retry = (item: QueueItem) => void run([item]);
  const dismiss = (key: string) => setQueue((q) => q.filter((x) => x.key !== key));

  const done = queue.filter((q) => q.status === "done").length;

  return (
    <section aria-label="Add photos">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          addFiles(e.dataTransfer.files);
        }}
        className={`rounded-3xl border-2 border-dashed p-5 text-center transition sm:p-8 ${dragging ? "border-navy bg-navy/5" : "border-navy/25 bg-white"}`}
      >
        <input
          ref={input}
          type="file"
          accept="image/*"
          multiple
          className="sr-only"
          tabIndex={-1}
          onChange={(e) => {
            if (e.target.files) addFiles(e.target.files);
            e.target.value = "";
          }}
        />
        <button type="button" onClick={() => input.current?.click()} disabled={working} className={`${btn.primary} min-h-14 w-full px-7 text-base sm:w-auto`}>
          {working ? <Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" /> : <ImagePlus className="h-6 w-6" aria-hidden="true" />}
          {working ? "Adding photos…" : "Add photos"}
        </button>
        <p className="mt-3 text-[0.9rem] text-ink/50">
          Choose one or many from your phone or computer<span className="hidden sm:inline">, or drop them here</span>.
        </p>
      </div>

      {queue.length > 0 && (
        <div className="mt-3 rounded-3xl border border-ink/10 bg-white p-3 sm:p-4">
          {working && (
            <p className="mb-3 px-1 text-[0.9rem] font-bold text-navy">
              Uploading {Math.min(done + 1, queue.length)} of {queue.length}. Please keep this page open.
            </p>
          )}
          <ul className="grid gap-2">
            {queue.map((q) => (
              <li key={q.key} className="flex items-center gap-3 rounded-2xl bg-cream/60 p-2">
                {/* eslint-disable-next-line @next/next/no-img-element -- local preview of a file that isn't uploaded yet */}
                <img src={q.preview} alt="" className="h-12 w-12 shrink-0 rounded-xl bg-cream-2 object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[0.88rem] font-semibold text-ink/80">{q.file.name}</p>
                  {q.status === "failed" ? (
                    <p className="flex items-center gap-1 text-[0.82rem] font-semibold text-[#b3402a]">
                      <TriangleAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> {q.error}
                    </p>
                  ) : (
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-ink/10">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${q.status === "done" ? "bg-[#2f9e63]" : "bg-navy"}`}
                        style={{ width: `${q.status === "waiting" ? 0 : q.status === "preparing" ? 8 : Math.max(10, q.progress * 100)}%` }}
                      />
                    </div>
                  )}
                </div>
                {q.status === "done" && <Check className="h-6 w-6 shrink-0 text-[#2f9e63]" aria-label="Added" />}
                {q.status === "failed" && (
                  <span className="flex shrink-0 gap-1">
                    <button type="button" onClick={() => retry(q)} disabled={working} className={`${btn.quiet} text-navy`} aria-label="Try again">
                      <RotateCw className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button type="button" onClick={() => dismiss(q.key)} className={`${btn.quiet} text-ink/60 hover:text-ink`} aria-label="Remove from list">
                      <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

/* ───────────── One photo: describe, move, delete ───────────── */

function PhotoSheet({
  photo,
  index,
  total,
  collectionName,
  onClose,
  onGo,
  onSaveAlt,
  onFront,
  onDelete,
}: {
  photo: Photo;
  index: number;
  total: number;
  collectionName: string;
  onClose: () => void;
  onGo: (d: -1 | 1) => void;
  onSaveAlt: (id: number, alt: string) => void;
  onFront: (id: number) => void;
  onDelete: (id: number) => void;
}) {
  const [alt, setAlt] = useState(photo.alt);
  const [confirm, setConfirm] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/60 backdrop-blur-sm sm:items-center sm:p-6" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Photo ${index + 1} of ${total}`}
        onClick={(e) => e.stopPropagation()}
        className="lp-pop max-h-[94dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white p-4 shadow-2xl sm:rounded-3xl sm:p-6"
      >
        <div className="mb-3 flex items-center justify-between">
          <p className="text-[0.95rem] font-bold text-ink/60">
            Photo {index + 1} of {total}
          </p>
          <button type="button" onClick={onClose} aria-label="Close" className={`${btn.quiet} text-ink/60 hover:text-ink`}>
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        <div className="relative overflow-hidden rounded-2xl bg-cream-2">
          <Image
            src={photo.src}
            alt={photo.alt}
            loader={loaderFor(photo.src)}
            width={photo.w}
            height={photo.h}
            sizes="(min-width: 640px) 640px, 100vw"
            className="mx-auto max-h-[42dvh] w-auto object-contain"
          />
          {total > 1 && (
            <>
              <button type="button" onClick={() => onGo(-1)} aria-label="Previous photo" className="absolute top-1/2 left-2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-navy shadow">
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => onGo(1)} aria-label="Next photo" className="absolute top-1/2 right-2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-navy shadow">
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        <form
          className="mt-5 grid gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            onSaveAlt(photo.id, alt);
          }}
        >
          <Field label="What's in this photo?" optional hint="A few words, e.g. “Bride and groom at the mandap”. Google reads this, so it helps people find you.">
            <input value={alt} onChange={(e) => setAlt(e.target.value)} maxLength={160} className={inputCls} placeholder={`${collectionName} photo by Siri Colour Lab`} />
          </Field>
          <button type="submit" disabled={alt === photo.alt} className={`${btn.primary} w-full sm:w-fit`}>
            Save description
          </button>
        </form>

        <div className="mt-6 grid gap-3 border-t border-ink/10 pt-5 sm:grid-cols-2">
          <button type="button" onClick={() => onFront(photo.id)} disabled={index === 0} className={btn.secondary}>
            {index === 0 ? "Already shown first" : "Show this photo first"}
          </button>
          {!confirm ? (
            <button type="button" onClick={() => setConfirm(true)} className={`${btn.secondary} text-[#b3402a]`}>
              <Trash2 className="h-5 w-5" aria-hidden="true" /> Delete photo
            </button>
          ) : (
            <div className="rounded-2xl border-2 border-[#b3402a]/30 bg-[#fbeae5] p-3 sm:col-span-2">
              <p className="text-[0.92rem] font-bold text-[#8a2e1c]">Delete this photo from the website? This can&apos;t be undone.</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button type="button" onClick={() => onDelete(photo.id)} className={btn.danger}>
                  Yes, delete
                </button>
                <button type="button" onClick={() => setConfirm(false)} className={btn.secondary}>
                  Keep it
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ───────────── Delete the whole collection ───────────── */

function DeleteCollection({ id, name, count }: { id: number; name: string; count: number }) {
  const [confirm, setConfirm] = useState(false);
  const [pending, startTransition] = useTransition();
  return (
    <div className="mt-6 rounded-3xl border border-ink/10 bg-white/60 p-5 sm:p-6">
      {!confirm ? (
        <button type="button" onClick={() => setConfirm(true)} className={`${btn.quiet} px-0 text-[#b3402a] hover:bg-transparent hover:text-[#8a2e1c]`}>
          <Trash2 className="h-5 w-5" aria-hidden="true" /> Delete this whole collection
        </button>
      ) : (
        <div>
          <p className="font-bold text-[#8a2e1c]">
            Delete “{name}”{count ? ` and its ${count} photo${count === 1 ? "" : "s"}` : ""}? It will disappear from the website. This can&apos;t be undone.
          </p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <button type="button" disabled={pending} onClick={() => startTransition(() => deleteCollectionAction(id))} className={btn.danger}>
              {pending ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> : <Trash2 className="h-5 w-5" aria-hidden="true" />} Yes, delete it
            </button>
            <button type="button" onClick={() => setConfirm(false)} className={btn.secondary}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
